'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';

const mainLinks = [
  { href: '/', label: 'Job Discover'},
  { href: '/advanced-search', label: 'Advanced Search'},
  { href: '/profile', label: 'Profile Builder'},
  { href: '/saved', label: 'Saved'},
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
            "text-sm font-semibold transition-all px-3 py-2 rounded-lg",
            pathname === link.href 
              ? "text-blue-600 bg-blue-50" 
              : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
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
      {secondaryLinks.map(renderLink)}
    </nav>
  );
}
