'use client';

import { Header } from './header';
import { Footer } from './footer';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <Header />
      <div className="flex-1">
        {/* The children will be the page content. The advanced-search page is responsible for its own sidebar. */}
        {children}
      </div>
      <Footer />
    </div>
  );
}
