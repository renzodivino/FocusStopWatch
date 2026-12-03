<div align="center">

<img src="public/focus.svg" alt="Focus logo" width="64" height="64" />

# Focus

**A Pomodoro timer for students — 25 minutes at a time, all semester long.**

Study, code, train or play chess: Focus turns every block of attention into a number you can see.

<img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" />
<img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white" />
<img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" />
<img alt="Supabase" src="https://img.shields.io/badge/Supabase-Auth_%2B_Postgres-3FCF8E?logo=supabase&logoColor=white" />
<img alt="Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white" />

</div>

<br />

![Focus landing page](docs/screenshots/landing.png)

## Overview

Focus is a Pomodoro app designed around the way students actually work: one task per round, a queue for the day and a record of every session across the semester.

It is a single React app with two parts:

- **Website** — a multi-page landing (Home, Method, Pricing, Get started and Login) with smooth scrolling and motion.
- **App** (`/#app`) — the timer itself, with a task queue, stats, gamification and settings.

Accounts, activity history and scoring run on **Supabase** (Auth, Postgres with Row Level Security and Edge Functions).

## Screenshots

| Timer and today's queue | Onboarding |
| :---: | :---: |
| ![Focus timer with today's queue](docs/screenshots/app-timer.png) | ![Onboarding: choose your main focus area](docs/screenshots/onboarding.png) |

## Features

**Timer**
- Focus, short break and long break phases with a round counter — the classic preset is 25 / 10 / 15 minutes, with a long break after 4 rounds.
- Dial with start, reset and skip controls; the countdown also shows in the browser tab title.
- Quiet mode: the whole app dims while a focus round is running.
- Auto-start for the next session, a melodic completion chime (Web Audio API) and browser notifications.

**Today's queue**
- Tasks with a subject, a focus area and an estimate in pomodoros.
- The active task is tied to the running round, and its progress fills up as rounds are completed.

**Stats and gamification**
- Level and XP progress, total points, achievements and a recent activity feed.
- A 12-week consistency grid and the current week at a glance.
- Points are credited by a Postgres trigger — study and coding time, running and cycling distance, chess games — with daily streaks and 7- and 30-day streak achievements.

**Settings and integrations**
- Focus and break durations, rounds before the long break, daily goal, sound, dimming and auto-start, all saved automatically.
- **Strava** (OAuth + webhook) and **Chess.com** (scheduled sync) bring real activities into the score.

**Onboarding**
- On first launch, pick your main focus area: academic study, development, training and sports, or chess.

## Tech stack

| Layer | Tools |
| --- | --- |
| Front-end | React 19, TypeScript, Vite 8 |
| Styling | Tailwind CSS v4, design tokens in `design/design-system/`, Manrope, Hanken Grotesk and JetBrains Mono |
| Motion | GSAP, Lenis (smooth scroll) |
| Icons | Lucide |
| Back-end | Supabase: Auth, Postgres + Row Level Security, Edge Functions (Deno) |
| Hosting | Vercel |

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+
- A [Supabase](https://supabase.com) project

### Installation

```bash
git clone https://github.com/renzodivino/FocusStopWatch.git
cd FocusStopWatch
npm install
```

Create a `.env` file from the example and fill in your Supabase keys:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your project's anon (public) key |

> [!NOTE]
> Both variables are required: the Supabase client is created as soon as the app starts.

Then start the dev server:

```bash
npm run dev
```

Open <http://localhost:5173> — the website is at `/` and the app at `/#app`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite dev server on port 5173 |
| `npm run build` | Type-checks with `tsc` and builds to `dist/` |
| `npm run preview` | Serves the production build locally |

## Supabase setup

1. Link your project and apply the schema in `supabase/migrations/` — tables `activities`, `user_score`, `achievements` and `integrations`, RLS policies and the scoring trigger:

   ```bash
   supabase link --project-ref <your-project-ref>
   supabase db push
   ```

2. Set the secrets used by the Edge Functions:

   ```bash
   supabase secrets set STRAVA_CLIENT_ID=... STRAVA_CLIENT_SECRET=... STRAVA_VERIFY_TOKEN=...
   supabase secrets set APP_REDIRECT_URL="https://<your-domain>/#app/configuracoes"
   supabase secrets set CHESSCOM_USER_AGENT="focus-app/1.0 (you@example.com)"
   ```

3. Deploy the functions:

   ```bash
   supabase functions deploy strava-oauth-callback
   supabase functions deploy strava-webhook
   supabase functions deploy chesscom-sync
   ```

4. Register an app at [strava.com/settings/api](https://www.strava.com/settings/api), create the webhook subscription and schedule `chesscom-sync` (every 6 hours works well).

The full step-by-step guide, in Portuguese, is in [`files/SETUP.md`](files/SETUP.md).

## Routes

Navigation is hash-based, so every page has its own URL.

| Route | Page |
| --- | --- |
| `/` | Home |
| `/#metodo` | Method |
| `/#planos` | Pricing |
| `/#comecar` | Get started (sign up) |
| `/#entrar` | Login |
| `/#app` | The app (timer) |
| `/#app/configuracoes` | App settings — also the Strava redirect URL |

## Project structure

```text
FocusStopWatch/
├── public/                 # Logo and photos (credits in public/photos/CREDITS.md)
├── src/
│   ├── site/               # Website: home sections, Method, Pricing, sign up and login
│   ├── app/                # App views: Timer, Tasks, Stats and Settings
│   ├── components/         # Shared UI: timer dial, task rows, streak grid, onboarding…
│   ├── hooks/              # usePomodoro — the timer engine
│   └── lib/                # Supabase client, auth, local storage, audio and time helpers
├── supabase/
│   ├── migrations/         # Gamification schema, RLS policies and scoring trigger
│   └── functions/          # Edge Functions: Strava OAuth + webhook, Chess.com sync
├── design/design-system/   # Design tokens: color, type, spacing, radius, motion…
├── server/                 # Legacy Express + SQLite + JWT auth API (not used by the app)
└── vercel.json             # Vercel build settings and SPA rewrite
```

## Deployment

The project is ready for [Vercel](https://vercel.com): `vercel.json` runs `npm run build`, serves `dist/` and rewrites every path to the single-page app. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to the project's environment variables before deploying.

## Credits

Photos from [Unsplash](https://unsplash.com) — see [`public/photos/CREDITS.md`](public/photos/CREDITS.md).

---

<div align="center">

Made by [Renzo](https://github.com/renzodivino)

</div>
