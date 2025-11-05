'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LoaderCircle, Search, WandSparkles, Bot, CheckCircle, MailWarning, Briefcase, MapPin, AlertCircle, Building, Users, CalendarDays, BadgePercent } from 'lucide-react';
import { format, parseISO } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { aiScraper, type AiScraperOutput, type AiScraperInput } from '@/ai/flows/ai-scraper';
import { autoApplyBot, type AutoApplyBotOutput } from '@/ai/flows/auto-apply-bot';
import { userProfileData } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { JobFilterBar, type FilterState } from '@/components/jobs/job-filter-bar';


const scraperFormSchema = z.object({
  keywords: z.string().min(3, { message: 'Please enter at least 3 characters.' }),
});

type ScraperFormValues = z.infer<typeof scraperFormSchema>;
type Sector = 'govt' | 'private';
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
      // Simulate bot working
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


export default function ScraperPage() {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AiScraperOutput | null>(null);
  const [selectedSector, setSelectedSector] = useState<Sector | null>(null);
  const [jobForAutoApply, setJobForAutoApply] = useState<JobCard | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    location: 'all',
    salary: [20000, 100000],
    experience: 'all',
    jobType: 'all',
  });

  const filteredJobs = useMemo(() => {
    if (!results) return [];
    let jobs = results.jobs;

    if (filters.location !== 'all') {
      jobs = jobs.filter(job => job.location.toLowerCase().includes(filters.location.toLowerCase()));
    }
    
    // Note: Salary, experience, and job type filters are not implemented on the mocked AI response
    
    return jobs;
  }, [results, filters]);

  const form = useForm<ScraperFormValues>({
    resolver: zodResolver(scraperFormSchema),
    defaultValues: {
      keywords: searchParams.get('q') || '',
    },
  });

  async function onSubmit(data: ScraperFormValues) {
    if (!selectedSector) {
      toast({
        variant: 'destructive',
        title: 'Sector Not Selected',
        description: 'Please select a job sector to begin scraping.',
      });
      return;
    }
    setIsLoading(true);
    setResults(null);
    try {
      const scraperInput: AiScraperInput = { keywords: data.keywords, sector: selectedSector };
      const scraperResult = await aiScraper(scraperInput);
      setResults(scraperResult);
    } catch (error) {
      console.error('Scraping failed:', error);
      toast({
        variant: 'destructive',
        title: 'Scraping Error',
        description: 'Failed to fetch job opportunities. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    const query = searchParams.get('q');
    const sector = searchParams.get('sector') as Sector;
    if (sector && ['govt', 'private'].includes(sector)) {
      setSelectedSector(sector);
       if (query) {
        form.setValue('keywords', query);
        onSubmit({ keywords: query });
      }
    }
  }, [searchParams, form]);
  
  const handleSectorSelect = (sector: Sector) => {
    setSelectedSector(sector);
    const keywords = form.getValues('keywords');
    if (keywords) {
      onSubmit({ keywords });
    }
  }

  return (
    <div className="container flex flex-col gap-8 animate-fade-in py-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="flex items-center justify-center gap-3 text-4xl font-bold">
          <WandSparkles className="h-8 w-8 text-primary" />
          AI Job Scraper
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Let the AI find hidden jobs for you in Pakistan's top sectors.
        </p>
      </div>

      <Card className="max-w-3xl mx-auto w-full shadow-lg">
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2 text-center">
            <h3 className="font-semibold text-lg">1. Choose a Sector</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => handleSectorSelect('govt')}
              className={cn(
                  "flex flex-col items-center justify-center gap-2 rounded-lg p-6 border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                  selectedSector === 'govt' 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50'
              )}
            >
              <Building className="h-8 w-8 text-destructive" />
              <h4 className="text-lg font-semibold text-center">Government of Pakistan</h4>
            </button>
            <button
              onClick={() => handleSectorSelect('private')}
              className={cn(
                  "flex flex-col items-center justify-center gap-2 rounded-lg p-6 border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                  selectedSector === 'private'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
              )}
            >
              <Users className="h-8 w-8 text-primary" />
              <h4 className="text-lg font-semibold text-center">Private Sector</h4>
            </button>
          </div>
      
          <div className={cn('space-y-4 transition-opacity duration-500', !selectedSector ? 'opacity-40 pointer-events-none' : 'opacity-100')}>
            <Separator />
             <div className="space-y-2 text-center">
                <h3 className="font-semibold text-lg">2. Enter Keywords</h3>
             </div>
              <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-4">
                  <FormField
                      control={form.control}
                      name="keywords"
                      render={({ field }) => (
                      <FormItem className="flex-1 w-full">
                          <FormControl>
                          <div className="relative">
                              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                              <Input placeholder="e.g., 'data entry operator' or 'react developer'" {...field} className="pl-10 h-12 text-base shadow-inner bg-background/50" disabled={!selectedSector || isLoading} />
                          </div>
                          </FormControl>
                          <FormMessage />
                      </FormItem>
                      )}
                  />
                  <Button type="submit" disabled={isLoading || !selectedSector} size="lg" className="h-12">
                      {isLoading ? (
                      <LoaderCircle className="mr-2 h-5 w-5 animate-spin" />
                      ) : (
                      <Bot className="mr-2 h-5 w-5" />
                      )}
                      <span>Scrape</span>
                  </Button>
                  </form>
              </Form>
            </div>
        </CardContent>
      </Card>
      
      {isLoading && (
        <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground py-12">
            <div className="animate-bubble-loader">
                <div className="ripple"></div>
            </div>
            <p className="text-xl font-semibold mt-4">Unlocking more Back Door jobs...</p>
            <p>This can take a few moments. Please wait.</p>
        </div>
      )}

      {results && (
         <div className="space-y-6">
            <Alert className="bg-card shadow-sm border border-border">
                <div className="flex justify-between items-center">
                    <div>
                        <Bot className="h-4 w-4 text-primary" />
                        <AlertTitle className="font-bold">The AI says:</AlertTitle>
                        <AlertDescription>
                            {results.response}
                            {results.matchTip && <span className="block mt-1 font-semibold text-accent">✨ {results.matchTip}</span>}
                        </AlertDescription>
                    </div>
                    {results.totalJobs && <Badge variant="secondary" className="text-base">TOTAL: {results.totalJobs}+ Hidden Jobs</Badge>}
                </div>
            </Alert>

            <JobFilterBar filters={filters} onFiltersChange={setFilters} />
            
            {filteredJobs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job, index) => (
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
                         <div className="flex flex-wrap gap-2 w-full">
                            {job.alert === 'Expiry Soon' ? (
                                <Badge variant="destructive" className="font-bold">{job.alert}</Badge>
                            ) : job.alert ? (
                               <Badge variant="outline" className="border-amber-500 text-amber-600">{job.alert}</Badge>
                            ) : null}
                            {job.lastDate && (
                                <div className={cn("flex items-center gap-2 text-sm", job.alert === 'Expiry Soon' && 'text-destructive font-bold')}>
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
                ))}
                </div>
            ) : (
                <Card className="text-center py-16 bg-card">
                    <CardContent>
                    <h3 className="text-2xl font-bold">No Backdoor Jobs Found</h3>
                    <p className="text-muted-foreground mt-2">
                        Try refining your search keywords or filters for the {selectedSector} sector.
                    </p>
                    </CardContent>
                </Card>
            )}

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
    </div>
  );
}
