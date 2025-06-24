
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusSquare, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/types";
import { useLanguage } from "@/context/language-context";

export default function BottomNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems: NavItem[] = [
    { href: "/", label: t("home"), icon: Home },
    { href: "/new", label: t("add_post"), icon: PlusSquare },
    { href: "/account", label: t("my_account"), icon: User },
  ];

  return (
    <nav className={cn(
      "fixed bottom-0 z-10 w-full border-t bg-background/80 backdrop-blur-md",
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
                "flex flex-col items-center rounded-md p-3 text-sm font-medium transition-colors",
                isActive
                  ? "text-primary"
                  : "text-black/60 dark:text-neutral-400 hover:text-primary"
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
