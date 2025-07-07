
"use client";

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Header from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import LeftSidebar from '@/components/left-sidebar';
import RightSidebar from '@/components/right-sidebar';
import { cn } from '@/lib/utils';
import { useState, useEffect, useRef } from 'react';

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();

  if (pathname === '/auth') {
    return <main>{children}</main>;
  }

  // Mobile-only bottom nav
  const showBottomNav = ['/', '/map', '/new', '/account', '/notifications', '/stats', '/rankings'].includes(pathname);

  // Scroll logic for mobile header/nav
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
        const currentScrollY = window.scrollY;
        if (currentScrollY > lastScrollY.current && currentScrollY > 56) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
        lastScrollY.current = currentScrollY;
      } else {
        setIsVisible(true); // Always visible on desktop
      }
    };

    const handleResize = () => controlNavbar();
    window.addEventListener('scroll', controlNavbar);
    window.addEventListener('resize', handleResize);
    controlNavbar();

    return () => {
      window.removeEventListener('scroll', controlNavbar);
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  const headerOffset = isVisible ? '0px' : '-56px';

  return (
    <div style={{'--header-offset': headerOffset} as React.CSSProperties}>
      {/* Mobile-only header and nav */}
      <Header className={cn("lg:hidden", "transition-transform duration-300 ease-in-out", isVisible ? "translate-y-0" : "-translate-y-full")} />
      {showBottomNav && <BottomNav className={cn("lg:hidden", "transition-transform duration-300 ease-in-out", isVisible ? "translate-y-0" : "translate-y-full")}/>}
      
      <div className="flex justify-center">
        <div className="flex w-full max-w-[1400px]">
          {/* Left Sidebar */}
          <nav className="sticky top-0 hidden h-screen w-24 flex-shrink-0 flex-col p-2 lg:flex xl:w-72">
            <LeftSidebar />
          </nav>

          {/* Main Content */}
          <div className="w-full max-w-2xl border-x border-border">
            {children}
          </div>
          
          {/* Right Sidebar */}
          <aside className="sticky top-0 hidden h-screen min-w-[350px] flex-shrink-0 p-4 lg:block">
              <div className='h-full flex flex-col gap-4 py-3'>
                  <RightSidebar />
              </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
