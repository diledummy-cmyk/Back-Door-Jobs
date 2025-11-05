
'use client';

import { useState } from 'react';
import { Briefcase, CalendarDays, Heart, LoaderCircle, MapPin, Users, GraduationCap } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { jobsData } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import type { Job } from '@/lib/types';


// Assume the first 5 jobs are "saved" for this placeholder page
const savedJobsData = jobsData.slice(0, 5);

const getDaysUntilExpiry = (lastDate?: string): number => {
    if (!lastDate) return Infinity;
    try {
        const date = parseISO(lastDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const days = Math.floor((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return Math.max(0, days);
    } catch {
        return Infinity;
    }
};

const getDateBadgeClass = (days: number): string => {
    if (days <= 3) return "text-red-500 font-bold";
    if (days <= 30) return "text-yellow-500 font-bold";
    return "text-green-500 font-bold";
};

export default function SavedJobsPage() {
    const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set(savedJobsData.map(j => j.id)));

    const toggleSaveJob = (jobId: string) => {
        setSavedJobs(prev => {
            const newSaved = new Set(prev);
            if (newSaved.has(jobId)) {
                newSaved.delete(jobId);
            } else {
                newSaved.add(jobId);
            }
            return newSaved;
        });
    };
    
    const currentlySavedJobs = jobsData.filter(job => savedJobs.has(job.id));

    return (
        <div className="container mx-auto p-4 md:p-6 lg:p-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Saved Jobs</h1>
                <p className="text-muted-foreground">
                    Your saved jobs are stored here. Review them and apply when you're ready.
                </p>
            </div>

            {currentlySavedJobs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {currentlySavedJobs.map((job, index) => {
                        const daysUntilExpiry = getDaysUntilExpiry(job.lastDate);
                        const isSaved = savedJobs.has(job.id);

                        return (
                            <Card key={job.id} className="flex flex-col transition-all duration-300 hover:border-primary hover:shadow-2xl hover:-translate-y-1.5 animate-fade-in" style={{animationDelay: `${index * 50}ms`, animationFillMode: 'backwards'}}>
                                <CardHeader>
                                    <div className="flex justify-between items-start gap-4">
                                        <div className="flex-1">
                                            <CardTitle className="text-xl">{job.title}</CardTitle>
                                            <CardDescription className="flex items-center gap-2 mt-1">
                                              <Briefcase className="h-4 w-4"/> {job.company}
                                            </CardDescription>
                                        </div>
                                        <Button variant={isSaved ? "default" : "outline"} size="icon" className="shrink-0" onClick={() => toggleSaveJob(job.id)}>
                                            <Heart className={cn("h-6 w-6", isSaved ? "text-primary-foreground fill-current" : "text-primary")} />
                                            <span className="sr-only">Save job</span>
                                        </Button>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-3">
                                    <p className="text-sm text-muted-foreground line-clamp-3">{job.description}</p>
                                    <div className="space-y-2 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {job.location}</div>
                                        {job.education && <div className="flex items-center gap-2"><GraduationCap className="h-4 w-4" /> {job.education}</div>}
                                        {job.postings && (
                                            <div className="flex items-center gap-2 text-primary font-bold">
                                                <Users className="h-4 w-4"/>
                                                <span>{job.postings} Vacancies</span>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                                <CardFooter className="flex-col items-start gap-3 mt-auto pt-4">
                                     <div className="flex flex-wrap gap-2 w-full items-center">
                                        {job.lastDate && daysUntilExpiry <= 3 && (
                                            <Badge variant="destructive" className="font-bold">Expiry Soon</Badge>
                                        )}
                                        {job.lastDate && daysUntilExpiry < 90 && (
                                            <div className={cn("flex items-center gap-2 text-sm", getDateBadgeClass(daysUntilExpiry))}>
                                                <CalendarDays className="h-4 w-4" />
                                                <span>Apply by {format(parseISO(job.lastDate), 'PPP')}</span>
                                            </div>
                                        )}
                                    </div>
                                    <Separator className="my-2" />
                                    <div className="w-full">
                                        <Button asChild className="w-full">
                                            <a href="#" target="_blank" rel="noopener noreferrer">Apply Now</a>
                                        </Button>
                                    </div>
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <Card className="text-center py-16 col-span-full">
                    <CardContent>
                        <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="text-xl font-semibold mt-4">No Saved Jobs Yet</h3>
                        <p className="text-muted-foreground mt-2">
                            Click the heart icon on any job listing to save it here for later.
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
