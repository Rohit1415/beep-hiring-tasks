# job-feed-starter

A full-stack fresher job feed built on `data/jobs.json` (325 fictional job postings), with a Python data-cleaning/search backend and a Next.js App Router frontend.

## Repository Structure

```text
job-feed-starter/
├── jobfeed/           # Python backend (cleaning, search, stdlib HTTP server)
├── tests/             # Backend unit tests
├── data/jobs.json     # Single-source-of-truth job dataset (325 posts)
├── frontend/          # Next.js (App Router, TypeScript, Tailwind CSS) app
├── docs/backend.md    # Backend setup, API, and module documentation
├── ISSUE.md           # Original task specification
└── NOTES.md           # Summary of fixes, additions, and limitations
```

## Quick Start

- **Backend:** See [docs/backend.md](docs/backend.md). Run tests with `python3 -m pytest -q` and the HTTP server with `python3 -m jobfeed.server`.
- **Frontend:** See [frontend/README.md](frontend/README.md). Run `cd frontend && pnpm install && pnpm dev`.
