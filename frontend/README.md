# Fresher Job Feed — Frontend

A mobile-first Next.js application that displays cleaned, deduplicated, fresher-eligible job postings from the repository's `data/jobs.json` dataset.

## Tech Stack

- **Framework:** Next.js 16.5 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4
- **Package Manager:** pnpm

## Prerequisites

- Node.js 20+
- pnpm (`npm install -g pnpm` or `corepack enable`)

## Getting Started

```bash
cd frontend
pnpm install
pnpm dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
cd frontend
pnpm build
pnpm start
```

## Architecture & Folder Structure

```text
frontend/
├── app/
│   ├── globals.css          # Tailwind v4 setup and light-theme tokens
│   ├── layout.tsx           # Root layout, Geist fonts, and SEO metadata
│   └── page.tsx             # Server Component loading & passing fresher jobs
└── features/
    └── jobs/
        ├── components/
        │   ├── job-card.tsx        # Reusable job posting card
        │   ├── job-feed-client.tsx # Client Component for live filtering & empty state
        │   └── job-filters.tsx     # Search input, city select, and clear action
        ├── lib/
        │   ├── jobs.ts             # Pure normalization, filtering, and date formatting
        │   └── load-jobs.ts        # Server-only reader for ../data/jobs.json
        └── types/
            └── job.ts             # TypeScript interfaces
```

- **Server-first rendering:** `app/page.tsx` reads `../data/jobs.json` on the server via `load-jobs.ts`, deduplicates and filters fresher roles (`<= 1` year experience), normalizes city aliases, and sorts newest first. All 164 fresher job cards are rendered in the initial HTML for SEO.
- **Minimal client JS:** Only `job-feed-client.tsx` and `job-filters.tsx` are Client Components, providing instant search (title/company) and city filtering without shipping the raw 325-record dataset to the browser.

## Deployment (Vercel)

1. Import the repository in Vercel.
2. Set the **Root Directory** to `frontend` and enable **Include files outside the root directory** in Vercel project settings (so `../data/jobs.json` is accessible at build time).
3. Build command: `pnpm build` (auto-detected).
4. Deploy.
