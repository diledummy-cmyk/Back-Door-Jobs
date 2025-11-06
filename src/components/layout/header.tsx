'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Building, LogOut, User as UserIcon } from 'lucide-react';
import { signOut } from 'firebase/auth';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth, useUser } from '@/firebase';
import { ThemeToggle } from '@/components/theme-toggle';
import { HorizontalNav } from './sidebar-nav';

export function Header() {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();


  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  return (
    <header className="flex h-20 items-center gap-4 px-4 md:px-6 sticky top-0 z-50 backdrop-blur-xl bg-white/95 transition-all duration-300 shadow-sm" style={{ borderBottom: '1px solid #E2E8F0' }}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-md">
          <Building className="h-6 w-6 text-white" />
        </div>
        <Link href="/" className="text-2xl font-black text-gray-800 hover:text-blue-600 transition-colors">
          BackDoorJobs.pk
        </Link>
      </div>
      
      <div className="mx-auto">
        <HorizontalNav />
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        
        {isUserLoading ? (
            <div className="h-9 w-9 rounded-full bg-muted animate-pulse" />
        ) : user ? (
          <>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'User'} />
                    <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 glass-card border-0">
                <DropdownMenuLabel className="font-bold text-lg">My Account</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gradient-to-r from-blue-500/20 to-purple-500/20" />
                <DropdownMenuItem asChild className="hover:bg-blue-500/10">
                  <Link href="/profile"><UserIcon className="mr-2 text-blue-500" />Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="hover:bg-purple-500/10">Settings</DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gradient-to-r from-blue-500/20 to-purple-500/20" />
                <DropdownMenuItem onClick={handleLogout} className="hover:bg-red-500/10 text-red-600">
                  <LogOut className="mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
           <DropdownMenu>
              <DropdownMenuTrigger asChild>
                 <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback><UserIcon /></AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 glass-card border-0">
                <DropdownMenuItem asChild className="hover:bg-blue-500/10">
                  <Link href="/login" className="font-semibold">Login</Link>
                </DropdownMenuItem>
                 <DropdownMenuItem asChild className="hover:bg-purple-500/10">
                  <Link href="/login" className="font-semibold">Register</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        )}
      </div>
    </header>
  );
}
