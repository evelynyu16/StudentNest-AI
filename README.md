# StudentNest AI

**StudentNest AI: https://studentnest-ai.vercel.app**

**Demo video:** https://drive.google.com/file/d/1nnpnPpdtWzDctGuKf-KNwM3cPkVcXKXZ/view?usp=sharing

StudentNest helps university students find off-campus housing: it searches the web for real apartments near their school, shows the true all-in cost of each one, reads listings pasted from anywhere with AI, warns about rental scams, and helps compare options to make a decision.

CS 5340 Human-Computer Interaction, Fall 2026, Team F26_08.

## Team Members

| Name | GitHub | Role |
|------|--------|------|
| Bo Hu | [`BoHu1122`](https://github.com/BoHu1122) | User research: interviews and synthesis |
| Fanchao Yu | [`evelynyu16`](https://github.com/evelynyu16) | Solution concept, user flow and design decisions |
| Na Yin | [`ynbonvayage`](https://github.com/ynbonvayage) | Implementation: frontend, backend, AI features, maps and sign-in |

Each of us also interviewed two participants.

## Project Description

Finding an off-campus apartment is stressful and time-consuming for many university students. Listings are scattered across many platforms, written in inconsistent formats, and often missing key details such as total cost, lease terms, or commute time. Students new to the city, including transfer and international students who cannot visit in person, also face the risk of rental scams and unfamiliar local rules.

Through interviews with students, we found that **finding listings is not the hard part; deciding is.** Students struggle to see the real upfront cost, compare options with different details, and judge how long the commute really takes. StudentNest is built around that decision: the tool organizes and compares, and the student checks and decides.

## Project Status

**Final project.** The app is complete and deployed at the link above. It also runs on your own computer with no accounts or API keys (see [Run it yourself](#run-it-yourself)).

---

## Features

Click a feature to see how to use it and a screenshot. The same walkthrough is on the site's [Guide page](https://studentnest-ai.vercel.app/#guide).

### 🔍 Search around your school
Find **real apartments advertised right now** near any school or address. AI searches Zillow, Apartments.com, Craigslist and other sites, and every price is **all-in per person**, so listings with different fees can be compared fairly.

<details>
<summary>How to use it</summary>

1. Type your school or an address, or pick a quick chip such as **Northeastern**.
2. Click **Search real listings** and wait 30 to 60 seconds. Results are kept in your browser for a day; click **Search again** for fresh ones.
3. Choose how you get to campus (Transit, Walk, Bike) and drag the **Max commute** and **All-in budget** sliders.
4. Each card shows a **photo**, the price per person, the travel time to campus and links to the map, the route and the **original listing**; the map shows where each one is (the green star is campus).

![Search page with filters, listing cards and map](docs/screenshots/01-search.jpg)
</details>

### 💵 See the real cost before you commit
Rent is only part of the cost. StudentNest adds up the cash you need on move-in day and gives tips specific to each listing.

<details>
<summary>How to use it</summary>

1. Click **Cost details** on a listing card.
2. See how the monthly price is made up (rent, utilities, fees), then the first month, last month, security deposit, broker and application fees, and the total cash needed to move in.
3. Click **Save to tracker** to keep the listing.

![Cost details expanded on a listing card](docs/screenshots/02-cost-details.jpg)
</details>

### ✨ Paste any listing and let AI read it
Listings are scattered across Zillow, Craigslist, Facebook, WeChat and WhatsApp groups. Paste any of them, and AI turns the post into a structured listing you can compare with the others.

<details>
<summary>How to use it</summary>

1. Click **+ Paste a listing you found**.
2. Paste the post text, add screenshots, or paste a link.
3. Click **Convert with AI**. (Or click **Enter details by hand instead**.)

![Paste a listing dialog](docs/screenshots/07-paste.jpg)
</details>

### 🚩 Scam warnings
Students who can't visit in person are easy targets for rental scams. When a pasted post shows warning signs, StudentNest flags them before you send any money.

<details>
<summary>How to use it</summary>

1. After **Convert with AI**, check the result. A red box lists any scam signs, such as an owner who is abroad, payment before a viewing, gift cards or wire transfers, or pressure to decide today.
2. Fields with a yellow edge were estimated because the post didn't say; fix them if you know better.
3. Read the suggested **Ask before you pay** questions, then save.

![AI result with scam warning and editable fields](docs/screenshots/08-ai-result.jpg)
</details>

### 📋 Track and get a recommendation
Keep every apartment you're considering in one place. Tell StudentNest what matters most to you, and it recommends the best match and explains why.

<details>
<summary>How to use it</summary>

1. Open **Tracker** at the top.
2. Under **What matters to you**, set how much you care about all-in cost, commute and cash needed to move in.
3. Move each apartment through **Interested → Contacted → Toured → Applied**, and add notes such as "tour Sat 2pm".

![Tracker with recommendation and saved apartments](docs/screenshots/03-tracker.jpg)
</details>

### ⚖️ Compare side by side
See your saved apartments in one table so the trade-offs are clear at a glance.

<details>
<summary>How to use it</summary>

Scroll down in **Tracker** to **Compare side by side**. The best value in each row is green.

![Side-by-side comparison table](docs/screenshots/04-compare.jpg)
</details>

### 🔐 Sign in to keep your list everywhere
Signing in saves your tracker, notes and pasted listings to your account, so they follow you across devices. Searching real listings, AI pasting and real commute times need sign-in.

<details>
<summary>How to use it</summary>

1. Click **Sign in** in the top right and enter your email.
2. Open the link in your inbox on the same device.
3. Anything you saved before signing in moves into your account.

![Sign-in dialog](docs/screenshots/05-sign-in.jpg)
</details>

### 🌙 Light and dark mode
Switch themes with one click; the map switches too, and the choice is remembered.

<details>
<summary>How to use it</summary>

Click the moon (or sun) button in the top right.

![Dark mode](docs/screenshots/06-dark-mode.jpg)
</details>

---

## Run it yourself

The fastest way to try StudentNest is the **live demo** above. To run it on your own computer, follow these steps. **No accounts or API keys are needed** to run it.

### Requirements

- [Node.js](https://nodejs.org) **20.19 or newer** (22 LTS recommended). Check with `node -v`.
- npm 10 or newer (comes with Node).
- Git, and a modern browser (Chrome, Safari, Firefox or Edge).

We tested it with Node 25.2.1 and npm 11.6.2 on macOS.

### Quick start (no keys)

```bash
git clone https://github.com/evelynyu16/StudentNest-AI.git
cd StudentNest-AI
npm install
npm run dev
```

Open **http://localhost:5173**. With no keys the app runs in **demo mode**:

- **Search:** pick **Northeastern** and click **Search real listings**. You get a saved real search (11 listings from Zillow, Apartments.com and Craigslist, found by the AI search on Dec 7, 2026), each with its original link. The page says it is in demo mode.
- **Map and commute:** a schematic map, and commute times estimated from distance.
- **Paste a listing:** **Enter details by hand** works. **Convert with AI** needs an OpenAI key.
- **Tracker, recommendation, compare, dark mode, Guide page:** everything works. The tracker is saved in your browser, so there is no sign-in button.

To turn on the real services (AI search anywhere, the Google map, real commute times, sign-in), copy the template and fill in keys as described in Steps 1–5 below:

```bash
cp .env.example .env.local
```

Restart `npm run dev` after editing `.env.local`.

### How the frontend and backend run

There is one command for both. `npm run dev` starts Vite, which serves:

- **Frontend:** the React app in `src/`, at http://localhost:5173.
- **Backend:** the server functions in `api/` (`find-listings`, `parse-listing`, `geocode`, `commute`, `street-photo`), at http://localhost:5173/api/…. A small plugin in `vite.config.ts` runs them locally. On Vercel the same files run as serverless functions.
- **Database:** Supabase (hosted PostgreSQL), only when its keys are set. The tables come from [`supabase/schema.sql`](supabase/schema.sql).

Other commands:

| Command | What it does |
|---|---|
| `npm run dev` | Frontend + backend for development, with hot reload |
| `npm run typecheck` | TypeScript check |
| `npm run build` | Production build of the frontend into `dist/` |
| `npm run preview` | Serves the built frontend only (no `/api`). Use `npm run dev` or Vercel for the full app |

### Dependencies

Installed by `npm install` from `package.json` (exact versions are pinned in `package-lock.json`):

| Package | Used for |
|---|---|
| `react`, `react-dom` | User interface |
| `vite`, `@vitejs/plugin-react`, `typescript`, `@types/*` | Dev server, build and type checking |
| `openai`, `zod` | AI listing search and pasted-listing parser (structured output) |
| `@supabase/supabase-js` | Email sign-in and the saved tracker |
| `@vis.gl/react-google-maps` | Google map |

External services (all optional, see Steps 1–5): Supabase, OpenAI API, Google Maps Platform, Vercel.

### Test / demo accounts

- **Locally with no keys:** no account needed. Sign-in is turned off and everything is saved in the browser.
- **Live demo:** there are no shared passwords. Click **Sign in**, enter any email address, and open the sign-in link we email you (check spam). Signing in is needed only for the AI search, AI pasting and real commute times.

### Sample data

With no OpenAI key, the search for Northeastern returns a saved real search: [`api/_demo/northeastern.ts`](api/_demo/northeastern.ts) holds 11 listings that the AI search found on Zillow, Apartments.com and Craigslist on Dec 7, 2026, each with its original link. No other sample data is needed.

---

## The task shown in our video

**Task:** *"I'm a Northeastern student at Silicon Valley Campus. My all-in budget is $2,500 a month and I want a commute under 30 minutes by transit. Find three good options, save them, and see which one StudentNest recommends. I also have a listing that I found from the outside source; I have the description; turn it into a listing and save it for comparison "*

You can repeat it with the [quick start](#quick-start-no-keys) (no keys). Expected results are for demo mode; on the live demo, the AI search finds fresh listings, so the numbers will differ.

| Step | What to do | Expected result |
|---|---|---|
| 1 | Open http://localhost:5173. Click the **Northeastern** chip, then **Search real listings**. | A note says **Demo mode: saved results from a real search on Dec 7, 2026**. 11 real listings are found and 8 are shown. |
| 2 | Keep **Transit** and **Max commute: 30 min**. Drag **All-in budget per person** to **$1,500**. | 3 listings are shown and 8 are hidden by the filters: *3BR on the Riverway* ($1,217 per person), *2BR on Huntington Ave* ($1,350) and *Furnished room sublease* ($1,500), each about 16–17 min by transit (estimated). |
| 3 | On *3BR on the Riverway*, click **Cost details**. | The monthly price is broken down, and **Cash needed to move in** is $7,300 ($2,433 each). |
| 4 | Click **Save to tracker** on the first two listings, then open **Tracker** at the top. | The tracker shows 2 apartments as **Interested**. **Best match for you** is *3BR on the Riverway* (100% match) with the reasons why; the next best is *2BR on Huntington Ave* (40%). |
| 5 | Scroll to **Compare side by side**. | A table compares the two apartments. The best value in each row is green. |
| 6 | Click **Remove** on one apartment, then **Undo** in the message at the bottom. | The message says *Removed "…"*, and Undo brings the apartment back. |

Also shown in the video (needs the live demo or an OpenAI key): **+ Paste a listing you found** → **Convert with AI** turns a pasted post into a listing, marks estimated fields with a yellow edge, and shows a red scam warning for posts with scam signs.

---

## Adding the real services (optional)

Each service has a free tier or costs a few cents for this project. Click a step to expand it.

<details>
<summary><b>Step 1: Environment variables</b></summary>

```bash
cp .env.example .env.local   # fill in the keys you have
npm run dev                  # http://localhost:5173
```

Every key is optional. Whatever is missing falls back to a simpler mode:

| Feature | Needs | Without it |
|---|---|---|
| Sign-in, tracker saved across devices | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Tracker is kept in this browser only; no sign-in button |
| Real listings search anywhere, and Paste a listing → AI converts it | `OPENAI_API_KEY` (optional `OPENAI_MODEL`) | Demo mode: saved real search for Northeastern; "Enter details by hand" still works |
| Real map | `VITE_GOOGLE_MAPS_KEY` (Maps JavaScript API) | Schematic map |
| Any school/address, real travel times | `GOOGLE_MAPS_SERVER_KEY` (Geocoding API + Routes API) | Built-in list of schools; commute is a distance estimate |
| Building photos for listings whose site hides its photos (optional) | `GOOGLE_MAPS_SERVER_KEY` with **Street View Static API** enabled | Those cards show "No photo"; listings that share their own photo still show it |
| "Continue with Google" sign-in | `VITE_ENABLE_GOOGLE_SIGNIN=true` and the Google provider on in Supabase | Email-link sign-in only |

Never commit `.env.local` or share the server keys over chat.
</details>

<details>
<summary><b>Step 2: Supabase</b> — sign-in and database (free)</summary>

1. Create a project at [supabase.com](https://supabase.com). Leave **Enable Data API** on, and turn on **automatic RLS** for new tables.
2. **Project Settings → API Keys**: copy the Project URL and the **publishable** key into `VITE_SUPABASE_URL` / `SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` / `SUPABASE_ANON_KEY`. The secret key is not needed.
3. **SQL Editor → New query**: paste [`supabase/schema.sql`](supabase/schema.sql) and click **Run**. It creates the `tracker_items` and `profiles` tables with row-level security, so each student only sees their own data.
4. **Authentication → Sign In / Providers**: keep **Email** on.
5. **Authentication → URL Configuration**: set **Site URL** to your deployed URL and add `http://localhost:5173/**` and `https://<your-app>.vercel.app/**` to **Redirect URLs**.
6. **Send sign-in emails from your own Gmail.** Supabase's built-in email service only delivers to members of your Supabase team, so other people never receive their sign-in link. To let anyone sign in:
   - In the Gmail account (a dedicated one such as `yourapp@gmail.com` keeps your personal address private), turn on **2-Step Verification**, then create an app password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
   - **Authentication → Emails → SMTP Settings**: turn on **Custom SMTP** with host `smtp.gmail.com`, port `465`, the Gmail address as sender and username, and the app password as password. Sender name: `StudentNest`.
   - **Authentication → Rate Limits**: raise **Rate limit for sending emails** to about 30 per hour.
   - Gmail sends up to about 500 emails a day. Tell users to check their spam folder if the link doesn't arrive.

Free projects pause after 7 days without use. Restore them from the Supabase dashboard before a demo.
</details>

<details>
<summary><b>Step 3: OpenAI</b> — listing search and parser (pay-as-you-go: 5 to 10 cents per search, a cent per pasted listing)</summary>

1. At [platform.openai.com](https://platform.openai.com), add credit under **Billing** and leave **auto-reload off** so spending can't exceed the balance.
2. Create a project, then **API keys → Create new secret key** in that project. Put it in `OPENAI_API_KEY`.
3. The default model is `gpt-5.4-mini`. Set `OPENAI_MODEL` to use another.
4. Each **Search real listings** click runs GPT with web search (about 25–50k tokens plus several web searches). Results are cached in the browser for a day, so switching back to a school costs nothing.
</details>

<details>
<summary><b>Step 4: Google Maps</b> — map, address search, commute times (free monthly usage)</summary>

1. In [Google Cloud Console](https://console.cloud.google.com), create a project and link a billing account.
2. **APIs & Services → Library**: enable **Maps JavaScript API**, **Geocoding API** and **Routes API** (not "Route Optimization API"). Optional: **Street View Static API** for building photos on cards whose site hides its photos.
3. **Credentials → Create credentials → API key**, twice:
   - **Browser key** → `VITE_GOOGLE_MAPS_KEY`. Application restriction **Websites**: `http://localhost:5173/*` and `https://<your-app>.vercel.app/*`. API restriction: **Maps JavaScript API** only.
   - **Server key** → `GOOGLE_MAPS_SERVER_KEY`. Application restriction **None** (Vercel has no fixed IP). API restriction: **Geocoding API** and **Routes API** only (add **Street View Static API** if you enabled it).
4. Protect against surprise bills:
   - **Billing → Budgets & alerts**: a $5 monthly budget alert.
   - **Google Maps Platform → Quotas**: Geocoding API "v3 requests per day" = 500; Routes API "ComputeRouteMatrix per-element quota per day" = 1,000.
</details>

<details>
<summary><b>Step 5: Deploy to Vercel</b> — public website (free)</summary>

```bash
npx vercel login
npx vercel link
npx vercel deploy --prod
```

1. Add the same variables under **Vercel → Project → Settings → Environment Variables** (or with `npx vercel env add`). Files in `api/` become serverless functions automatically.
2. Add the Vercel URL to Supabase's URL Configuration and to the Google browser key's website list (Steps 2 and 4).
3. Run `npx vercel deploy --prod` again after each change.

When Supabase is configured, the `/api` endpoints accept only signed-in users, so the OpenAI and Google keys can't be used by anyone else.
</details>

---

## How it's built

```mermaid
flowchart TD
  B["Browser: React + TypeScript (Vite)"] -->|"fetch /api/..."| F["Serverless functions in api/<br/>(Vercel; Vite runs them locally)"]
  F -->|"find-listings: search the web"| O["OpenAI GPT + web search"]
  F -->|"parse-listing: read a pasted post"| O
  F -->|"geocode, commute"| G["Google Geocoding + Routes API"]
  B -->|"tracker, notes, priorities"| S["Supabase: Postgres + email sign-in"]
  B -.->|"signed out"| L["Browser localStorage"]
```

1. The student picks a school. The browser sends its location to `find-listings`.
2. GPT with web search returns listings in a fixed schema. Links that weren't in the real search results, or no longer open, are dropped, so the AI can't invent listings.
3. Each address is located with Google, which gives a map pin and a weekday-morning transit time.
4. Saved apartments, notes and priorities stay in the browser, or in Supabase after sign-in.

<details>
<summary>Code structure</summary>

- `src/lib/`: cost math, scoring for the recommendation, API and Supabase clients
- `src/components/`: Search (filters, cards, map), Tracker (stages, recommendation, side-by-side compare), Paste dialog, Sign-in dialog
- `src/hooks/useTracker.ts`: tracker and priorities, stored locally or in Supabase. Anything saved before sign-in moves into the account on first sign-in
- `src/hooks/useTheme.ts`: light/dark mode, remembered in the browser
- `api/parse-listing.ts`: sends pasted text, screenshots or a link to OpenAI GPT (structured output). Returns rent, fees, deposits, move-in date, scam warning signs and questions to ask. The student checks and edits every field before saving
- `api/find-listings.ts`: GPT with web search finds rentals advertised now near the school. Dead links are dropped, and each address is located with Google so it gets a map pin and a commute time. The card photo is the listing's own (its preview image) when the site allows it
- `api/_demo/northeastern.ts`: the saved real search used in demo mode (no OpenAI key)
- `src/hooks/useRealListings.ts`: runs the search when the student asks and keeps the results in the browser for a day
- `api/geocode.ts`, `api/commute.ts`: Google Geocoding and Routes API (transit times for a weekday morning)
- `api/_lib/places.ts`, `api/street-photo.ts`: the Street View photo used when a listing's site hides its own photos (only if that API is enabled)

All listings are real: found on the web by the search, or pasted by the student. Prices and availability can change, so each card links to the original listing.
</details>

## Known problems

- **The AI search is slow and can vary.** A search takes 30 to 60 seconds, and the results depend on what web search finds that day.
- **The AI can misread a post.** Every field can be edited before saving, and estimated fields are marked with a yellow edge.
- **Listings go stale.** Prices and availability change, so each card links to the original listing to check.
- **Scam warnings are not a guarantee.** They flag common warning signs; we can't prove a listing is real.
- **Commute times are estimates** for a weekday morning. Without a Google key they are estimated from distance.
- **Some cards have no photo** when the listing's site blocks its photos and Street View isn't enabled.
- **Demo mode only has Northeastern.** Without an OpenAI key, searching any other school shows an error that explains this.
- **Supabase's free plan pauses** after 7 days without use, which turns sign-in off on the live demo until it is restored.

## Design files

- [Progress presentation (PDF)](docs/progress-presentation.pdf): interview findings, the solution concept, the core user flow, the design decisions and the first prototype.
- [Screenshots](docs/screenshots/) of every main screen, also shown in [Features](#features) above.

## Evaluation

### User interviews

We held six semi-structured interviews, about 20 minutes each, over Zoom audio, two per teammate. Each participant had one focus, and we asked about real past events, not opinions.

| Code | Focus | Interviewer |
|---|---|---|
| P01 | First-time renter | Bo Hu |
| P02 | International student, searched remotely | Bo Hu |
| P03 | Searching with roommates | Fanchao Yu |
| P04 | Limited budget | Fanchao Yu |
| P05 | Compared many apartments | Na Yin |
| P06 | Trust and verification | Na Yin |

**What we learned, and what we built because of it:**

| Finding | Participants | Design decision |
|---|---|---|
| The upfront cost is hidden: affordable rent turned into a large payment at move-in | P01, P03, P04, P05 | Lead with the all-in cost per person, and show the cash needed to move in |
| Comparing is manual: browser tabs, screenshots, phone notes, spreadsheets | P01–P05 | Tracker and side-by-side table |
| Close on a map isn't close: distance hides how long the trip really takes | P02–P05 | Commute time by transit, walk or bike, not distance |
| A verification badge isn't enough: students want to see where information comes from | P06 | Links to the original listing and Google Maps instead of badges |
| Roommates have different priorities and repeat the same conversation | P03 | A recommendation from the student's own priorities, with reasons |

### Heuristic evaluation

Na Yin walked through the live prototype as a student would (pick a school, filter, read the cards, open every link, save, compare) on Dec 3–7, 2026, on a laptop and at phone width, using Nielsen's 10 heuristics. Each problem was rated on Nielsen's severity scale (0 not a problem to 4 catastrophe). All 9 are fixed and live.

| # | Issue | Heuristic | Severity | What we changed |
|---|---|---|---:|---|
| 1 | Listings were generated samples, not real apartments | H2 Match with the real world | 4 | Real listings from AI web search |
| 2 | "Original listing" opened a Google search with no results | H5 Error prevention | 4 | Every card links to its own original post |
| 3 | Some links were expired Craigslist posts (404) | H9 Error recovery | 3 | The server opens each link first and drops dead posts |
| 4 | The budget filter hid listings silently, so results looked all-Craigslist | H1 Visibility of system status | 3 | The status line says how many listings the filters hide; results mix at least 3 sites |
| 5 | With no API key the page said "OPENAI_API_KEY is missing" | H9 Error recovery | 3 | Demo mode: a saved real search, labelled as demo |
| 6 | Map links sent raw coordinates | H2 Match with the real world | 2 | Map links use the street address |
| 7 | Past move-in dates showed as dates | H2 Match with the real world | 1 | Past dates show "Available now" |
| 8 | Removing a saved apartment had no undo | H3 User control and freedom | 2 | Remove shows an Undo bar for 8 seconds |
| 9 | On phones the search button sat below the map | H6 Recognition over recall | 2 | The search panel moved above the map |

### Usability testing

As part of Phase 4, we conducted one round of in-person usability testing on the live StudentNest AI website with five international graduate students who were not members of our team. All were first-time users and used laptops. Three had no prior off-campus rental experience, and two had prior experience.

#### Tasks and results

| Task | Weighted success rate | Median completion time | Average SEQ (out of 7) |
|---|---:|---:|---:|
| Find and Cost: find housing near Northeastern within an all-in monthly budget of $1,800 and identify the move-in cost | 90% | 20s | 6.8 |
| Check It's Real: open the original listing and check the commute to campus | 100% | 20s | 7.0 |
| Compare and Decide: save three options and choose the best one based on commute | 90% | 30s | 6.4 |

- **Overall weighted task success rate:** 93.33% (13 full successes and 2 partial successes across 15 task attempts; partial success counts as 0.5).
- **Average Single Ease Question (SEQ):** 6.73/7.
- **Average System Usability Scale (SUS):** 91.5/100.

#### Key findings

| Issue | Participant feedback or observed behavior | Severity (0–4) |
|---|---|---:|
| Lack of property images | P3 suggested that photos would help distinguish housing options. | 2 |
| Excessive text and clutter | P3 indicated that listings contained too much information. | 2 |
| Slow search results | P1 waited 30 seconds for results and suggested faster loading. | 2 |
| Difficulty comparing options | P4 made one error and partially completed Task 3. | 2 |

Participant feedback is paraphrased. A severity rating of 2 indicates a minor usability problem on Nielsen's severity scale.

#### Improvements made

- **Added property images:** housing cards now display photos where available, helping users distinguish listings visually.
- **Reduced visual clutter:** shortened listing links and moved the detailed rent breakdown into **Cost details**, keeping essential cost and commute information easy to find.

![Updated search page with property images and simplified listing cards](docs/screenshots/01-search.jpg)

Search loading speed and comparison difficulties remain areas for future improvement. Further usability testing is needed to measure the effect of the changes.

## Reproducibility test

On Dec 15, 2026, Jiaxin Jia, a classmate from another team, set up and ran the project on a different computer using only this README. It ran without problems, so no fixes were needed.

## Credits

**Services used by the app**
- [OpenAI API](https://platform.openai.com) (GPT with web search): finds listings and reads pasted posts.
- [Google Maps Platform](https://developers.google.com/maps) (Maps JavaScript, Geocoding, Routes, Street View Static): map, addresses, commute times and building photos.
- [Supabase](https://supabase.com): sign-in and database. [Vercel](https://vercel.com): hosting.

**Open-source libraries** (installed from `package.json`)
- [React](https://react.dev) 19.3 (MIT), [Vite](https://vite.dev) 8.4 and `@vitejs/plugin-react` (MIT), [TypeScript](https://www.typescriptlang.org) 7.0 (Apache-2.0)
- [`openai`](https://github.com/openai/openai-node) 7.65 (Apache-2.0), [`zod`](https://zod.dev) 4.6 (MIT)
- [`@supabase/supabase-js`](https://github.com/supabase/supabase-js) 2.119 (MIT), [`@vis.gl/react-google-maps`](https://github.com/visgl/react-google-maps) 1.10 (MIT)
- [Public Sans](https://fonts.google.com/specimen/Public+Sans) font (SIL Open Font License), from Google Fonts

**Data**
- Listings come from the sites they were posted on (Zillow, Apartments.com, Craigslist and others), found by the AI search or pasted by the student. Each card links to its source, and listing photos belong to those sites.
- Interview participants are anonymized as P01–P06.

**AI tools used to build the project**
- We did all the work ourselves: research, design, code and documentation. We used [Claude Code](https://claude.com/claude-code) (Anthropic) as an assistant for commit messages, bug fixes and README edits.
