# KaajKoi

KaajKoi is voice-first crew coordination for construction in Bangladesh. Contractors request a crew of masons, helpers and other trades, see exactly which workers have personally agreed, and get a replacement when someone drops out on the morning of work. Workers use any phone, even a button phone: a missed call, Bangla voice prompts and the keypad. Every agreed wage, and each side's answer about whether it was paid, is kept as a two-sided record. Built by team **Hands of Change** for **Aethermind 2026**, Industry and Enterprise Automation track.

## Status

Round 1 static frontend mockup. All data is fictional sample data. No backend, database, phone calls, speech recognition or AI runs in this version. Backend and AI work begins in the permitted build window (from December 11, 2026, 12:00 PM).

The **Operating plan** screen introduces the full job journey. Each relevant demo screen also presents its corresponding planned workflows: booking and scheduling, crew allocation, attendance and safety, wages, crew leader coordination, and worker voice access. These panels explain the product design; they are not active actions in the static demo. Terms involving compensation, eligibility, safety, privacy, and pricing require worker, contractor, legal, usability, and pilot validation.

Demo state lives only in browser memory. Refreshing the page resets the demo, and so does the **Reset** button in the top bar.

## Run locally

Requires Node.js 20.19+ (tested with Node 26).

```bash
npm install
npm run dev      # start the dev server (Vite)
npm run lint     # oxlint
```

## Build and deploy

```bash
npm run build    # type-check (tsc -b) and build into dist/
npm run preview  # serve the production build locally
```

- Output folder: `dist/`
- Routing is hash-based (`#/crew`, `#/phone/B` …), so refreshing any screen works on any static host without rewrite rules.
- `vite.config.ts` uses `base: './'`, so the same build also works from a GitHub Pages sub-path.
- `vercel.json` is included (framework `vite`, build `npm run build`, output `dist`). The team deploys manually.

## Demo path

About 2 minutes, starting from the home page and continuing in the demo workspace:

1. **Home**: read the product story and four-step workflow. Click **Explore the live demo**. The **Operating plan** link shows the complete job journey and leads into the task-specific plans.
2. **Request a crew**: the Pallabi scenario is pre-filled (3 masons × ৳900, 4 helpers × ৳650, 5 days, 8 AM–5 PM). Click **Build crew**.
3. **Crew result**: each worker's status and a plain-language reason for each pick, including the fair-share rule. Rahim is *Waiting for response*.
4. Click **Worker phone** → **Call B**. Press the green key, then **1**. Rahim's agreement is recorded.
5. Click **Next: morning check** (**Call C**). Answer, then press **2**. Babul cannot come and a place opens.
6. Click **Find replacement**. A standby helper accepts, and the roster shows *Replacement found*.
7. **Phone → Call E**: answer and press **1**, **2** or **3**. Then open the **Wage record**: one row is *Both confirmed*, and Nasir's row is *Disputed / needs review* with a voice complaint, a contractor response and a review status.
8. **Crew dashboard**: tick Selim, Rubel and Habib on the Kazipara request and click **Propose crew members**. Each shows *Offer sent — waiting for worker*, then their own answer (Selim agrees, Habib declines, Rubel is still deciding).
9. Click **Reset** to record again.

Optional: **Phone → Call A** (voice registration with read-back and keypad fallback) and **Call D** (urgent standby offer, playable while a place is open).

## Screens

- **Overview**: public home page with construction imagery, product description, four-step workflow, role-specific entry points, and links into the demo.
- **Operating plan**: the job journey, decision order, and direct links to task-specific workflow plans.
- **Request a crew**: site, dates, hours, trade rows (add/remove) and a live headcount and cost estimate.
- **Crew result**: job summary, a roster grouped by trade with crew/external tags, status and reason, a simulated drop-out leading to a replacement, and an activity timeline.
- **Wage record**: a Day 1 attendance and wage ledger, editable attendance/payment, combined state, and a dispute panel.
- **Crew leader dashboard**: Jamal's private roster, tomorrow's availability, an open request with **Propose crew members** (each member then answers for themselves), each member's own answer on the current job, and crew-level work and pay status.
- **Worker phone simulator**: a clickable button phone playing all five Bangla calls: A (registration with transcript, extracted fields, read-back and keypad fallback), B (offer), C (morning check), D (urgent standby offer) and E (wage confirmation).

## Tools, libraries and AI assistance

| Tool / asset | Use | Source | Licence |
|---|---|---|---|
| React 19 | UI | https://react.dev | MIT |
| Vite 8 + @vitejs/plugin-react | Dev server and build | https://vite.dev | MIT |
| TypeScript | Types | https://www.typescriptlang.org | Apache-2.0 |
| Tailwind CSS 4 + @tailwindcss/vite | Styling | https://tailwindcss.com | MIT |
| oxlint | Linting | https://oxc.rs | MIT |
| Inter (Google Fonts) | Latin UI font | https://fonts.google.com/specimen/Inter | SIL OFL 1.1 |
| Noto Sans Bengali (Google Fonts) | Bangla text | https://fonts.google.com/noto/specimen/Noto+Sans+Bengali | SIL OFL 1.1 |

- The icons and logo are simple inline SVGs drawn for this project. The two illustrative home page photographs in `public/images/` were generated with OpenAI image generation and compressed to JPEG for the site; they do not depict actual KaajKoi users.
- **AI assistance:** Anthropic's Claude (via Claude Code) and OpenAI Codex helped write the frontend code.
- Worker call prompts follow the Bangla wording in the team's product brief.

## Planned architecture (not in this version)

- **FastAPI (Python)**: planned API, auth, job agreements, call scheduling and wage records.
- **PostgreSQL (Supabase)**: planned database. Areas are a fixed neighbourhood list, with no maps.
- **Google OR-Tools (CP-SAT)**: planned crew allocation with hard rules (skill, area, wage floor, one job per day), a fair-share goal and a reason for each pick.
- **Bangla speech-to-text (Google Cloud, bn-BD)**: planned for registration only, with keypad fallback and read-back.
- **Voice provider (Twilio trial for the demo, a local IVR provider later)**: planned calls, keypad input and SMS backup.

## Licence

MIT. See [LICENSE](LICENSE).
