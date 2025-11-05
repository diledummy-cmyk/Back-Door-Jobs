
'use client';

import { useState, useEffect } from 'react';
import { LoaderCircle, Briefcase, MapPin, Users, CalendarDays, Heart, GraduationCap, Search } from 'lucide-react';
import { format, parseISO } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { aiScraper, type AiScraperOutput } from '@/ai/flows/ai-scraper';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';


type JobCard = AiScraperOutput['jobs'][0];

const JOBS_PER_PAGE = 15;

const getDaysUntilExpiry = (lastDate: string): number => {
    try {
        const date = parseISO(lastDate);
        const today = new Date();
        today.setHours(0,0,0,0);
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

export default function JobDiscoveryPage() {
  const [results, setResults] = useState<AiScraperOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearch = async (query: string) => {
      if (!query) return;
      setIsLoading(true);
      setCurrentPage(1);
      try {
        const scraperResult = await aiScraper({ keywords: query });
        setResults(scraperResult);
      } catch (error) {
        console.error('Scraping failed:', error);
      } finally {
        setIsLoading(false);
      }
  }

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

  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true);
      try {
        const scraperResult = await aiScraper({ keywords: "job", sector: "private" });
        setResults(scraperResult);
      } catch (error) {
        console.error('Scraping failed:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const paginatedJobs = results?.jobs.slice(
    (currentPage - 1) * JOBS_PER_PAGE,
    currentPage * JOBS_PER_PAGE
  ) || [];

  const totalPages = results ? Math.ceil(results.jobs.length / JOBS_PER_PAGE) : 0;


  return (
    <div className="container mx-auto">
      <div className="text-center mb-4">
        <h1 className="text-3xl font-bold tracking-tight text-center">Job Discover</h1>
         {results?.totalJobs && (
            <Badge variant="secondary" className="text-base py-1 px-3 mt-2">
                TOTAL: {results.totalJobs}+ Live Authentic Jobs
            </Badge>
        )}
      </div>
       <div className="flex w-full max-w-lg items-center space-x-2 mx-auto mb-6">
            <Input
                type="search"
                placeholder="e.g., 'React Developer in Lahore'"
                className="h-12 text-base"
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        handleSearch(e.currentTarget.value);
                    }
                }}
            />
            <Button type="submit" size="lg" onClick={() => {
                const input = document.querySelector('input[type="search"]') as HTMLInputElement;
                handleSearch(input?.value);
            }}>
                <Search className="mr-2 h-5 w-5" /> Search
            </Button>
        </div>
      <p className="text-muted-foreground mb-6 text-center">
        A live, curated feed of jobs from reputable Pakistani companies. For powerful filtering, use our <Link href="/advanced-search" className="text-primary underline">Advanced Search</Link>.
      </p>
      
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({length: JOBS_PER_PAGE}).map((_, index) => (
                 <Card key={index} className="flex flex-col">
                    <CardHeader>
                        <div className="flex justify-between items-start gap-4">
                             <div className="flex-1 space-y-2">
                                <div className="h-6 w-3/4 bg-muted rounded animate-pulse"></div>
                                <div className="h-4 w-1/2 bg-muted rounded animate-pulse"></div>
                            </div>
                            <div className="h-10 w-10 bg-muted rounded-lg animate-pulse"></div>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-3">
                         <div className="space-y-2">
                            <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
                            <div className="h-4 w-5/6 bg-muted rounded animate-pulse"></div>
                         </div>
                    </CardContent>
                    <CardFooter className="flex-col items-start gap-3 mt-auto pt-4">
                        <div className="h-5 w-1/3 bg-muted rounded animate-pulse mb-2"></div>
                        <div className="w-full">
                            <div className="h-10 w-full bg-muted rounded-lg animate-pulse"></div>
                        </div>
                    </CardFooter>
                 </Card>
            ))}
        </div>
      )}

      {!isLoading && results && (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {paginatedJobs.map((job, index) => {
                const daysUntilExpiry = job.lastDate ? getDaysUntilExpiry(job.lastDate) : Infinity;
                const isSaved = savedJobs.has(job.title + job.company); // Use a unique identifier

                return (
                    <Card key={index} className="flex flex-col transition-all duration-300 hover:border-primary hover:shadow-2xl hover:-translate-y-1.5 animate-fade-in" style={{animationDelay: `${index * 50}ms`, animationFillMode: 'backwards'}}>
                        <CardHeader>
                           <div className="flex justify-between items-start gap-4">
                                <div className="flex-1">
                                    <CardTitle className="text-xl">{job.title}</CardTitle>
                                    <CardDescription className="flex items-center gap-2 mt-1">
                                      <Briefcase className="h-4 w-4"/> {job.company}
                                    </CardDescription>
                                </div>
                                 <Button variant={isSaved ? "default" : "outline"} size="icon" className="shrink-0" onClick={() => toggleSaveJob(job.title + job.company)}>
                                    <Heart className={cn("h-6 w-6", isSaved ? "text-primary-foreground fill-current" : "text-primary")} />
                                    <span className="sr-only">Save job</span>
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-3">
                            <p className="text-sm text-muted-foreground line-clamp-3">{job.snippet}</p>
                            <div className="space-y-2 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {job.location}</div>
                                {job.education && <div className="flex items-center gap-2"><GraduationCap className="h-4 w-4" /> {job.education}</div>}
                                {job.estimatedSalary && <div className="flex items-center gap-2">Est. Salary: {job.estimatedSalary}</div>}
                                 {job.vacancies && (
                                    <div className="flex items-center gap-2 text-primary font-bold">
                                        <Users className="h-4 w-4"/>
                                        <span>{job.vacancies} Vacancies</span>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                        <CardFooter className="flex-col items-start gap-3 mt-auto pt-4">
                             <div className="flex flex-wrap gap-2 w-full items-center">
                                {job.alert === 'Expiry Soon' && (
                                    <Badge variant="destructive" className="font-bold">{job.alert}</Badge>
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
                                    <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">Apply Now</a>
                                </Button>
                            </div>
                        </CardFooter>
                    </Card>
                );
            })}
            </div>
            {totalPages > 1 && (
                 <Pagination className="mt-8">
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(p => Math.max(1, p - 1)); }} />
                        </PaginationItem>
                        {[...Array(totalPages)].map((_, i) => (
                            <PaginationItem key={i}>
                                <PaginationLink href="#" isActive={currentPage === i + 1} onClick={(e) => { e.preventDefault(); setCurrentPage(i + 1); }}>
                                    {i + 1}
                                </PaginationLink>
                            </PaginationItem>
                        ))}
                        <PaginationItem>
                            <PaginationNext href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(p => Math.min(totalPages, p + 1)); }}/>
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            )}
             {results.jobs.length === 0 && !isLoading && (
                <Card className="text-center py-12 col-span-full">
                    <CardContent>
                        <h3 className="text-xl font-semibold">No Jobs Found</h3>
                        <p className="text-muted-foreground mt-2">
                           Our curators are on the hunt! Check back soon for authentic job listings.
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
      )}
    </div>
  );
}
