'use client';

import {
  Briefcase,
  Home,
  FileText,
  Sparkles,
  User,
  WandSparkles,
  LogIn,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/firebase';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const links = [
  { href: '/', label: 'Job Discovery', icon: Home, auth: false },
  { href: '/matches', label: 'AI Matches', icon: Sparkles, auth: true },
  { href: '/scraper', label: 'AI Scraper', icon: WandSparkles, auth: false },
  { href: '/applications', label: 'My Applications', icon: FileText, auth: true },
  { href: '/profile', label: 'My Profile', icon: User, auth: true },
  { href: '/employer', label: 'Employer Portal', icon: Briefcase, auth: false },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();

  const navLinks = links.filter(link => !link.auth || (link.auth && user));

  return (
    <SidebarMenu>
      {isUserLoading ? (
        <>
            <div className="h-8 w-full rounded-md bg-muted animate-pulse" />
            <div className="h-8 w-full rounded-md bg-muted animate-pulse" />
            <div className="h-8 w-full rounded-md bg-muted animate-pulse" />
        </>
      ) : (
        <>
        {navLinks.map((link) => (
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
         {!user && (
            <SidebarMenuItem>
                 <Link href="/login" passHref legacyBehavior>
                    <SidebarMenuButton
                        asChild
                        isActive={pathname === '/login'}
                        tooltip={{ children: 'Login' }}
                    >
                        <a>
                            <LogIn />
                            <span>Login</span>
                        </a>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
         )}
        </>
      )}
    </SidebarMenu>
  );
}

    