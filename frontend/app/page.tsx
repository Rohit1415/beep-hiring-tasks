import { JobFeedClient } from "@/features/jobs/components/job-feed-client";
import { getAvailableCities } from "@/features/jobs/lib/jobs";
import { getFresherJobs } from "@/features/jobs/lib/load-jobs";

export default function HomePage() {
  const fresherJobs = getFresherJobs();
  const cities = getAvailableCities(fresherJobs);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
        >
          <div className="flex items-center gap-2.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              fill="none"
              className="h-8 w-8 shrink-0"
            >
              <rect width="32" height="32" rx="8" fill="#0F172A" />
              <path
                d="M10 10V22H22"
                stroke="#FFFFFF"
                strokeWidth="2.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15 17L22 10M22 10H17M22 10V15"
                stroke="#10B981"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Launchpad
            </span>
          </div>

          <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
            {fresherJobs.length} fresher roles
          </span>
        </nav>

        <div className="mx-auto max-w-5xl border-t border-slate-100 px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Entry-level jobs &amp; internships for freshers
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Cleaned, deduplicated 0–1 year openings across {cities.length}{" "}
            locations.
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <JobFeedClient initialJobs={fresherJobs} cities={cities} />
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto max-w-5xl px-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          Launchpad &middot; Curated fresher job feed.
        </div>
      </footer>
    </div>
  );
}
