
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusSquare, User, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/types";
import { useLanguage } from "@/context/language-context";

export default function BottomNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems: NavItem[] = [
    { href: "/", label: t("home"), icon: Home },
    { href: "/stats", label: t("statistics"), icon: BarChart3 },
    { href: "/new", label: t("add_post"), icon: PlusSquare },
    { href: "/account", label: t("my_account"), icon: User },
  ];

  return (
    <nav className={cn(
      "fixed bottom-0 z-10 w-full border-t bg-card",
      className
    )}>
      <div className="mx-auto flex h-16 max-w-md items-center justify-around px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className={cn(
                "flex flex-col items-center gap-1 rounded-md p-2 text-xs font-medium transition-colors sm:p-3 sm:text-sm",
                isActive
                  ? "text-primary"
                  : "text-black/60 dark:text-neutral-400"
              )}
            >
              <item.icon className="h-6 w-6 sm:h-7 sm:w-7" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
