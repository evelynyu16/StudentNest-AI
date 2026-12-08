// Finds real, currently advertised rentals near a school with OpenAI GPT + web search.
// Every result links to the page it came from; listings whose link wasn't in the search results are dropped.
import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { z } from "zod";
import { json, readJson, requireUser } from "./_lib/http.js";
import { geocode } from "./geocode.js";
import { DEMO } from "./_demo/northeastern.js";

const WebListing = z.object({
  title: z.string().describe("short descriptive title under 60 characters"),
  url: z.string().describe("direct link to this one listing's page, exactly as found in search results"),
  source: z.string().describe("site name, e.g. Zillow, Apartments.com, Craigslist, HotPads, Rent.com, a university housing site"),
  street_address: z.string().describe("street address as listed (number and street), or empty string if the listing doesn't give one"),
  neighborhood: z.string().describe("neighborhood if stated or obvious, else empty string"),
  city: z.string().describe("'City, ST'"),
  unit_type: z.enum(["room", "studio", "apartment"]).describe("room = private room in a shared apartment"),
  bedrooms: z.number().int().describe("bedrooms in the unit; 0 for a studio; 1 for a room"),
  rent: z.number().describe("monthly rent in USD as listed (the room for a room, the whole unit otherwise). For a building with a price range, the lowest price for the stated bedroom count"),
  utilities: z.number().describe("monthly utilities in USD if stated, else a typical local estimate"),
  utilities_included: z.boolean(),
  other_monthly_fees: z.number().describe("parking, amenity or other recurring fees in USD, 0 if none stated"),
  other_fees_note: z.string(),
  security_deposit: z.number().describe("as stated, else one month's rent"),
  last_month_required: z.boolean(),
  broker_fee: z.number().describe("broker fee the tenant pays if stated, else 0"),
  application_fee: z.number(),
  available_date: z.string().describe("YYYY-MM-DD, or empty string if not stated or 'now'"),
  lease: z.string().describe("lease length as listed, or 'Not stated'"),
  estimated_fields: z.array(z.string()).describe("names of fields above that were estimated rather than read from the listing"),
  scam_signs: z.array(z.string()).describe("concrete rental-scam warning signs; empty for ordinary listings"),
});
const Result = z.object({ listings: z.array(WebListing) });
export type WebListingT = z.infer<typeof WebListing>;

const SYSTEM = `You help university students find off-campus housing. Use web search to find real rentals that are advertised right now.
Rules:
- Return only listings you actually found in search results, each with the direct URL of that listing's own page. Never invent a listing, price, address or URL.
- Prefer pages for one specific unit or building with a price (Zillow, Apartments.com, HotPads, Trulia, Rent.com, Craigslist, Padmapper, Zumper, the school's off-campus housing site). Skip city-wide search pages, news articles and listings that say they are rented.
- Mix sources: at most 4 listings from any one site, and include at least three different sites when you can.
- Mix unit types and prices: rooms in shared apartments, studios, 1-, 2- and 3-bedroom units, from budget to mid-range.
- Prefer listings posted in the last few weeks; Craigslist posts expire quickly.
- Only listings within roughly a 45-minute transit ride of the school.
- Money is monthly USD. If a figure isn't stated, estimate a typical local value and list that field in estimated_fields.`;

interface Body { school?: { label: string; city?: string; lat: number; lng: number } }

const MODEL = process.env.OPENAI_MODEL || "gpt-5.4-mini";
const kmBetween = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) =>
  Math.hypot((b.lng - a.lng) * 111.32 * Math.cos(a.lat * Math.PI / 180), (b.lat - a.lat) * 110.57);
const normUrl = (u: string) => { try { const x = new URL(u); return (x.hostname.replace(/^www\./, "") + x.pathname).replace(/\/$/, "").toLowerCase(); } catch { return ""; } };

