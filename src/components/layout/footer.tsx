import Link from 'next/link';
import { Building, Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-card text-card-foreground mt-auto">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-2 items-start">
            <Link href="/" className="flex items-center gap-2 mb-2">
              <Building className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold tracking-tighter">
                BackdoorJobs
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Discover hidden job opportunities in Pakistan's tech industry.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Candidates</h4>
            <ul className="space-y-1">
              <li><Link href="/" className="text-sm text-muted-foreground hover:text-foreground">Job Discovery</Link></li>
              <li><Link href="/matches" className="text-sm text-muted-foreground hover:text-foreground">AI Matches</Link></li>
              <li><Link href="/saved" className="text-sm text-muted-foreground hover:text-foreground">Saved Jobs</Link></li>
              <li><Link href="/profile" className="text-sm text-muted-foreground hover:text-foreground">My Profile</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Employers</h4>
            <ul className="space-y-1">
              <li><Link href="/employer" className="text-sm text-muted-foreground hover:text-foreground">Employer Portal</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Company</h4>
            <ul className="space-y-1">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">About Us</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} BackdoorJobs. All rights reserved.</p>
            <div className="flex items-center gap-4">
                <Link href="#" className="text-muted-foreground hover:text-foreground"><Github className="h-5 w-5" /></Link>
                <Link href="#" className="text-muted-foreground hover:text-foreground"><Twitter className="h-5 w-5" /></Link>
                <Link href="#" className="text-muted-foreground hover:text-foreground"><Linkedin className="h-5 w-5" /></Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
