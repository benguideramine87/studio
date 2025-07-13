
"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";

export function Logo({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { t } = useLanguage();

  return (
    <div className={cn("text-black dark:text-white", className)} {...props}>
        <span className="font-headline font-bold text-3xl tracking-tight">{t('app_name')}</span>
    </div>
  );
}

export function LogoIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
    const { t } = useLanguage();
    return (
        <div className={cn("text-black dark:text-white", className)} {...props}>
            <span className="font-headline font-bold text-2xl tracking-tight">{t('app_name')}</span>
        </div>
    );
}
