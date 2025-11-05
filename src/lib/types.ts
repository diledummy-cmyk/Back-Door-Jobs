export type UserProfile = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  headline: string;
  skills: string;
  experience: string;
  summary: string;
};

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  logoComponent: React.ReactNode;
  postedAt: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  postings?: number;
  lastDate?: string;
  education?: string;
};

export type Application = {
  id: string;
  job: Job;
  appliedAt: string;
  status: 'Applied' | 'Under Review' | 'Interview' | 'Rejected' | 'Offer';
};

export type JobMatch = {
  job: Job;
  matchScore: number;
  reasons: string;
};
