'use client';
import { jobsData } from '@/lib/data';
import { JobCard } from '@/components/jobs/JobCard';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
          Discover Your Next Opportunity
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore exclusive, unadvertised jobs from Pakistan's leading companies. Your dream career is just a click away.
        </p>
      </header>
      <main>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobsData.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </main>
    </div>
  );
}
