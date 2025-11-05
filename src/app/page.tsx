'use client';

import { useState, useMemo } from 'react';
import { jobsData } from '@/lib/data.tsx';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Briefcase, CalendarDays, Clock, MapPin, LoaderCircle } from 'lucide-react';
import { format } from 'date-fns';
import { JobFilterBar, type FilterState } from '@/components/jobs/job-filter-bar';

const JOBS_PER_PAGE = 30;

export default function Home() {
  const [visibleJobs, setVisibleJobs] = useState(JOBS_PER_PAGE);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    location: 'all',
    salary: [20000, 100000],
    experience: 'all',
    jobType: 'all',
  });

  const filteredJobs = useMemo(() => {
    let jobs = jobsData;

    if (filters.location !== 'all') {
      jobs = jobs.filter(job => job.location.toLowerCase().includes(filters.location.toLowerCase()) || (filters.location === 'Remote' && job.type === 'Contract'));
    }
    
    // Note: Salary filter is not implemented on mock data as there's no numerical salary
    
    if(filters.jobType !== 'all') {
      jobs = jobs.filter(job => job.type.toLowerCase().replace('-', '') === filters.jobType.toLowerCase().replace('-', ''))
    }

    // Note: Experience filter is not implemented on mock data

    return jobs;
  }, [filters]);


  const currentJobs = filteredJobs.slice(0, visibleJobs);

  const handleLoadMore = () => {
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      setVisibleJobs((prev) => Math.min(prev + 25, filteredJobs.length));
      setIsLoading(false);
    }, 1200);
  };


  return (
    <div className="container flex flex-col gap-6 animate-fade-in">
      <div>
        <h1>
          Discover Hidden Jobs
        </h1>
        <div className="flex items-center gap-4">
            <p className="text-muted-foreground">
                Back Door ULTRA engaged. Discovering hidden jobs live!
            </p>
            <Badge variant="secondary">TOTAL: {jobsData.length}+ Back Door jobs</Badge>
        </div>
      </div>
      
      <JobFilterBar filters={filters} onFiltersChange={setFilters} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {currentJobs.map((job, index) => (
          <Card key={job.id} className="flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl border border-transparent hover:border-accent animate-fade-in" style={{animationDelay: `${index * 50}ms`, animationFillMode: 'backwards'}}>
            <CardHeader className="flex flex-row items-start gap-4">
              {job.logoComponent}
              <div className="flex-1">
                <CardTitle className="text-xl">{job.title}</CardTitle>
                <CardDescription>{job.company}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow gap-4">
              <p className="text-sm text-muted-foreground flex-grow line-clamp-3">
                {job.description}
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{job.postedAt}</span>
                </div>
                {job.postings && (
                    <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4" />
                        <span>{job.postings} opening{job.postings > 1 ? 's' : ''}</span>
                    </div>
                )}
                {job.lastDate && (
                    <div className="flex items-center gap-2">
                        <CalendarDays className="h-4 w-4" />
                        <span>Apply by {format(new Date(job.lastDate), 'PPP')}</span>
                    </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{job.type}</Badge>
              </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full">
                    Apply in 1-Click
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {visibleJobs < filteredJobs.length && (
        <div className="flex justify-center mt-6">
          <Button onClick={handleLoadMore} disabled={isLoading} size="lg" variant="outline">
            {isLoading ? (
              <>
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                Unlocking more Back Door jobs...
              </>
            ) : (
              `LOAD ${Math.min(25, filteredJobs.length - visibleJobs)} MORE (∞)`
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
