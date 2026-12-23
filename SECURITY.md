# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| `main`  | ✅ Active  |

## Security Architecture

StudyHub AI follows defense-in-depth across the stack:

- **Authentication:** Supabase Auth (JWT). All protected Express API endpoints verify the caller's Bearer JWT via `requireAuth` (`supabase.auth.getUser(token)`).
- **Database Isolation:** Per-request RLS-scoped Supabase clients (`createUserSupabaseClient(token)`) enforce PostgreSQL Row Level Security natively as `auth.uid()`. No `SUPABASE_SERVICE_ROLE_KEY` is required or exposed in the browser.
- **Private Academic Files:** Stored in a **private** Supabase Storage bucket (`academic-files`). Access is granted only via owner/friend/share RLS policies and short-lived signed URLs (120 seconds).
- **Profile Pictures:** Stored in the `avatars` bucket with server-side magic-byte validation (`JPG`, `PNG`, `WebP`, max 5 MB) and owner-folder Storage RLS policies (`<uid>/...`).
- **AI Secret Isolation:** `GEMINI_API_KEY` lives strictly on the backend server. All AI routes are authenticated and rate-limited.
- **Anti-Cheat Gamification:** XP, levels, streaks, and badges are granted strictly by `SECURITY DEFINER` database triggers/RPCs — clients cannot directly mutate XP.

## Reporting a Vulnerability

If you discover a security vulnerability, please **do not open a public issue**. Instead, report it privately via GitHub **Security → Advisories → Report a vulnerability** with:

1. A clear description of the issue and potential impact.
2. Steps to reproduce (using test accounts only).
3. Any suggested remediation.

We will acknowledge reports and prioritize fixes promptly.

## Secret Rotation

If any credential (`GEMINI_API_KEY`, `SUPABASE_ANON_KEY`, or database password) is ever accidentally exposed:
1. Immediately rotate/revoke the key in **Google AI Studio** / **Supabase Dashboard**.
2. Update your local `.env` files and deployment secrets (Render / Vercel).
3. Run a secret scan across Git history before making any further public pushes.
