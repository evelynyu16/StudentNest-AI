// Real listings near a school, found by AI web search (api/find-listings). Each search costs a few cents,
// so results are kept in this browser for a day and a new search only runs when the student asks.
import { useCallback, useEffect, useRef, useState } from "react";
import { findListingsApi } from "../lib/api";
import { listingFromWeb } from "../lib/fromWeb";
import type { School } from "../lib/schools";
import type { Listing } from "../lib/types";

const DAY = 24 * 60 * 60 * 1000;
interface Saved { at: string; listings: Listing[]; demo?: boolean }
const keyOf = (s: School) => "studentnest-real:" + s.key;
function load(s: School): Saved | null {
  try {
    const v = JSON.parse(localStorage.getItem(keyOf(s)) || "null") as Saved | null;
    return v && Date.now() - Date.parse(v.at) < DAY ? v : null;
  } catch { return null; }
}

export type SearchState = { status: "idle" | "loading" | "done" | "error"; error?: string; at?: string; demo?: boolean };

export function useRealListings(school: School) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [state, setState] = useState<SearchState>({ status: "idle" });
  const current = useRef(school.key);   // ignore a search that finishes after the student switched school

  useEffect(() => {
    current.current = school.key;
    const v = load(school);
    setListings(v?.listings || []);
    setState(v ? { status: "done", at: v.at, demo: v.demo } : { status: "idle" });
  }, [school.key]);

  const search = useCallback(async () => {
    const key = school.key;
    setState({ status: "loading" });
    try {
      const r = await findListingsApi({ label: school.label, city: school.city, lat: school.lat, lng: school.lng });
      const anchor = { short: school.short, city: school.city, st: school.st, lat: school.lat, lng: school.lng, label: school.label };
      const ls = r.results.map(x => listingFromWeb(x, anchor));
      try { localStorage.setItem(keyOf(school), JSON.stringify({ at: r.searchedAt, listings: ls, demo: r.demo })); } catch { /* storage full or blocked */ }
      if (current.current !== key) return;
      setListings(ls); setState({ status: "done", at: r.searchedAt, demo: r.demo });
    } catch (e) {
      if (current.current !== key) return;
      setState({ status: "error", error: (e as Error).message || "The search failed. Try again." });
    }
  }, [school]);

  return { listings, state, search };
}
