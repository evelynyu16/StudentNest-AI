// A photo and, for apartment buildings, the Google rating for a listing's address.
// Uses Places API (New) and the Street View Static API with GOOGLE_MAPS_SERVER_KEY. If either API
// isn't enabled for that key, the listing just goes without; nothing fails.

export interface Photo { url: string; credit: string }
export interface Rating { stars: number; count: number; name: string; url: string }

type LatLng = { lat: number; lng: number };
const km = (a: LatLng, b: LatLng) =>
  Math.hypot((b.lng - a.lng) * 111.32 * Math.cos(a.lat * Math.PI / 180), (b.lat - a.lat) * 110.57);

// Google place types that mean "a residential building", so a ground-floor shop's rating is never shown.
const RESIDENTIAL = ["apartment_complex", "apartment_building", "condominium_complex", "housing_complex"];

interface Place {
  displayName?: { text: string }; rating?: number; userRatingCount?: number; types?: string[];
  photos?: { name: string }[]; googleMapsUri?: string; location?: { latitude: number; longitude: number };
}

/** The apartment building at this address on Google Maps: its rating and its first photo. */
export async function buildingInfo(address: string, at: LatLng): Promise<{ rating?: Rating; photo?: Photo }> {
  const key = process.env.GOOGLE_MAPS_SERVER_KEY;
  if (!key) return {};
  try {
    const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST", signal: AbortSignal.timeout(6000),
      headers: {
        "content-type": "application/json", "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "places.displayName,places.rating,places.userRatingCount,places.types,places.photos.name,places.googleMapsUri,places.location",
      },
      body: JSON.stringify({
        textQuery: `apartment building at ${address}`, maxResultCount: 3,
        locationBias: { circle: { center: { latitude: at.lat, longitude: at.lng }, radius: 200 } },
      }),
    });
    if (!r.ok) return {};
    const places = ((await r.json()) as { places?: Place[] }).places || [];
    // Only a residential place standing at this address (within ~120 m of where the address geocodes).
    const p = places.find(p => p.types?.some(t => RESIDENTIAL.includes(t)) && p.location
      && km(at, { lat: p.location.latitude, lng: p.location.longitude }) < 0.12);
    if (!p) return {};
    const out: { rating?: Rating; photo?: Photo } = {};
    if (p.rating && (p.userRatingCount || 0) >= 3)
      out.rating = { stars: p.rating, count: p.userRatingCount!, name: p.displayName?.text || "", url: p.googleMapsUri || "" };
    const photoName = p.photos?.[0]?.name;
    if (photoName) {
      const m = await fetch(`https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=480&skipHttpRedirect=true&key=${key}`, { signal: AbortSignal.timeout(6000) });
      const uri = m.ok ? ((await m.json()) as { photoUri?: string }).photoUri : undefined;
      if (uri) out.photo = { url: uri, credit: "Photo from Google Maps" };
    }
    return out;
  } catch { return {}; }
}

/** A Street View picture of the address, if Google has one there. The image is served by /api/street-photo. */
export async function streetViewPhoto(at: LatLng): Promise<Photo | undefined> {
  const key = process.env.GOOGLE_MAPS_SERVER_KEY;
  if (!key) return undefined;
  try {
    // The metadata request is free and says whether there is imagery near this point.
    const r = await fetch(`https://maps.googleapis.com/maps/api/streetview/metadata?location=${at.lat},${at.lng}&radius=60&source=outdoor&key=${key}`, { signal: AbortSignal.timeout(5000) });
    if (!r.ok || ((await r.json()) as { status: string }).status !== "OK") return undefined;
    return { url: `/api/street-photo?lat=${at.lat.toFixed(5)}&lng=${at.lng.toFixed(5)}`, credit: "Google Street View" };
  } catch { return undefined; }
}
