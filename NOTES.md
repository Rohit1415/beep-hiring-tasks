# Notes

- **Broken:** `normalize_city` did case-sensitive alias lookups; `min_years` took `nums[-1]` (max instead of min); `dedupe` used a case-sensitive `(company, title, city)` key.
- **Changed:** Lowercased city alias lookup in `normalize_city`, used `min(...)` in `min_years`, and normalized `(company, title, normalized_city)` to lowercase in `dedupe` (ignoring URL tracking params).
- **Added:** `search(jobs, city, role_contains, fresher_only)` in `jobfeed/feed.py`, stdlib `GET /jobs` server in `jobfeed/server.py`, Next.js App Router UI in `frontend/`, `docs/backend.md`, and `frontend/README.md`.
- **Discarded:** Avoided third-party Python web frameworks (used stdlib `http.server`) and avoided auth, databases, or mock data.
- **Limitations:** `dedupe` assumes `(company, title, normalized_city)` uniquely identifies a post; `frontend/` is build-tested locally and not yet deployed to a public URL.
