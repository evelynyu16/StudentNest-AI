// A Street View picture of a listing's building, for listings whose own site hides its photos
// (Zillow, Apartments.com). It uses the Maps JavaScript API that already draws the map, so no
// extra Google API needs enabling. It loads only when the card scrolls into view, and it is a
// still picture: the panorama ignores pointer input.
import { useMapsLibrary } from "@vis.gl/react-google-maps";
import { useEffect, useRef, useState } from "react";

type LatLng = { lat: number; lng: number };

/** Compass bearing from a to b, in degrees, so the camera faces the building. */
function bearing(a: LatLng, b: LatLng) {
  const r = Math.PI / 180, y = Math.sin((b.lng - a.lng) * r) * Math.cos(b.lat * r);
  const x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lng - a.lng) * r);
  return (Math.atan2(y, x) / r + 360) % 360;
}

export function StreetThumb({ lat, lng, title, fallback }: { lat: number; lng: number; title: string; fallback: React.ReactNode }) {
  const sv = useMapsLibrary("streetView");
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [state, setState] = useState<"wait" | "ok" | "none">("wait");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!sv || !seen || !box.current) return;
    let live = true;
    new sv.StreetViewService().getPanorama({ location: { lat, lng }, radius: 60, source: sv.StreetViewSource.OUTDOOR })
      .then(({ data }: { data: { location?: { pano?: string; latLng?: { toJSON(): LatLng } } } }) => {
        const at = data.location?.latLng;
        if (!live || !box.current || !data.location?.pano || !at) { if (live) setState("none"); return; }
        new sv.StreetViewPanorama(box.current, {
          pano: data.location.pano, pov: { heading: bearing(at.toJSON(), { lat, lng }), pitch: 8 }, zoom: 0,
          disableDefaultUI: true, clickToGo: false, linksControl: false, scrollwheel: false, disableDoubleClickZoom: true,
          showRoadLabels: false, motionTracking: false, motionTrackingControl: false, addressControl: false,
        });
        setState("ok");
      })
      .catch(() => { if (live) setState("none"); });
    return () => { live = false; };
  }, [sv, seen, lat, lng]);

  if (state === "none") return <>{fallback}</>;
  return (
    <figure className="thumb street" aria-label={`Street View of ${title}`}>
      {/* Google draws its own logo and attribution on the picture. */}
      <div ref={box} className="street-pano" />
    </figure>
  );
}
