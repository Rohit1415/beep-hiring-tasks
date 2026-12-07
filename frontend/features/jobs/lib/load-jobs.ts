import fs from "node:fs";
import path from "node:path";
import type { Job, RawJob } from "../types/job";
import { isFresherEligible, normalizeCity } from "./jobs";

function readJobsDataset(): RawJob[] {
  const candidates = [
    path.resolve(process.cwd(), "../data/jobs.json"),
    path.resolve(process.cwd(), "data/jobs.json"),
  ];

  const datasetPath = candidates.find((candidate) => fs.existsSync(candidate));
  if (!datasetPath) {
    throw new Error("Unable to locate data/jobs.json dataset.");
  }

  const raw = fs.readFileSync(datasetPath, "utf-8");
  return JSON.parse(raw) as RawJob[];
}

export function getFresherJobs(): Job[] {
  const rawJobs = readJobsDataset();
  const seen = new Set<string>();
  const jobs: Job[] = [];

  for (const raw of rawJobs) {
    const title = (raw.title ?? "").trim();
    const company = (raw.company ?? "").trim();
    if (!title || !company) {
      continue;
    }

    const city = normalizeCity(raw.city);
    const dedupeKey = `${company.toLowerCase()}::${title.toLowerCase()}::${city.toLowerCase()}`;
    if (seen.has(dedupeKey)) {
      continue;
    }
    seen.add(dedupeKey);

    const experience = (raw.experience ?? "").trim();
    if (!isFresherEligible(experience)) {
      continue;
    }

    jobs.push({
      id: raw.id?.trim() || dedupeKey,
      title,
      company,
      city,
      experience: experience || "Fresher",
      postedOn: raw.posted_on?.trim() || null,
      url: raw.url?.trim() || null,
    });
  }

  return jobs.sort((a, b) => (b.postedOn ?? "").localeCompare(a.postedOn ?? ""));
}
