
'use client';

import { useState, useEffect, useMemo } from 'react';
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
import { LoadingOverlay } from '@/components/loading-overlay';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type JobCardData = AiScraperOutput['jobs'][0];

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

const parseSalary = (salary: string | undefined): number => {
    if (!salary) return 0;
    const match = salary.match(/PKR (\d+)k/);
    return match ? parseInt(match[1], 10) * 1000 : 0;
}

export default function JobDiscoveryPage() {
  const [results, setResults] = useState<AiScraperOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [sectorFilter, setSectorFilter] = useState('all');
  const [sortOption, setSortOption] = useState('date');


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
        const scraperResult = await aiScraper({ keywords: "job", sector: "all" });
        setResults(scraperResult);
      } catch (error) {
        console.error('Scraping failed:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    if (!results) return [];

    let jobs = results.jobs;

    // Filter by search query
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        jobs = jobs.filter(job => 
            job.title.toLowerCase().includes(query) ||
            job.company.toLowerCase().includes(query) ||
            job.location.toLowerCase().includes(query) ||
            job.snippet.toLowerCase().includes(query)
        );
    }

    // Filter by sector
    if (sectorFilter !== 'all') {
        jobs = jobs.filter(job => {
            if (sectorFilter === 'govt') return job.title.toLowerCase().includes('govt');
            if (sectorFilter === 'private') return !job.title.toLowerCase().includes('govt');
            return true;
        });
    }

    // Sort jobs
    jobs.sort((a, b) => {
        switch (sortOption) {
            case 'salary-asc':
                return parseSalary(a.estimatedSalary) - parseSalary(b.estimatedSalary);
            case 'salary-desc':
                return parseSalary(b.estimatedSalary) - parseSalary(a.estimatedSalary);
            case 'date':
            default:
                 if (a.lastDate && b.lastDate) {
                    return new Date(a.lastDate).getTime() - new Date(b.lastDate).getTime();
                }
                return 0;
        }
    });

    return jobs;
  }, [results, searchQuery, sectorFilter, sortOption]);

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      {isLoading && <LoadingOverlay />}
      <div className="text-center mb-4 pt-8">
        <h1 className="text-3xl font-bold tracking-tight text-center">Job Discover</h1>
         {results?.totalJobs && (
            <Badge variant="secondary" className="text-base py-1 px-3 mt-2">
                TOTAL: {results.totalJobs}+ Live Authentic Jobs
            </Badge>
        )}
      </div>
       <div className="flex w-full max-w-lg items-center space-x-2 mx-auto mb-4">
            <Input
                type="search"
                placeholder="Search displayed jobs..."
                className="h-12 text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button type="submit" size="lg" onClick={() => {}}>
                <Search className="mr-2 h-5 w-5" /> Search
            </Button>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
            <RadioGroup value={sectorFilter} onValueChange={setSectorFilter} className="flex items-center gap-4">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="all" id="r-all" />
                    <Label htmlFor="r-all">All</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="govt" id="r-govt" />
                    <Label htmlFor="r-govt">Government</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="private" id="r-private" />
                    <Label htmlFor="r-private">Private</Label>
                </div>
            </RadioGroup>
            <Select value={sortOption} onValueChange={setSortOption}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by..." />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="date">Sort by Date</SelectItem>
                    <SelectItem value="salary-desc">Salary: High to Low</SelectItem>
                    <SelectItem value="salary-asc">Salary: Low to High</SelectItem>
                </SelectContent>
            </Select>
        </div>


      <p className="text-muted-foreground mb-6 text-center">
        A live, curated feed of jobs from reputable Pakistani companies. For powerful filtering, use our <Link href="/advanced-search" className="text-primary underline">Advanced Search</Link>.
      </p>
      

      {!isLoading && results && (
        <div className="space-y-12">
            <section>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredJobs.map((job, index) => {
                        const daysUntilExpiry = job.lastDate ? getDaysUntilExpiry(job.lastDate) : Infinity;
                        const isSaved = savedJobs.has(job.title + job.company); // Use a unique identifier

                        return (
                            <Card key={index} className="flex flex-col transition-all duration-300 hover:border-primary hover:shadow-2xl hover:-translate-y-1.5 animate-fade-in" style={{animationDelay: `${index * 50}ms`, animationFillMode: 'backwards'}}>
                                <CardHeader>
                                   <div className="flex justify-between items-start gap-4">
                                        <div className="flex-1">
                                            <CardTitle className="text-xl">{job.title}</CardTitle>
                                            <CardDescription className="flex items-center gap-2 mt-1">
                                              <Briefcase className="h-4 w-4"/>
                                               <span dangerouslySetInnerHTML={{ __html: job.companyDescription || job.company }} />
                                            </CardDescription>
                                        </div>
                                         <Button variant={isSaved ? "default" : "outline"} size="icon" className="shrink-0" onClick={() => toggleSaveJob(job.title + job.company)}>
                                            <Heart className={cn("h-6 w-6", isSaved && "fill-current text-primary-foreground")} />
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
            </section>
             {filteredJobs.length === 0 && !isLoading && (
                <Card className="text-center py-12 col-span-full">
                    <CardContent>
                        <h3 className="text-xl font-semibold">No Jobs Found</h3>
                        <p className="text-muted-foreground mt-2">
                           {searchQuery ? `No jobs match your search for "${searchQuery}".` : "Our curators are on the hunt! Check back soon for authentic job listings."}
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
      )}
    </div>
  );
}
