
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusSquare, User, Map, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/types";
import { useLanguage } from "@/context/language-context";

export default function BottomNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems: Omit<NavItem, 'label'>[] = [
    { href: "/", icon: Home },
    { href: "/map", icon: Map },
    { href: "/new/post", icon: PlusSquare },
    { href: "/stats", icon: BarChart3 },
    { href: "/account", icon: User },
  ];

  const labels: Record<string, string> = {
    "/": t("home"),
    "/map": t("map"),
    "/new/post": t("add_post"),
    "/stats": t("statistics"),
    "/account": t("my_account"),
  };


  return (
    <nav className={cn(
      "fixed bottom-0 z-10 w-full border-t bg-card",
      className
    )}>
      <div className="mx-auto grid h-16 max-w-md grid-cols-5 items-center justify-items-center px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={labels[item.href]}
              className={cn(
                "rounded-md p-2 transition-colors",
                isActive
                  ? "text-primary"
                  : "text-black dark:text-white"
              )}
            >
              <item.icon className="h-7 w-7" />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
