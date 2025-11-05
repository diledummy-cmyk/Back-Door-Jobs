'use client';

import { usePathname } from 'next/navigation';
import { Header } from './header';
import { Footer } from './footer';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // The filter sidebar is now part of the advanced-search page itself,
  // so the main layout just needs to provide a container.

  return (
    <div className="min-h-screen w-full flex flex-col">
      <Header />
      <div className="flex-1">
        {/* The children will be the page, which will conditionally render the sidebar */}
        {children}
      </div>
      <Footer />
    </div>
  );
}
