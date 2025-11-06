'use client';

import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Job } from '@/lib/types';
import { format, parseISO } from 'date-fns';

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-start gap-4">
          {job.logoComponent}
          <div>
            <CardTitle>{job.title}</CardTitle>
            <CardDescription className="flex items-center gap-2 pt-1">
              <Briefcase className="h-4 w-4" /> {job.company}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <div className="flex items-center text-sm text-muted-foreground gap-2">
          <MapPin className="h-4 w-4" /> {job.location}
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3">
          {job.description}
        </p>
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <div className="flex items-center justify-between w-full text-xs text-muted-foreground">
           <div className="flex items-center gap-1">
             <Calendar className="h-4 w-4" />
            <span>
              {job.lastDate ? `Apply by ${format(parseISO(job.lastDate), 'PPP')}` : `Posted ${job.postedAt}`}
            </span>
          </div>
          <Badge variant={job.type === 'Full-time' ? 'default' : 'secondary'}>{job.type}</Badge>
        </div>
        <Button className="w-full">Apply Now</Button>
      </CardFooter>
    </Card>
  );
}
