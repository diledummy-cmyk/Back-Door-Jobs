import { Header } from './header';
import { Footer } from './footer';
import { BackgroundBubbles } from './background-bubbles';
import { JobFilterSidebar } from '../jobs/job-filter-sidebar';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex flex-col">
        <Header />
        <div className="flex flex-1">
            <JobFilterSidebar />
            <main className="flex-1 p-4 md:p-6 lg:p-8">
                <div className="container mx-auto">
                    {children}
                </div>
            </main>
        </div>
        <Footer />
    </div>
  );
}
