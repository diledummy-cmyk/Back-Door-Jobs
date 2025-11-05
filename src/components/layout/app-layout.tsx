import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { Building } from 'lucide-react';
import { SidebarNav } from './sidebar-nav';
import { Header } from './header';
import { Footer } from './footer';
import { BackgroundBubbles } from './background-bubbles';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarGroup className="p-0">
             <div className="flex items-center gap-2 p-2">
                <Building className="h-6 w-6 text-primary" />
                <h1 className="text-lg font-semibold tracking-tighter text-foreground group-data-[collapsible=icon]:hidden">
                  BackdoorJobs
                </h1>
              </div>
          </SidebarGroup>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarNav />
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className='flex flex-col'>
        <BackgroundBubbles />
        <Header />
        <main className="flex-1 container py-4 md:py-6">{children}</main>
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}
