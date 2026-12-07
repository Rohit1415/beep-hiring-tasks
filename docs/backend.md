# Backend Documentation

## Purpose

The Python backend cleans, deduplicates, normalizes, and filters fictional job postings from `data/jobs.json` into a fresher-eligible job feed, and exposes a lightweight HTTP search endpoint.

## Python Environment Setup

- **Python version:** Python 3.9+
- **Dependencies:** Standard library only for runtime (`json`, `re`, `http.server`, `urllib.parse`). `pytest` is required to run the test suite.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install pytest
```

## Project Structure

```text
job-feed-starter/
├── data/
│   └── jobs.json          # Source dataset (325 fictional job postings)
├── jobfeed/
│   ├── __init__.py
│   ├── feed.py            # Core cleaning, deduplication, filtering, and search logic
│   └── server.py          # Standard-library HTTP server exposing GET /jobs
└── tests/
    └── test_feed.py       # Unit tests for normalization, experience parsing, and dedupe
```

## Main Modules and Functions

### `jobfeed/feed.py`

- `load(path="data/jobs.json")` — Reads and parses the JSON job dataset.
- `normalize_city(city)` — Trims whitespace and maps known aliases (`bangalore` -> `Bengaluru`, `gurgaon` -> `Gurugram`, `delhi` -> `New Delhi`, `navi mumbai` -> `Mumbai`) case-insensitively; otherwise title-cases the city name.
- `min_years(experience)` — Returns the smallest integer year requirement in an experience string (e.g., `"0-2 yrs"` -> `0`, `"1-3 years"` -> `1`), returning `0` when `"fresher"` or `"intern"` appears, or `None` if no number is found.
- `is_fresher(job)` — Returns `True` if `min_years(job["experience"])` is `0` or `1`.
- `dedupe(jobs)` — Removes duplicate postings using a case-insensitive key of `(company, title, normalized_city)`, which naturally ignores URL tracking parameters (such as `?utm_source=feed`).
- `fresher_feed(jobs)` — Deduplicates `jobs`, filters for fresher-eligible postings, and normalizes city names.
- `search(jobs, city=None, role_contains=None, fresher_only=True)` — Filters jobs by normalized city, case-insensitive title substring (`role_contains`), and `fresher_only` flag, returning results sorted newest-first by `posted_on`.

### `jobfeed/server.py`

Runs a `ThreadingHTTPServer` on `http://127.0.0.1:8000` (configurable via `PORT` env var) with:

- `GET /jobs?city=<city>&q=<query>&fresher_only=<true|false>` — Returns `{ "count": <int>, "jobs": [...] }` sorted newest first.
- `GET /health` — Returns `{ "status": "ok" }`.

Start the server:

```bash
python3 -m jobfeed.server
```

## Dataset Structure (`data/jobs.json`)

Each entry is a JSON object with:

- `id` (string): Unique identifier (e.g., `"J001"`)
- `title` (string): Job title
- `company` (string): Company name
- `city` (string): Raw city/location string
- `experience` (string): Experience requirement (e.g., `"Fresher"`, `"0-2 yrs"`, `"3-5 years"`)
- `posted_on` (string): ISO date (`YYYY-MM-DD`)
- `url` (string): Application URL (some duplicate entries include `?utm_source=...` tracking parameters)

## Running Tests

```bash
python3 -m pytest -q
```

## Known Limitations

- `dedupe` keys on `(company, title, normalized_city)` and keeps the first occurrence; if two distinct openings at the same company, title, and city exist, the second is treated as a duplicate.
- `server.py` reads `data/jobs.json` per request without in-memory caching, which is fine for 325 records but would need caching or a database for larger datasets.
