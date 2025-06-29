"use client"

import Link from "next/link";
import { Search, Bell, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";
import SearchPopover from "@/components/search-popover";

export default function Header({ className }: { className?: string }) {
  const { t } = useLanguage();

  return (
    <header className={cn(
      "sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-card px-4",
      className
    )}>
      <Link href="/" className="font-headline text-2xl font-bold text-foreground">
        {t('app_name')}
      </Link>
      <div className="flex items-center gap-2">
        <SearchPopover>
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search className="h-6 w-6" />
          </Button>
        </SearchPopover>
        <Link href="/notifications">
          <Button variant="ghost" size="icon" aria-label={t('notifications')}>
              <Bell className="h-6 w-6" />
          </Button>
        </Link>
        <Link href="/settings">
          <Button variant="ghost" size="icon" aria-label={t('settings')}>
            <Settings className="h-6 w-6" />
          </Button>
        </Link>
      </div>
    </header>
  );
}
