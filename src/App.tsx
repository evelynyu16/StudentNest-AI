import { useEffect, useRef, useState } from "react";
import { APIProvider } from "@vis.gl/react-google-maps";
import { AuthDialog } from "./components/AuthDialog";
import { PasteDialog } from "./components/PasteDialog";
import { GuideView } from "./components/GuideView";
import { SearchView } from "./components/SearchView";
import { TrackerView } from "./components/TrackerView";
import { signOut, useAuth } from "./hooks/useAuth";
import { setTheme, useTheme } from "./hooks/useTheme";
import { geocodeApi } from "./lib/api";
import { hash } from "./lib/format";
import { findSchool, GENERIC_HOODS, SCHOOLS, type School } from "./lib/schools";
import { DEFAULT_FILTERS, type Filters, type Listing, type TrackerItem } from "./lib/types";
import { useTracker } from "./hooks/useTracker";

const illustrative = (v: string): School => ({ known: false, key: "u" + hash(v), name: v, label: v, short: v.slice(0, 25), city: "", st: "", idx: 0.85, hoods: GENERIC_HOODS, places: [], lat: 0, lng: 0, alias: [] });
const schoolMsgFor = (s: School) => ({
  err: false,
  text: (s.located ? `Found ${s.label}. ` : "") + `Search real listings around ${s.short}, or paste ones you’ve found.`,
});

// One Google Maps loader for the whole app: the map and the Street View pictures on the cards.
const MAPS_KEY = import.meta.env.VITE_GOOGLE_MAPS_KEY as string | undefined;

const viewFromHash = () => location.hash === "#tracker" ? "tracker" : location.hash === "#guide" ? "guide" : "search";

