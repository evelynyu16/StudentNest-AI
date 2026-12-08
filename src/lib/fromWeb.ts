import { hash } from "./format";
import type { Anchor, Listing } from "./types";

/** A listing the AI found on the web (see api/find-listings.ts). */
export interface WebResult {
  listing: {
    title: string; url: string; source: string; street_address: string; neighborhood: string; city: string;
    unit_type: "room" | "studio" | "apartment"; bedrooms: number; rent: number; utilities: number; utilities_included: boolean;
    other_monthly_fees: number; other_fees_note: string; security_deposit: number; last_month_required: boolean;
    broker_fee: number; application_fee: number; available_date: string; lease: string; estimated_fields: string[]; scam_signs: string[];
  };
  location: { lat: number; lng: number; hood?: string; city?: string } | null;
  photo?: { url: string; credit: string };
  rating?: { stars: number; count: number; name: string; url: string };
}

export function listingFromWeb({ listing: p, location: loc, photo, rating }: WebResult, anchor: Anchor): Listing {
  const room = p.unit_type === "room";
  const n = (v: number) => Math.max(0, Math.round(Number(v) || 0));
  return {
    id: "w-" + hash(p.url).toString(36),
    origin: "web",
    title: p.title || "Listing",
    street: p.street_address, hood: p.neighborhood || loc?.hood || "", city: p.city || loc?.city || anchor.city,
    lat: loc?.lat ?? null, lng: loc?.lng ?? null,
    rent: n(p.rent), beds: room ? 1 : p.unit_type === "studio" ? 0 : Math.max(1, Math.round(p.bedrooms || 1)), room,
    util: p.utilities_included ? 0 : n(p.utilities),
    fees: n(p.other_monthly_fees), feeNote: p.other_fees_note,
    app: n(p.application_fee), security: n(p.security_deposit), last: !!p.last_month_required, broker: n(p.broker_fee), holding: 0,
    avail: /^\d{4}-\d{2}-\d{2}$/.test(p.available_date) ? p.available_date : "",
    lease: p.lease || "Not stated", source: p.source || "Web", url: p.url,
    flags: p.scam_signs || [], note: "Found by AI web search. Open the original listing to confirm the price and that it’s still available.",
    anchor, estimated: p.estimated_fields || [],
    photo, rating,
  };
}
