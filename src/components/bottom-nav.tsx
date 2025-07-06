
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusSquare, User, BarChart3, Map } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/types";
import { useLanguage } from "@/context/language-context";

export default function BottomNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems: NavItem[] = [
    { href: "/", label: t("home"), icon: Home },
    { href: "/map", label: t("map"), icon: Map },
    { href: "/new", label: t("add_post"), icon: PlusSquare },
    { href: "/stats", label: t("statistics"), icon: BarChart3 },
    { href: "/account", label: t("my_account"), icon: User },
  ];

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
              aria-label={item.label}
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