export function App() {
  const { user, enabled: authEnabled } = useAuth();
  const t = useTracker(user);
  const theme = useTheme();
  const [view, setView] = useState(viewFromHash);
  const [school, setSchool] = useState<School>(SCHOOLS[0]);
  const [schoolMsg, setSchoolMsg] = useState(schoolMsgFor(SCHOOLS[0]));
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState<false | string>(false);
  const pending = useRef("");
  const [undo, setUndo] = useState<TrackerItem | null>(null);
  const undoTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const on = () => { setView(viewFromHash()); scrollTo(0, 0); };
    addEventListener("hashchange", on); return () => removeEventListener("hashchange", on);
  }, []);
  useEffect(() => { if (user) setAuthOpen(false); }, [user]);

  const pickSchool = (s: School) => { setSchool(s); setSchoolMsg(schoolMsgFor(s)); };
  const onSchoolInput = (v: string) => { const s = findSchool(v, true); if (s && s.key !== school.key) pickSchool(s); };
  const onSchoolCommit = async (raw: string) => {
    const v = raw.trim();
    if (!v || v === school.label || v === school.name || v === pending.current) return;
    const s = findSchool(v, false);
    if (s) return pickSchool(s);
    if (v.length < 3) return;
    pending.current = v;
    setSchoolMsg({ err: false, text: `Finding “${v}”…` });
    try {
      const g = await geocodeApi(v);
      if (pending.current !== v) return;
      if (!g.found || g.lat == null || g.lng == null) { setSchoolMsg({ err: true, text: `Couldn’t find “${v}”. Try a school name or a full street address with the city.` }); return; }
      const name = g.name || v;
      pickSchool({ known: true, located: true, key: "g" + hash(name + g.lat + g.lng), name, city: g.city || "", st: g.st || "", short: name.slice(0, 25),
        label: g.city ? `${name}, ${g.city}` : name, lat: g.lat, lng: g.lng, idx: 0.85, hoods: g.hood ? [g.hood, ...GENERIC_HOODS.slice(1)] : GENERIC_HOODS, places: [], alias: [] });
    } catch {
      if (pending.current !== v) return;
      setSchool(illustrative(v));
      setSchoolMsg({ err: true, text: `Address lookup isn’t available right now, so “${v}” can’t be searched yet. Try again in a moment.` });
    } finally { if (pending.current === v) pending.current = ""; }
  };

  // Remove right away, then offer Undo for 8 seconds instead of asking to confirm.
  const removeSaved = (id: string) => {
    const item = t.tracker[id]; if (!item) return;
    t.remove(id);
    setUndo(item);
    clearTimeout(undoTimer.current);
    undoTimer.current = setTimeout(() => setUndo(null), 8000);
  };
  const undoRemove = () => { if (undo) t.restore(undo); setUndo(null); clearTimeout(undoTimer.current); };
  const toggleSave = (l: Listing) => { if (t.tracker[l.id]) removeSaved(l.id); else t.save(l); };
  const openPaste = () => setPasteOpen(true);
  const count = Object.keys(t.tracker).length;

  const page = (
    <>
      <header className="top">
        <div className="top-inner">
          <a className="brand" href="#search" aria-label="StudentNest AI home">
            <img className="brand-logo" src="/favicon.svg" alt="" width={30} height={30} />
            <span className="brand-name">StudentNest</span> <small>Off-campus housing for students</small>
          </a>
          <nav className="nav" aria-label="Main">
            <a href="#search" aria-current={view === "search" ? "page" : undefined}>Search</a>
            <a href="#tracker" aria-current={view === "tracker" ? "page" : undefined}>Tracker<span className="count">{count}</span></a>
            <a href="#guide" aria-current={view === "guide" ? "page" : undefined}>Guide</a>
          </nav>
          <div className="account">
            <button className="icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}>
              {theme === "dark"
                ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" fill="currentColor" /></svg>}
            </button>
            {authEnabled ? (user
              ? <><span className="avatar" title={user.email || ""}>{(user.email || "?")[0].toUpperCase()}</span><button className="link-btn" onClick={() => signOut()}>Sign out</button></>
              : <button className="btn" onClick={() => setAuthOpen("")}>Sign in</button>)
              : <span className="muted small" title="Add Supabase keys to enable sign-in">Saved on this device</span>}
          </div>
        </div>
      </header>

      <main>
        {t.syncError && <div className="flag" role="alert">{t.syncError}</div>}
        {view === "search" ? (
          <SearchView school={school} schoolMsg={schoolMsg} onSchoolInput={onSchoolInput} onSchoolCommit={onSchoolCommit} onPickSchool={pickSchool}
            filters={filters} setFilters={setFilters} tracker={t.tracker} onToggleSave={toggleSave} onPaste={openPaste}
            needsSignIn={authEnabled && !user} onSignIn={() => setAuthOpen("Sign in to search real listings and keep them saved.")} />
        ) : view === "guide" ? <GuideView /> : (
          <section>
            <div className="summary"><h1>Your tracker</h1>
              <p>Move each apartment along as you hear back, then compare them side by side.{!user && authEnabled ? " Sign in to keep this list on all your devices." : ""}</p></div>
            {t.loading ? <div className="empty"><p>Loading your saved apartments…</p></div> :
              <TrackerView tracker={t.tracker} prio={t.prio} mode={filters.mode} setStatus={t.setStatus} setNote={t.setNote} remove={removeSaved} setPriority={t.setPriority} onPaste={openPaste} />}
          </section>
        )}
      </main>

      <PasteDialog open={pasteOpen} onClose={() => setPasteOpen(false)} school={school} needsSignIn={authEnabled && !user}
        onSignIn={() => setAuthOpen("Sign in to paste listings and keep them saved.")}
        onSave={l => { t.save(l); location.hash = "#tracker"; }} />
      {undo && (
        <div className="toast" role="status">
          <span>Removed “{undo.listing.title}”{undo.note ? " and its note" : ""}.</span>
          <button className="link-btn" onClick={undoRemove}>Undo</button>
        </div>
      )}
      {authEnabled && <AuthDialog open={authOpen !== false} onClose={() => setAuthOpen(false)} reason={authOpen || undefined} />}
    </>
  );
  return MAPS_KEY ? <APIProvider apiKey={MAPS_KEY}>{page}</APIProvider> : page;
}
