
"use client";

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Header from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  const isLoggedIn = !!user;

  const showHeader = pathname !== '/account';
  const showBottomNav = ['/', '/new', '/account', '/notifications', '/stats'].includes(pathname);

  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        // Hide if scrolling down past the header height (56px)
        if (window.scrollY > lastScrollY && window.scrollY > 56) { 
          setIsVisible(false);
        } else { // Show if scrolling up
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);
      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, [lastScrollY]);

  if (pathname === '/auth') {
    return <main>{children}</main>;
  }

  // Header height is h-14 which is 56px.
  // We set a CSS variable to be used by child components (like the sticky tabs on the homepage).
  const headerOffset = isVisible ? '0px' : '-56px';

  return (
    <div 
        className="flex min-h-screen flex-col"
        style={{'--header-offset': headerOffset} as React.CSSProperties}
    >
      {showHeader && <Header className={cn(
        "transition-transform duration-300 ease-in-out",
        isVisible ? "translate-y-0" : "-translate-y-full"
      )} />}
      <main className="flex-1 pb-16">{children}</main>
      {showBottomNav && isLoggedIn && <BottomNav className={cn(
        "transition-transform duration-300 ease-in-out",
        isVisible ? "translate-y-0" : "translate-y-full"
      )}/>}
    </div>
  );
}
