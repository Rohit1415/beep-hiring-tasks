import type { Job, JobFiltersState } from "../types/job";

const CITY_ALIASES: Record<string, string> = {
  bangalore: "Bengaluru",
  gurgaon: "Gurugram",
  delhi: "New Delhi",
  "navi mumbai": "Mumbai",
};

function toTitleCase(value: string): string {
  return value
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function normalizeCity(city: string | undefined): string {
  const trimmed = (city ?? "").trim();
  if (!trimmed) {
    return "Unspecified";
  }
  const alias = CITY_ALIASES[trimmed.toLowerCase()];
  return alias ?? toTitleCase(trimmed);
}

export function minYears(experience: string | undefined): number | null {
  const normalized = (experience ?? "").toLowerCase();
  if (normalized.includes("fresher") || normalized.includes("intern")) {
    return 0;
  }
  const matches = normalized.match(/\d+/g);
  if (!matches || matches.length === 0) {
    return null;
  }
  return Math.min(...matches.map(Number));
}

export function isFresherEligible(experience: string | undefined): boolean {
  const years = minYears(experience);
  return years !== null && years <= 1;
}

export function getAvailableCities(jobs: Job[]): string[] {
  const cities = new Set(jobs.map((job) => job.city));
  return Array.from(cities).sort((a, b) => a.localeCompare(b));
}

export function filterJobs(jobs: Job[], filters: JobFiltersState): Job[] {
  const targetCity = filters.city.trim().toLowerCase();
  const query = filters.query.trim().toLowerCase();

  return jobs.filter((job) => {
    const matchesCity = !targetCity || job.city.toLowerCase() === targetCity;
    const matchesQuery =
      !query ||
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query);
    return matchesCity && matchesQuery;
  });
}

export function formatPostedDate(isoDate: string | null): string | null {
  if (!isoDate) {
    return null;
  }
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
