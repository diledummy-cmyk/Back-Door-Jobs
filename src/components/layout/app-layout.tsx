
'use client';

import { usePathname } from 'next/navigation';
import { Header } from './header';
import { Footer } from './footer';
import { JobFilterSidebar } from '@/components/jobs/job-filter-sidebar';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdvancedSearch = pathname === '/advanced-search';

  return (
    <div className="min-h-screen w-full flex flex-col">
      <Header />
      <div className="flex flex-1">
        {isAdvancedSearch && <JobFilterSidebar onSearch={() => {}} />}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}
