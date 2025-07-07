
"use client"

import Link from "next/link";
import { Search, Bell, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";
import SearchPopover from "@/components/search-popover";
import { Logo } from "./logo";

export default function Header({ className }: { className?: string }) {
  const { t } = useLanguage();

  return (
    <header className={cn(
      "sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-card px-4",
      className
    )}>
      <Link href="/">
        <Logo className="h-8 w-auto" />
      </Link>
      <div className="flex items-center gap-2">
        <SearchPopover>
          <Button variant="ghost" size="icon" aria-label="Search" className="text-black dark:text-white">
            <Search className="h-6 w-6" />
          </Button>
        </SearchPopover>
        <Button variant="ghost" size="icon" aria-label={t('notifications')} className="text-black dark:text-white" asChild>
          <Link href="/notifications">
              <Bell className="h-6 w-6" />
          </Link>
        </Button>
        <Button variant="ghost" size="icon" aria-label={t('settings')} className="text-black dark:text-white" asChild>
          <Link href="/settings">
            <Settings className="h-6 w-6" />
          </Link>
        </Button>
      </div>
    </header>
  );
}
