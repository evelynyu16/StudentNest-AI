import { useState } from "react";
import { StreetThumb } from "./StreetThumb";
import type { Commute } from "../hooks/useCommutes";
import { availText, bedsText, cap, fmt, MODE_TEXT, monthly, moveInCash, perPerson, plainName, typeLabel } from "../lib/format";
import { directionsUrl, placeUrl, pointUrl } from "../lib/geo";
import { GENERIC_HOODS } from "../lib/schools";
import type { Listing, Mode } from "../lib/types";

const MAPS_KEY = import.meta.env.VITE_GOOGLE_MAPS_KEY as string | undefined;

function brokerTip(l: Listing) {
  return l.anchor.st === "MA"
    ? "Since August 1, 2025, Massachusetts requires whoever hired the broker to pay the fee. Ask who hired this broker before agreeing to pay."
    : "Rules on who pays a broker fee differ by city and state. Ask who hired this broker and check your local rules before agreeing to pay.";
}

interface Props {
  l: Listing; mode: Mode; commute: Commute | null; saved: boolean; open: boolean; highlighted: boolean;
  onSave: () => void; onToggle: () => void; onHover: () => void;
}

export function ListingCard({ l, mode, commute, saved, open, highlighted, onSave, onToggle, onHover }: Props) {
  const m = monthly(l) || 1, pp = perPerson(l), n = l.room ? 1 : cap(l);
  const place = l.city || l.anchor.city || l.anchor.short;
  const where = [l.street, l.hood, l.city].filter(Boolean).join(", ");
  const listed = `Listed rent ${fmt(l.rent)} for ${bedsText(l)}` + (l.util ? `, plus ${fmt(l.util)} utilities` : "") + (l.fees ? ` and ${fmt(l.fees)} ${(l.feeNote || "fees").toLowerCase()}` : "");
  const cash = moveInCash(l);
  const rows = ([["First month", l.rent], l.last ? ["Last month", l.rent] : null, l.security ? ["Security deposit", l.security] : null,
    l.broker ? ["Broker fee (as stated in the listing)", l.broker] : null, l.app ? ["Application fee", l.app] : null,
    l.holding ? ["Holding deposit", l.holding] : null].filter(Boolean)) as [string, number][];
  const located = !(l.anchor.lat === 0 && l.anchor.lng === 0); // campus wasn't found: map is illustrative
  const has = located && l.lat != null && l.lng != null;
  const town = place && l.anchor.st && !place.includes(",") ? `${place}, ${l.anchor.st}` : place;
  // Old saved sample listings have made-up streets, so point Maps at their neighborhood; real ones at the address.
  const area = [GENERIC_HOODS.includes(l.hood) ? "" : l.hood, town].filter(Boolean).join(", ");
  const spot = l.origin !== "sample" && l.street ? [l.street, town].filter(Boolean).join(", ") : area;
  const campus = l.anchor.label || l.anchor;
  const links: [string, string][] = [
    [spot ? placeUrl(spot) : has ? pointUrl({ lat: l.lat!, lng: l.lng! }) : placeUrl(`${l.title}, ${place}`), "View on Google Maps"],
    ...(has ? [[directionsUrl(spot || { lat: l.lat!, lng: l.lng! }, campus, mode), "Route to campus"] as [string, string]] : []),
    l.url ? [l.url, `Original listing on ${plainName(l.source)}`] : null,
  ].filter(Boolean) as [string, string][];
  const est = new Set((l.estimated || []).map(s => s.toLowerCase()));

  return (
    <article className={"card" + (highlighted ? " hl" : "")} id={"card-" + l.id} onMouseEnter={onHover}>
      <div className="card-top">
        <Thumb l={l} />
        <div className="card-main">
          <div className="card-head">
            <div>
              {l.origin === "pasted" && <span className="badge">Pasted by you</span>}
              <h2>{l.title}</h2>
              {l.rating && <Stars r={l.rating} />}
              <div className="where">{where || "Address not stated"}{l.avail ? ` · Available ${availText(l.avail)}` : ""}</div>
            </div>
            <div className="price"><em className="utype">{typeLabel(l)}</em><strong>{fmt(pp)}</strong><span>per person / mo</span></div>
          </div>
          <div className="bar" aria-hidden="true" title={listed}>
            <i style={{ width: `${l.rent / m * 100}%`, background: "var(--seg-rent)" }} />
            <i style={{ width: `${l.util / m * 100}%`, background: "var(--seg-util)" }} />
            <i style={{ width: `${l.fees / m * 100}%`, background: "var(--seg-fee)" }} />
          </div>
          <div className="commute">
            {commute
              ? <span><strong>{commute.min} min</strong> {MODE_TEXT[mode]} to {l.anchor.short}{!commute.real && <span className="muted"> (estimate)</span>}</span>
              : <span className="muted">No address in the post, so no commute time.</span>}
          </div>
        </div>
      </div>
      {l.flags.length > 0 && (
        <div className="flag" role="note"><strong>Possible rental scam: don’t send money yet</strong>
          <ul>{l.flags.map(f => <li key={f}>{f}</li>)}</ul></div>
      )}
      <div className="actions">
        <button className={"btn " + (saved ? "saved" : "primary")} onClick={onSave}>{saved ? "✓ Saved" : "Save to tracker"}</button>
        <button className="btn" onClick={onToggle} aria-expanded={open}>{open ? "Hide details" : "Cost details"}</button>
        <span className="links">{links.map(([h, t]) => <a key={t} href={h} target="_blank" rel="noopener">{t.replace("View on Google Maps", "Map").replace("Route to campus", "Route").replace(/^Original listing on /, "")} ↗</a>)}</span>
      </div>
      {open && (
        <div className="details">
          <div className="legend">{listed}{n > 1 ? `, split ${n} ways (one person per bedroom)` : ""}{est.has("utilities") ? ". Utilities are estimated" : ""}.</div>
          <dl>
            {rows.map(([k, v]) => <FragmentRow key={k} k={k} v={v} />)}
            <dt className="total">Cash needed to move in</dt><dd className="total">{fmt(cash)}{n > 1 ? ` (${fmt(cash / n)} each)` : ""}</dd>
          </dl>
          {l.broker > 0 && <div className="tip">{brokerTip(l)}</div>}
          {l.note && <div className="tip">{l.note}</div>}
          {!!l.questions?.length && <div className="tip"><strong>Ask before you pay</strong><ul className="rec-list">{l.questions.map(q => <li key={q}>{q}</li>)}</ul></div>}
          {!!l.estimated?.length && <div className="meta">Estimated by AI, not stated in the post: {l.estimated.join(", ")}.</div>}
          <div className="meta">Lease: {l.lease}. Found on {plainName(l.source)}.</div>
        </div>
      )}
    </article>
  );
}

