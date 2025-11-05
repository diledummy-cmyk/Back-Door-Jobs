'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';

const mainLinks = [
  { href: '/', label: 'Home'},
  { href: '/', label: 'Job Discover'},
  { href: '/advanced-search', label: 'Advanced Search'},
];

const userLinks = [
    { href: '/profile', label: 'Saved'},
    { href: '/applications', label: 'Applied'},
];

const secondaryLinks = [
    { href: '#', label: 'Contact'},
];


export function HorizontalNav() {
  const pathname = usePathname();
  const { user } = useUser();

  const renderLink = (link: {href: string, label: string}) => (
     <Link
        key={link.href + link.label}
        href={link.href}
        className={cn(
            "text-sm font-medium transition-colors hover:text-primary",
            pathname === link.href ? "text-primary" : "text-muted-foreground"
        )}
        >
        {link.label}
    </Link>
  )

  return (
    <nav
      className="hidden md:flex items-center gap-6"
    >
      {mainLinks.map(renderLink)}
      {user && userLinks.map(renderLink)}
      {secondaryLinks.map(renderLink)}
    </nav>
  );
}
