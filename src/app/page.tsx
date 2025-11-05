'use client';

import { useState } from 'react';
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
import { Briefcase, CalendarDays, Clock, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';

const JOBS_PER_PAGE = 10;

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(jobsData.length / JOBS_PER_PAGE);

  const startIndex = (currentPage - 1) * JOBS_PER_PAGE;
  const endIndex = startIndex + JOBS_PER_PAGE;
  const currentJobs = jobsData.slice(startIndex, endIndex);

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };


  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Discover Hidden Jobs
        </h1>
        <p className="text-muted-foreground">
          Freshly scraped jobs from top company career pages in Pakistan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {currentJobs.map((job) => (
          <Card key={job.id} className="flex flex-col transition-transform transform hover:-translate-y-1 hover:shadow-lg">
            <CardHeader className="flex flex-row items-start gap-4">
              {job.logoComponent}
              <div className="flex-1">
                <CardTitle className="text-lg">{job.title}</CardTitle>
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
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    View Details
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-6">
          <Button
            variant="outline"
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}

    