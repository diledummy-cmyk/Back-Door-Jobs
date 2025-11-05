'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LoaderCircle, Search, WandSparkles, Bot } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { aiScraper, type AiScraperOutput } from '@/ai/flows/ai-scraper';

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
            className="group relative w-full rounded-xl p-6 text-left text-white transition-all duration-300 ease-in-out bg-gradient-to-br from-red-600 to-red-800 hover:shadow-2xl hover:-translate-y-1.5 focus:outline-none focus:ring-4 focus:ring-accent"
          >
            <h3 className="text-xl font-bold">GOVT JOBS</h3>
            <p className="text-sm opacity-80 mt-1">FPSC • PPSC • NTS • PSUs • .gov.pk</p>
          </button>
          <button
            onClick={() => handleSectorSelect('private')}
            className="group relative w-full rounded-xl p-6 text-left text-white transition-all duration-300 ease-in-out bg-gradient-to-br from-blue-700 to-blue-900 hover:shadow-2xl hover:-translate-y-1.5 focus:outline-none focus:ring-4 focus:ring-accent"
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
                <Card key={index} className="transition-all duration-300 hover:border-accent hover:shadow-xl animate-fade-in" style={{animationDelay: `${index * 100}ms`}}>
                    <CardHeader>
                        <div className="flex justify-between items-start gap-4">
                            <div>
                                <CardTitle className="text-xl">{job.title}</CardTitle>
                                <CardDescription>{job.company} - {job.location}</CardDescription>
                            </div>
                            <Badge variant={job.backdoorScore > 7 ? 'destructive' : 'secondary'} className="text-sm py-1 px-3">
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
                            <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">Apply Now</a>
                        </Button>
                        <Button variant="outline" className="w-full sm:w-auto">Auto-Apply with AI</Button>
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

    </div>
  );
}
