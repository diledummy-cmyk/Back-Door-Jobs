'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LoaderCircle, Search, WandSparkles, Bot, Building, Globe } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { aiScraper, type AiScraperOutput } from '@/ai/flows/ai-scraper';
import { cn } from '@/lib/utils';

const scraperFormSchema = z.object({
  keywords: z.string().min(3, { message: 'Please enter at least 3 characters.' }),
});

type ScraperFormValues = z.infer<typeof scraperFormSchema>;
type Sector = 'govt' | 'private';

export default function ScraperPage() {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AiScraperOutput | null>(null);
  const [selectedSector, setSelectedSector] = useState<Sector | null>(null);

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
      const scraperResult = await aiScraper({ keywords: data.keywords, sector: selectedSector });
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
    if (query) {
      form.setValue('keywords', query);
      // If there's a query param, we might want to default a sector or prompt user.
      // For now, we'll require manual selection.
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
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <WandSparkles className="h-8 w-8 text-primary" />
          BackdoorBot AI Scraper
        </h1>
        <p className="text-muted-foreground">
          🔴 GOVT or 🔵 PRIVATE? Pick a sector, then enter keywords to start digging.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>1. Choose a Sector</CardTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <Button
              variant={selectedSector === 'govt' ? 'default' : 'outline'}
              size="lg"
              onClick={() => handleSectorSelect('govt')}
              className={cn("h-auto py-3", selectedSector === 'govt' && "bg-red-600 hover:bg-red-700")}
            >
              <div className="flex items-center gap-3">
                <Building className="h-6 w-6"/>
                <div className="text-left">
                  <p className="font-bold text-base">🔴 GOVT JOBS</p>
                  <p className="font-normal text-xs">Crawl .gov.pk, PSUs & NTS</p>
                </div>
              </div>
            </Button>
            <Button
              variant={selectedSector === 'private' ? 'default' : 'outline'}
              size="lg"
              onClick={() => handleSectorSelect('private')}
              className={cn("h-auto py-3", selectedSector === 'private' && "bg-blue-600 hover:bg-blue-700")}
            >
               <div className="flex items-center gap-3">
                <Globe className="h-6 w-6"/>
                <div className="text-left">
                  <p className="font-bold text-base">🔵 PRIVATE JOBS</p>
                  <p className="font-normal text-xs">Crawl .pk/.com.pk companies</p>
                </div>
              </div>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-end gap-4">
              <FormField
                control={form.control}
                name="keywords"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormLabel>2. Enter Job Keywords</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="e.g., 'data entry operator' or 'react developer'" {...field} className="pl-8" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading || !selectedSector}>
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
      
      {isLoading && (
        <div className="flex items-center justify-center gap-2 text-muted-foreground py-8">
            <LoaderCircle className="h-6 w-6 animate-spin"/>
            <p className="text-lg">BackdoorBot is digging for {selectedSector} jobs...</p>
        </div>
      )}

      {results && (
         <div className="space-y-6">
            <Alert>
                <Bot className="h-4 w-4" />
                <AlertTitle>BackdoorBot says:</AlertTitle>
                <AlertDescription>
                    {results.response}
                    {results.matchTip && <span className="block mt-1">✨ {results.matchTip}</span>}
                </AlertDescription>
            </Alert>
            
            {results.jobs.length > 0 ? (
                results.jobs.map((job, index) => (
                <Card key={index}>
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle>{job.title}</CardTitle>
                                <CardDescription>{job.company} - {job.location}</CardDescription>
                            </div>
                            <Badge variant={job.backdoorScore > 7 ? 'default' : 'secondary'}>
                                Backdoor Score: {job.backdoorScore}/10
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{job.snippet}</p>
                        {job.alert && <Badge variant="outline" className="mb-4">{job.alert}</Badge>}
                         {job.estimatedSalary && <p className="text-sm font-semibold">Estimated Salary: {job.estimatedSalary}</p>}
                    </CardContent>
                    <CardFooter className="flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
                        <Button asChild className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                            <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">Apply Now</a>
                        </Button>
                        <Button variant="outline" className="w-full sm:w-auto">Auto-Apply with AI</Button>
                    </CardFooter>
                </Card>
                ))
            ) : (
                <Card className="text-center py-12">
                    <CardContent>
                    <h3 className="text-xl font-semibold">No Backdoor Jobs Found</h3>
                    <p className="text-muted-foreground mt-2">
                        Try refining your search keywords for the {selectedSector} sector.
                    </p>
                    </CardContent>
                </Card>
            )}
         </div>
      )}

    </div>
  );
}
