// Serves the Street View picture of a listing's address, so the Google key stays on the server.
// GET /api/street-photo?lat=42.34142&lng=-71.08804  →  a 480×320 JPEG, cached for a week.

export async function GET(req: Request) {
  const key = process.env.GOOGLE_MAPS_SERVER_KEY;
  const q = new URL(req.url).searchParams;
  const lat = Number(q.get("lat")), lng = Number(q.get("lng"));
  if (!key || !Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180)
    return new Response("Not found", { status: 404 });
  const r = await fetch(`https://maps.googleapis.com/maps/api/streetview?size=480x320&location=${lat.toFixed(5)},${lng.toFixed(5)}&radius=60&fov=80&source=outdoor&key=${key}`);
  if (!r.ok || !(r.headers.get("content-type") || "").startsWith("image/")) return new Response("Not found", { status: 404 });
  return new Response(await r.arrayBuffer(), {
    headers: { "content-type": r.headers.get("content-type")!, "cache-control": "public, max-age=604800, s-maxage=604800" },
  });
}
