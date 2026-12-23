# StudyHub AI — Student Productivity, Collaboration & AI Learning Platform

A full-stack educational SaaS platform combining **AI-powered tutoring & PDF RAG**, **Friends & Connections**, **RLS-protected secure academic file sharing**, **StudyVerse gamification**, **Virtual Study Rooms**, **Skill Roadmaps**, **Smart Exam Prep**, **Campus Resource Hub**, **Profile Picture Cropping**, and interactive **3D WebGL visuals**.

---

## Features

- **Authentication & Student Profiles:** Supabase Auth (Email/Password + Google OAuth), duplicate-account detection, privacy controls, and circular drag/zoom/reset **profile picture cropping** with server-side magic-byte validation.
- **Dashboard & 3D Experience:** Interactive React Three Fiber 3D hero scene (books, pencil, glowing light bulb, crystal, holographic AI core), mouse-tracking specular `TiltCard3D` cards, state-driven `AiOrb3D` (`idle`, `listening`, `thinking`, `responding`, `error`), reduced-motion & non-WebGL fallbacks.
- **Friends & Connections:** Student discovery search, friend requests (send, accept, reject, cancel), connection list, immediate access revocation on unfriend, real-time notification badges.
- **Secure Academic File Sharing:** Private Supabase Storage bucket (`academic-files`), visibility modes (`private`, `selected`, `friends`), short-lived signed URLs (120s), MIME normalization, upload progress bar, Shared With Me & Shared By Me tabs.
- **AI Tutor & PDF Document Assistant:** Server-side Google Gemini integration with page-aware PDF RAG extraction, citations, MCQs, summaries, flashcards, revision notes, per-user conversation history, and per-user rate limiting.
- **Study Productivity:** Courses, Notes (search, course/category filter, favourites, Markdown export, reminders), Study Planner (tasks, daily/weekly sessions, exams, readiness tracking), Study Gallery, Projects & GitHub integration.
- **StudyVerse Gamification:** Anti-cheat server-side XP triggers, levels, streaks, 3D achievement badges, weekly XP goals, and friends leaderboard.
- **Virtual Study Rooms, Skill Roadmaps, Smart Exam Prep & Campus Resource Hub:** Synced Pomodoro timer rooms, skill topic checklists, AI practice quizzes with weak-topic detection, and permission-safe resource bookmarking/ratings/reports.

---

## Tech Stack

- **Frontend:** React 19, Vite 8, React Router 7, Three.js / React Three Fiber / Drei, Framer Motion, Lucide Icons
- **Backend:** Node.js, Express 4, `@supabase/supabase-js`, `@google/generative-ai`, `multer`, `pdf-parse`
- **Database & Storage:** Supabase (PostgreSQL + Row Level Security + private `academic-files` & public `avatars` Storage buckets)
- **AI Engine:** Google Gemini (`gemini-3.5-flash-lite` primary, automatic fallback to `gemini-3.6-flash` / `gemini-3.7-flash`)

---

## Folder Structure

```text
├── .github/
│   ├── dependabot.yml          # Weekly dependency updates
│   └── workflows/
│       ├── ci.yml              # Backend syntax + frontend lint & build
│       └── codeql.yml          # CodeQL static security scan
├── backend/
│   ├── config/                 # Supabase & Gemini clients
│   ├── controllers/            # Auth-protected REST controllers
│   ├── middleware/             # JWT auth, rate limiter, upload/MIME validation
│   ├── models/migrations/      # Idempotent SQL migrations 001–004 + RUN_ALL_MIGRATIONS.sql
│   ├── routes/                 # Express routers
│   ├── .env.example            # Server env placeholders (NO real secrets)
│   └── server.js               # Express entry point & security headers
├── frontend/
│   ├── src/
│   │   ├── components/         # Pages, modals (ModalPortal), 3D components
│   │   ├── context/            # AuthContext & ResearchContext
│   │   ├── services/           # Authenticated API & Supabase client wrappers
│   │   └── App.jsx             # Router & layout
│   ├── .env.example            # Frontend public env placeholders
│   └── vercel.json             # SPA rewrite config
├── render.yaml                 # Render backend deployment blueprint
├── SECURITY.md                 # Security model & vulnerability reporting
└── LICENSE                     # MIT License
```

---

## Quick Start (Local Development)

### 1. Apply Database Migrations in Supabase (Required Once)
Open **Supabase Dashboard → SQL Editor → New query**, paste and run:
- `backend/models/migrations/RUN_ALL_MIGRATIONS.sql` *(idempotent script combining `001` + `002` + `003` + `004` + PostgREST schema reload)*

Confirm under **Storage**:
- `academic-files` → **Public = OFF** (private, 25 MB limit)
- `avatars` → **Public = ON** (profile pictures only, 5 MB limit)

### 2. Configure Environment Variables

Copy the example templates — **never commit real `.env` files**:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Fill in your own values in **`backend/.env`**:
- `PORT=5000`
- `CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173`
- `SUPABASE_URL=https://your-project-id.supabase.co`
- `SUPABASE_ANON_KEY=your-supabase-anon-key`
- `GEMINI_API_KEY=your-gemini-api-key`
- `GEMINI_MODEL=gemini-3.5-flash-lite`

Fill in your public Supabase values in **`frontend/.env`**:
- `VITE_SUPABASE_URL=https://your-project-id.supabase.co`
- `VITE_SUPABASE_ANON_KEY=your-supabase-anon-key`
- `VITE_API_BASE_URL=http://localhost:5000/api`

### 3. Run Both Servers
```bash
# Terminal 1 — Backend
cd backend
npm install
npm run dev

# Terminal 2 — Frontend
cd frontend
npm install
npm run dev
```

---

## Production Deployment

### Backend → Render
1. In **Render Dashboard → New → Blueprint**, connect this repository (`render.yaml` sets `rootDir: backend`).
2. Add your secret env vars (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `GEMINI_API_KEY`, `CORS_ORIGINS`).
3. Deploy and note your backend URL (e.g. `https://studyhub-ai-backend.onrender.com`).

### Frontend → Vercel
1. In **Vercel Dashboard → Add New Project**, import this repository.
2. Set **Root Directory** to `frontend` (`frontend/vercel.json` handles SPA routing).
3. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_API_BASE_URL` pointing to your Render backend `/api`.
4. Deploy.

### Supabase Auth Redirect URLs (Google OAuth)
In **Supabase Dashboard → Authentication → URL Configuration**:
- Set **Site URL** to your live Vercel URL.
- Add `https://your-app.vercel.app/dashboard` to **Redirect URLs**.

---

## Security

See [SECURITY.md](./SECURITY.md) for the security architecture (JWT auth, PostgreSQL RLS, private Storage signed URLs, server-side AI keys, anti-cheat XP triggers) and how to report vulnerabilities.

---

## License

Licensed under the [MIT License](./LICENSE).
