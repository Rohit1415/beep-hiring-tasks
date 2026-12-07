export interface RawJob {
  id?: string;
  title?: string;
  company?: string;
  city?: string;
  experience?: string;
  posted_on?: string;
  url?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  city: string;
  experience: string;
  postedOn: string | null;
  url: string | null;
}

export interface JobFiltersState {
  city: string;
  query: string;
}
