"use client";

import type { JobFiltersState } from "../types/job";

interface JobFiltersProps {
  filters: JobFiltersState;
  cities: string[];
  onQueryChange: (query: string) => void;
  onCityChange: (city: string) => void;
  onClear: () => void;
}

export function JobFilters({
  filters,
  cities,
  onQueryChange,
  onCityChange,
  onClear,
}: JobFiltersProps) {
  const hasActiveFilters = filters.query.trim() !== "" || filters.city !== "";

  return (
    <section
      aria-label="Filter jobs"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="job-search" className="sr-only">
            Search job titles, roles, or companies
          </label>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
              clipRule="evenodd"
            />
          </svg>
          <input
            id="job-search"
            type="search"
            value={filters.query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by role, title, or company..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 sm:w-56">
          <label htmlFor="city-filter" className="sr-only">
            Filter by city
          </label>
          <select
            id="city-filter"
            value={filters.city}
            onChange={(e) => onCityChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClear}
            className="shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Clear filters
          </button>
        )}
      </div>
    </section>
  );
}