/** The listing's photo, or a plain tile when there is none (or it fails to load). */
function Thumb({ l }: { l: Listing }) {
  const [broken, setBroken] = useState(false);
  if (!l.photo || broken) {
    const none = (
      <div className="thumb none" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="currentColor" /></svg>
        <span>No photo</span>
      </div>
    );
    // The site hid its photos: show the building from Street View when the address is located.
    return MAPS_KEY && l.street && l.lat != null && l.lng != null
      ? <StreetThumb lat={l.lat} lng={l.lng} title={l.title} fallback={none} />
      : none;
  }
  return (
    <figure className="thumb">
      <img src={l.photo.url} alt={`Photo of ${l.title}`} loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} />
      <figcaption>{plainName(l.photo.credit)}</figcaption>
    </figure>
  );
}

function Stars({ r }: { r: NonNullable<Listing["rating"]> }) {
  const label = `${r.stars.toFixed(1)} out of 5 stars from ${r.count} Google reviews${r.name ? ` of ${r.name}` : ""}`;
  const body = <><span className="stars-icons" style={{ "--fill": `${(r.stars / 5) * 100}%` } as React.CSSProperties} aria-hidden="true">★★★★★</span>
    <strong>{r.stars.toFixed(1)}</strong> <span className="muted">({r.count.toLocaleString()} Google reviews)</span></>;
  return r.url
    ? <a className="stars" href={r.url} target="_blank" rel="noopener" aria-label={label} title={label}>{body}</a>
    : <span className="stars" aria-label={label} title={label}>{body}</span>;
}

function FragmentRow({ k, v }: { k: string; v: number }) {
  return <><dt>{k}</dt><dd>{fmt(v)}</dd></>;
}