export async function POST(req: Request) {
  const auth = await requireUser(req); if (!auth.ok) return auth.res;
  const school = (await readJson<Body>(req))?.school;
  if (!school?.label || typeof school.lat !== "number" || typeof school.lng !== "number" || school.label.length > 200)
    return json({ error: "Pick a school or address first." }, 400);

  // Demo mode: without an OpenAI key, serve a saved real search so the app works with no keys at all.
  if (!process.env.OPENAI_API_KEY) {
    if (kmBetween({ lat: 42.3398, lng: -71.0892 }, school) < 3) return json({ results: DEMO.results, searchedAt: DEMO.searchedAt, demo: true });
    return json({ error: "Demo mode (no OpenAI key on this server) only has saved results for Northeastern. Pick Northeastern, or add OPENAI_API_KEY to search anywhere." }, 503);
  }

  const client = new OpenAI();
  let found: WebListingT[] = [];
  const seen = new Set<string>();   // URLs that appeared in the web search results
  try {
    const res = await client.responses.parse({
      model: MODEL,
      instructions: SYSTEM,
      reasoning: { effort: "low" },
      input: `Find 10 to 14 apartments or rooms for rent near ${school.label}${school.city && !school.label.includes(school.city) ? ` (${school.city})` : ""} that a student could move into this year.`,
      tools: [{ type: "web_search", user_location: { type: "approximate", country: "US" } }],
      include: ["web_search_call.action.sources"],
      text: { format: zodTextFormat(Result, "results") },
    });
    for (const o of res.output) {
      if (o.type === "web_search_call" && o.action && "sources" in o.action) for (const s of o.action.sources || []) if ("url" in s) seen.add(normUrl(s.url));
      if (o.type === "message") for (const c of o.content) if (c.type === "output_text") for (const a of c.annotations || []) if (a.type === "url_citation") seen.add(normUrl(a.url));
    }
    found = res.output_parsed?.listings || [];
    console.log(`[find-listings] ${school.label}: ${found.length} returned, ${seen.size} sources, usage ${JSON.stringify(res.usage)}`);
  } catch (e) {
    if (e instanceof OpenAI.RateLimitError) return json({ error: "Too many requests right now (or the OpenAI balance is used up). Try again later." }, 429);
    if (e instanceof OpenAI.AuthenticationError) return json({ error: "The OpenAI API key is invalid. Check OPENAI_API_KEY." }, 502);
    if (e instanceof OpenAI.APIError) return json({ error: `AI service error (${e.status}).` }, 502);
    throw e;
  }

  // Keep listings with a real link we saw, a price, and no duplicate URL.
  const byUrl = new Map<string, WebListingT>();
  const unverified = new Set<string>();   // link not among the search sources: keep only if it really opens
  for (const l of found) {
    const k = normUrl(l.url);
    if (!k || !/^https?:\/\//i.test(l.url) || l.rent <= 0 || byUrl.has(k)) continue;
    if (seen.size && !seen.has(k)) unverified.add(k);
    byUrl.set(k, l);
  }

  // Drop links that no longer work (expired Craigslist posts, removed listings). Sites that block
  // servers (Zillow answers 403) are kept: the student's browser can still open them.
  const alive = await Promise.all([...byUrl.entries()].map(async ([k, l]) => (await linkWorks(l.url, unverified.has(k))) ? k : null));
  for (const k of [...byUrl.keys()]) if (!alive.includes(k)) { console.log(`[find-listings] dead link: ${byUrl.get(k)!.url}`); byUrl.delete(k); }

  // Locate each address so it shows on the map and gets a real commute time; drop ones far from the school.
  const near = { lat: school.lat, lng: school.lng };
  const out = await Promise.all([...byUrl.values()].map(async l => {
    let location: { lat: number; lng: number; hood?: string; city?: string } | null = null;
    const addr = [l.street_address || l.neighborhood, l.city].filter(Boolean).join(", ");
    if (addr && process.env.GOOGLE_MAPS_SERVER_KEY) {
      try { const g = await geocode(addr, near); if (g.found && g.lat != null && g.lng != null) location = { lat: g.lat, lng: g.lng, hood: g.hood, city: g.city }; }
      catch { /* keep it unlocated */ }
    }
    if (location && kmBetween(near, location) > 40) { console.log(`[find-listings] too far: ${l.url}`); return null; }
    return { listing: l, location };
  }));
  return json({ results: out.filter(Boolean), searchedAt: new Date().toISOString() });
}

/** strict: the link wasn't in the search results, so it must open successfully to count. */
async function linkWorks(url: string, strict = false): Promise<boolean> {
  try {
    const r = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(6000),
      headers: { "user-agent": "Mozilla/5.0 (compatible; StudentNestLinkCheck/1.0)", accept: "text/html" } });
    if (r.status === 404 || r.status === 410) return false;
    if (!r.ok) return !strict; // blocked or rate-limited: can't tell, so keep it unless unverified
    if (/craigslist\.org/i.test(url)) {
      const html = (await r.text()).slice(0, 200000);
      if (/This posting has (been deleted|expired)|posting has been flagged for removal/i.test(html)) return false;
    } else r.body?.cancel();
    return true;
  } catch { return !strict; } // timeout or network error
}
