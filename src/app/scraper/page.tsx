'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LoaderCircle, Search, WandSparkles, Bot, CheckCircle, MailWarning, Briefcase, MapPin, AlertCircle } from 'lucide-react';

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
            <Bot /> AutoApplyBot Status
          </DialogTitle>
          {job && <DialogDescription>Applying to {job.title} at {job.company}...</DialogDescription>}
        </DialogHeader>
        <div className="py-4 space-y-4">
          {isApplying && (
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <LoaderCircle className="animate-spin" />
              <span>AutoApplyBot is navigating and filling the form...</span>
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
        description: 'Please select either Government or Private jobs.',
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
    if (query) {
      form.setValue('keywords', query);
      if (sector && ['govt', 'private'].includes(sector)) {
        setSelectedSector(sector);
        onSubmit({ keywords: query });
      }
    }
  }, [searchParams, form]);
  
  const handleSectorSelect = (sector: Sector) => {
    setSelectedSector(sector);
    const keywords = form.getValues('keywords');
    if (keywords) {
      onSubmit({ keywords });
    } else {
        form.setFocus('keywords');
    }
  }

  return (
    <div className="container flex flex-col gap-6 animate-fade-in">
      <div>
        <h1 className="flex items-center gap-2">
          <WandSparkles className="h-8 w-8 text-primary" />
          BackdoorNinja SEARCH UI
        </h1>
        <p className="text-muted-foreground">
          🔴 GOVT or 🔵 PRIVATE? Pick one → I’ll dig 50+ hidden jobs in 10 sec.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => handleSectorSelect('govt')}
            className={cn(
                "group w-full rounded-xl p-6 text-left text-white transition-all duration-300 ease-in-out bg-gradient-to-br from-red-600 to-red-800 hover:shadow-2xl hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-accent",
                selectedSector === 'govt' && 'ring-4 ring-accent -translate-y-1 shadow-2xl'
            )}
          >
            <h3 className="text-xl font-bold">GOVT JOBS</h3>
            <p className="text-sm opacity-80 mt-1">FPSC • PPSC • NTS • PSUs • .gov.pk</p>
          </button>
          <button
            onClick={() => handleSectorSelect('private')}
            className={cn(
                "group w-full rounded-xl p-6 text-left text-white transition-all duration-300 ease-in-out bg-gradient-to-br from-blue-700 to-blue-900 hover:shadow-2xl hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-accent",
                selectedSector === 'private' && 'ring-4 ring-accent -translate-y-1 shadow-2xl'
            )}
          >
            <h3 className="text-xl font-bold">PRIVATE JOBS</h3>
            <p className="text-sm opacity-80 mt-1">Banks • IT • Telecom • FMCG • .pk Firms</p>
          </button>
        </div>
      
        <Card className="shadow-lg">
            <CardContent className="p-6">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row items-end gap-4">
                    <FormField
                        control={form.control}
                        name="keywords"
                        render={({ field }) => (
                        <FormItem className="flex-1 w-full">
                            <FormLabel className="font-semibold">Job Keywords</FormLabel>
                            <FormControl>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input placeholder="e.g., 'data entry operator' or 'react developer'" {...field} className="pl-10 h-12 text-base shadow-inner" disabled={!selectedSector} />
                            </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <Button type="submit" disabled={isLoading || !selectedSector} size="lg">
                        {isLoading ? (
                        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                        <Bot className="mr-2 h-4 w-4" />
                        )}
                        Scrape Jobs
                    </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
      </div>
      
      {isLoading && (
        <div className="flex items-center justify-center gap-4 text-muted-foreground py-12">
            <LoaderCircle className="h-8 w-8 animate-spin text-primary"/>
            <p className="text-xl">BackdoorNinja is digging for {selectedSector} jobs...</p>
        </div>
      )}

      {results && (
         <div className="space-y-6">
            <Alert className="bg-card shadow">
                <Bot className="h-4 w-4 text-primary" />
                <AlertTitle className="font-bold">BackdoorNinja says:</AlertTitle>
                <AlertDescription>
                    {results.response}
                    {results.matchTip && <span className="block mt-1 font-semibold text-accent">✨ {results.matchTip}</span>}
                </AlertDescription>
            </Alert>
            
            {results.jobs.length > 0 ? (
                results.jobs.map((job, index) => (
                <Card key={index} className="transition-all duration-300 hover:border-accent hover:shadow-xl animate-fade-in" style={{animationDelay: `${index * 100}ms`, animationFillMode: 'backwards'}}>
                    <CardHeader>
                        <div className="flex justify-between items-start gap-4">
                            <div>
                                <CardTitle className="text-xl">{job.title}</CardTitle>
                                <CardDescription className="flex items-center gap-4">
                                  <span className="flex items-center gap-2"><Briefcase/> {job.company}</span>
                                  <span className="flex items-center gap-2"><MapPin/> {job.location}</span>
                                </CardDescription>
                            </div>
                            <Badge variant={job.backdoorScore > 7 ? 'destructive' : 'secondary'} className="text-sm py-1 px-3 shrink-0">
                                Backdoor Score: {job.backdoorScore}/10
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{job.snippet}</p>
                        <div className="flex flex-wrap gap-2">
                        {job.alert && <Badge variant="outline" className="border-accent text-accent">{job.alert}</Badge>}
                         {job.estimatedSalary && <Badge variant="secondary">Est. Salary: {job.estimatedSalary}</Badge>}
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
                        <Button asChild className="w-full sm:w-auto">
                            <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">Apply Manually</a>
                        </Button>
                        <Button variant="outline" className="w-full sm:w-auto" onClick={() => setJobForAutoApply(job)}>
                          <Bot className="mr-2"/> Auto-Apply with AI
                        </Button>
                    </CardFooter>
                </Card>
                ))
            ) : (
                <Card className="text-center py-16 bg-card">
                    <CardContent>
                    <h3 className="text-2xl font-bold">No Backdoor Jobs Found</h3>
                    <p className="text-muted-foreground mt-2">
                        Try refining your search keywords for the {selectedSector} sector.
                    </p>
                    </CardContent>
                </Card>
            )}

            {results.jobs.length > 0 && (
                <div className="flex justify-center mt-6">
                    <Button variant="outline" size="lg">LOAD 20 MORE (∞)</Button>
                </div>
            )}
         </div>
      )}

      <AutoApplyModal job={jobForAutoApply} onClose={() => setJobForAutoApply(null)} userProfile={userProfileData} />
    </div>
  );
}
