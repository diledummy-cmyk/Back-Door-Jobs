'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LoaderCircle, Search, WandSparkles, Bot, CheckCircle, MailWarning, Briefcase, MapPin, AlertCircle, Building, Users, CalendarDays, BadgePercent } from 'lucide-react';
import { format, parseISO, differenceInDays } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { aiScraper, type AiScraperOutput } from '@/ai/flows/ai-scraper';
import { autoApplyBot, type AutoApplyBotOutput } from '@/ai/flows/auto-apply-bot';
import { userProfileData } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

type JobCard = AiScraperOutput['jobs'][0];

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

const getDaysUntilExpiry = (lastDate: string): number => {
    return differenceInDays(parseISO(lastDate), new Date());
};

const getDateBadgeClass = (days: number): string => {
    if (days <= 3) return "text-red-500 font-bold";
    if (days <= 30) return "text-yellow-500 font-bold";
    return "text-green-500 font-bold";
};

export default function JobDiscoveryPage() {
  const [results, setResults] = useState<AiScraperOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [jobForAutoApply, setJobForAutoApply] = useState<JobCard | null>(null);
  const [filteredCount, setFilteredCount] = useState<number | null>(null);


  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true);
      try {
        const scraperResult = await aiScraper({ keywords: "developer", sector: "private" });
        setResults(scraperResult);
        setFilteredCount(scraperResult.jobs.length);
      } catch (error) {
        console.error('Scraping failed:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Live Jobs</h2>
        {results?.totalJobs && (
            <Badge variant="secondary" className="text-base">
                TOTAL: {results.totalJobs}+ 
                {filteredCount !== null && filteredCount !== results.totalJobs ? ` (Filtered: ${filteredCount} Active)`: ' Active Jobs'}
            </Badge>
        )}
      </div>
      
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({length: 9}).map((_, index) => (
                 <Card key={index} className="flex flex-col">
                    <CardHeader>
                        <div className="flex justify-between items-start gap-4">
                             <div className="flex-1 space-y-2">
                                <div className="h-6 w-3/4 bg-muted rounded animate-pulse"></div>
                                <div className="h-4 w-1/2 bg-muted rounded animate-pulse"></div>
                            </div>
                            <div className="h-8 w-16 bg-muted rounded-full animate-pulse"></div>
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
            {results.jobs.map((job, index) => {
                const daysUntilExpiry = job.lastDate ? getDaysUntilExpiry(job.lastDate) : Infinity;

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
                                <Badge variant={job.backdoorScore > 7 ? 'destructive' : 'secondary'} className="text-sm py-1 px-3 shrink-0">
                                    <BadgePercent className="h-3 w-3 mr-1" /> {job.backdoorScore}/10
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-3">
                            <p className="text-sm text-muted-foreground line-clamp-3">{job.snippet}</p>
                            <div className="space-y-2 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {job.location}</div>
                                {job.vacancies && <div className="flex items-center gap-2"><Users className="h-4 w-4"/> <strong>Total Number of Posts:</strong> {job.vacancies}</div>}
                                {job.estimatedSalary && <div className="flex items-center gap-2">Est. Salary: {job.estimatedSalary}</div>}
                            </div>
                        </CardContent>
                        <CardFooter className="flex-col items-start gap-3 mt-auto pt-4">
                             <div className="flex flex-wrap gap-2 w-full items-center">
                                {job.alert === 'Expiry Soon' && (
                                    <Badge variant="destructive" className="font-bold">{job.alert}</Badge>
                                )}
                                {job.lastDate && (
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
            {results.jobs.length > 0 && (
                <div className="flex justify-center mt-6">
                    <Button variant="outline" size="lg" disabled={isLoading}>
                         {isLoading ? (
                            <>
                                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                                Unlocking more...
                            </>
                        ) : (
                           "LOAD 25 MORE (∞)"
                        )}
                    </Button>
                </div>
            )}
        </div>
      )}
      <AutoApplyModal job={jobForAutoApply} onClose={() => setJobForAutoApply(null)} userProfile={userProfileData} />
    </>
  );
}
