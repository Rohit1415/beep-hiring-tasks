# Beep Hiring Task — Checklist

## Completed
- [x] Fix `normalize_city`, `min_years`, and `dedupe` in `jobfeed/feed.py` without modifying `tests/test_feed.py` (`python3 -m pytest -q` -> 3 passed).
- [x] Preserve original public function names/signatures and `data/jobs.json` (325 fictional jobs).
- [x] Add `search(jobs, city=None, role_contains=None, fresher_only=True)` in `jobfeed/feed.py` and `GET /jobs` server in `jobfeed/server.py`.
- [x] Build mobile-first Next.js App Router frontend (**Launchpad**) in `frontend/` with city filter, search box, Apply Now links, empty state, and custom favicon (`frontend/app/icon.svg`).
- [x] Verify `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`, and local Chrome E2E tests.
- [x] Write `NOTES.md` (7 lines, max 10), `docs/backend.md`, `frontend/README.md`, and `README.md`.

## Remaining Before Submission
- [ ] Disable **Vercel Deployment Protection** (Project Settings -> Deployment Protection -> Disabled) on `https://frontend-rohit-bhatu.vercel.app/` so reviewers can access it without a Vercel login.
- [ ] Re-verify `https://frontend-rohit-bhatu.vercel.app/` loads publicly with all 164 fresher jobs.
- [ ] Push the repository to a **public GitHub repo**.
- [ ] Submit the GitHub link, live URL, prompts used, and details on the YouForm before **Thu 10 Dec 2026, 11:59 pm IST**.
