"use client";

import { useMemo, useState } from "react";
import { filterJobs } from "../lib/jobs";
import type { Job, JobFiltersState } from "../types/job";
import { JobCard } from "./job-card";
import { JobFilters } from "./job-filters";

interface JobFeedClientProps {
  initialJobs: Job[];
  cities: string[];
}

const INITIAL_FILTERS: JobFiltersState = {
  city: "",
  query: "",
};

export function JobFeedClient({ initialJobs, cities }: JobFeedClientProps) {
  const [filters, setFilters] = useState<JobFiltersState>(INITIAL_FILTERS);

  const filteredJobs = useMemo(
    () => filterJobs(initialJobs, filters),
    [initialJobs, filters],
  );

  const isFiltered = filters.city !== "" || filters.query.trim() !== "";

  return (
    <div className="space-y-6">
      <JobFilters
        filters={filters}
        cities={cities}
        onQueryChange={(query) => setFilters((prev) => ({ ...prev, query }))}
        onCityChange={(city) => setFilters((prev) => ({ ...prev, city }))}
        onClear={() => setFilters(INITIAL_FILTERS)}
      />

      <div
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600"
      >
        <p>
          Showing{" "}
          <span className="font-semibold text-slate-900">
            {filteredJobs.length}
          </span>{" "}
          {isFiltered ? `of ${initialJobs.length} ` : ""}
          fresher {filteredJobs.length === 1 ? "job" : "jobs"}
          {filters.city ? ` in ${filters.city}` : ""}
        </p>
        <span className="text-xs text-slate-400">Sorted newest first</span>
      </div>

      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <h3 className="text-base font-semibold text-slate-900">
            No matching fresher jobs found
          </h3>
          <p className="mt-1.5 text-sm text-slate-500">
            Try adjusting your search query or selecting a different city.
          </p>
          {isFiltered && (
            <button
              type="button"
              onClick={() => setFilters(INITIAL_FILTERS)}
              className="mt-4 inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Clear filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
