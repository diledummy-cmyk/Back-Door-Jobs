'use client';

import {
  Briefcase,
  Home,
  FileText,
  Sparkles,
  User,
  WandSparkles,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const links = [
  { href: '/', label: 'Job Discovery', icon: Home },
  { href: '/matches', label: 'AI Matches', icon: Sparkles },
  { href: '/scraper', label: 'AI Scraper', icon: WandSparkles },
  { href: '/applications', label: 'My Applications', icon: FileText },
  { href: '/profile', label: 'My Profile', icon: User },
  { href: '/employer', label: 'Employer Portal', icon: Briefcase },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <Link href={link.href} passHref legacyBehavior>
            <SidebarMenuButton
              asChild
              isActive={pathname === link.href}
              tooltip={{ children: link.label }}
            >
              <a>
                <link.icon />
                <span>{link.label}</span>
              </a>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
