'use client';

import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Building, Search, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
  const router = useRouter();

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const searchQuery = formData.get('search') as string;
    if (searchQuery.trim()) {
      router.push(`/scraper?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/scraper');
    }
  };

  const handleSectorSelect = (sector: 'govt' | 'private') => {
    const searchQuery = (document.querySelector('input[name="search"]') as HTMLInputElement)?.value;
    const query = new URLSearchParams();
    if (searchQuery.trim()) {
      query.set('q', searchQuery.trim());
    }
    query.set('sector', sector);
    router.push(`/scraper?${query.toString()}`);
  }

  return (
    <div className="container flex flex-col items-center justify-center gap-8 py-12 text-center animate-fade-in">
      
      <div className="flex items-center gap-2">
        <Badge variant="secondary">LIVE JOBS NOW</Badge>
      </div>

      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter">
        Unlock Hidden Jobs for You
      </h1>
      <p className="max-w-2xl text-lg text-muted-foreground">
        Welcome to the Backdoor Jobs Portal. Your gateway to unadvertised career opportunities in Pakistan.
      </p>

      <form
        className="w-full max-w-2xl"
        onSubmit={handleSearch}
      >
        <div className="relative flex w-full items-center">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            name="search"
            placeholder="Search by job title, keywords, or company..."
            className="pl-12 h-14 text-base shadow-lg w-full rounded-full"
          />
          <Button type="submit" size="lg" className="absolute right-2 h-11 rounded-full px-6">
            Find Jobs
          </Button>
        </div>
      </form>
      
       <div className="w-full max-w-4xl space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <button
              onClick={() => handleSectorSelect('govt')}
              className={cn(
                  "group relative flex flex-col items-center justify-center gap-2 rounded-xl p-8 border-2 border-transparent transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl bg-gradient-to-br from-red-500 to-red-700 text-white overflow-hidden"
              )}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <Building className="h-10 w-10 z-10" />
              <h4 className="text-2xl font-bold text-center z-10">Government Jobs</h4>
            </button>
            <button
              onClick={() => handleSectorSelect('private')}
              className={cn(
                  "group relative flex flex-col items-center justify-center gap-2 rounded-xl p-8 border-2 border-transparent transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground overflow-hidden"
              )}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <Users className="h-10 w-10 z-10" />
              <h4 className="text-2xl font-bold text-center z-10">Private Sector Jobs</h4>
            </button>
          </div>
       </div>

    </div>
  );
}
