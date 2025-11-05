import { Header } from './header';
import { Footer } from './footer';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex flex-col">
        <Header />
        {children}
        <Footer />
    </div>
  );
}
