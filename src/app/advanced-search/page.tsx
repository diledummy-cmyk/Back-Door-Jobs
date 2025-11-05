
'use client';

import { useState, useEffect } from 'react';
import { LoaderCircle, Briefcase, MapPin, Users, CalendarDays, Bot, Search, Heart, GraduationCap } from 'lucide-react';
import { format, parseISO } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { aiScraper, type AiScraperOutput } from '@/ai/flows/ai-scraper';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { JobFilterSidebar } from '@/components/jobs/job-filter-sidebar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { autoApplyBot, type AutoApplyBotOutput } from '@/ai/flows/auto-apply-bot';
import { userProfileData } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, MailWarning, AlertCircle } from 'lucide-react';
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

function AutoApplyModal({ job, onClose, userProfile }: { job: JobCard | null, onClose: () => void, userProfile: any }) {
  const [applicationStatus, setApplicationStatus] = useState<AutoApplyBotOutput | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  useEffect(() => {
    if (job) {
      setIsApplying(true);
      setApplicationStatus(null);
      const apply = async () => {
        try {
          const result = await autoApplyBot({
            jobUrl: job.applyUrl,
            userProfile: JSON.stringify(userProfile),
          });
          setApplicationStatus(result);
        } catch (error) {
          console.error("Auto-apply failed", error);
          setApplicationStatus({
            status: 'Error',
            confirmationMessage: 'An unexpected error occurred during the application process.',
          });
        } finally {
          setIsApplying(false);
        }
      };
      setTimeout(apply, 1500);
    }
  }, [job, userProfile]);

  return (
    <Dialog open={!!job} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bot /> AutoApply Status
          </DialogTitle>
          {job && <DialogDescription>Applying to {job.title} at {job.company}...</DialogDescription>}
        </DialogHeader>
        <div className="py-4 space-y-4">
          {isApplying && (
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <LoaderCircle className="animate-spin" />
              <span>AutoApply is navigating and filling the form...</span>
            </div>
          )}
          {applicationStatus?.status === 'Applied' && (
            <Alert variant="default" className="border-green-500 text-green-700 dark:text-green-400">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <AlertTitle>Success!</AlertTitle>
              <AlertDescription>{applicationStatus.confirmationMessage}</AlertDescription>
            </Alert>
          )}
          {applicationStatus?.status === 'Fallback' && applicationStatus.fallbackEmail && (
            <Alert variant="destructive" className="border-amber-500 text-amber-700 dark:text-amber-400">
              <MailWarning className="h-4 w-4 text-amber-500" />
              <AlertTitle>Manual Action Required</AlertTitle>
              <AlertDescription>
                {applicationStatus.confirmationMessage}
                <div className="mt-2 p-2 border rounded-md bg-muted text-xs">
                  <strong>To:</strong> {applicationStatus.fallbackEmail.to}<br />
                  <strong>Subject:</strong> {applicationStatus.fallbackEmail.subject}
                </div>
              </AlertDescription>
            </Alert>
          )}
          {applicationStatus?.status === 'Error' && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Application Failed</AlertTitle>
              <AlertDescription>{applicationStatus.confirmationMessage}</AlertDescription>
            </Alert>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function AdvancedSearchPage() {
  const [results, setResults] = useState<AiScraperOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [jobForAutoApply, setJobForAutoApply] = useState<JobCard | null>(null);
  const [filteredCount, setFilteredCount] = useState<number | null>(null);
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);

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
  
  const handleSearch = async (filters: any) => {
      setIsLoading(true);
      setCurrentPage(1);
      try {
        const scraperResult = await aiScraper({ keywords: filters.query || "job", ...filters });
        setResults(scraperResult);
        setFilteredCount(scraperResult.jobs.length);
      } catch (error) {
        console.error('Scraping failed:', error);
      } finally {
        setIsLoading(false);
      }
  }

  const paginatedJobs = results?.jobs.slice(
    (currentPage - 1) * JOBS_PER_PAGE,
    currentPage * JOBS_PER_PAGE
  ) || [];

  const totalPages = results ? Math.ceil(results.jobs.length / JOBS_PER_PAGE) : 0;

  return (
    <div className="flex flex-1">
        <JobFilterSidebar onSearch={handleSearch} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="container mx-auto">
                 <div className="flex justify-between items-center mb-4">
                    <h1 className="text-3xl font-bold tracking-tight">Advanced Search</h1>
                    {results?.totalJobs && (
                        <Badge variant="secondary" className="text-base">
                            TOTAL: {results.totalJobs}+ 
                            {filteredCount !== null && filteredCount !== results.totalJobs ? ` (Matching: ${filteredCount})`: ' Authentic Jobs'}
                        </Badge>
                    )}
                  </div>
                 <p className="text-muted-foreground mb-6">
                    Use the sidebar to apply powerful filters and discover curated jobs matching your exact criteria.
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
                                    <div className="w-full grid grid-cols-2 gap-2">
                                        <div className="h-10 w-full bg-muted rounded-lg animate-pulse"></div>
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
                            const isSaved = savedJobs.has(job.title + job.company);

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
                                        <div className="w-full grid grid-cols-2 gap-2">
                                             <Button variant="outline" className="w-full" onClick={() => setJobForAutoApply(job)}>
                                              <Bot className="mr-2"/> Auto-Apply
                                            </Button>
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
                        {results.jobs.length === 0 && (
                           <Card className="text-center py-12 col-span-full">
                                <CardContent>
                                    <h3 className="text-xl font-semibold">No Matching Jobs Found</h3>
                                    <p className="text-muted-foreground mt-2">
                                        Try adjusting your filters or broadening your search terms.
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                  )}

                  {!isLoading && !results && (
                     <div className="text-center py-12 col-span-full">
                        <h2 className="text-2xl font-bold tracking-tight mb-4">Find Your Curated Job</h2>
                        <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                            Enter keywords, job titles, or companies to start your search, or use the advanced filters on the left.
                        </p>
                        <div className="flex w-full max-w-lg items-center space-x-2 mx-auto">
                            <Input
                                type="search"
                                placeholder="e.g., 'React Developer in Lahore'"
                                className="h-12 text-base"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        handleSearch({ query: e.currentTarget.value });
                                    }
                                }}
                            />
                            <Button type="submit" size="lg" onClick={() => {
                                const input = document.querySelector('input[type="search"]') as HTMLInputElement;
                                handleSearch({ query: input?.value });
                            }}>
                                <Search className="mr-2 h-5 w-5" /> Search
                            </Button>
                        </div>
                    </div>
                  )}
            </div>
             <AutoApplyModal job={jobForAutoApply} onClose={() => setJobForAutoApply(null)} userProfile={userProfileData} />
        </main>
    </div>
  );
}
