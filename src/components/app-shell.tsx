
"use client";

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Header from '@/components/header';
import BottomNav from '@/components/bottom-nav';

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const showHeader = pathname !== '/account';
  const showBottomNav = ['/', '/new', '/account', '/notifications'].includes(pathname);

  // Simple auth check simulation
  const isLoggedIn = true; 

  if (pathname === '/auth') {
    return <main>{children}</main>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      {showHeader && <Header />}
      <main className="flex-1 pb-16">{children}</main>
      {showBottomNav && isLoggedIn && <BottomNav />}
    </div>
  );
}
