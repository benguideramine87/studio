
"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";

export function Logo({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { t } = useLanguage();
  const appName = t('app_name');

  return (
    <div className={cn("text-black dark:text-white", className)} {...props}>
        <span className="font-headline font-bold text-3xl tracking-tighter">{appName}</span>
    </div>
  );
}


export function LogoIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  const { t } = useLanguage();
  const appName = t('app_name');
  const iconText = appName.split(' ').map(word => word[0]).join('');

  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-black dark:text-white", className)}
      {...props}
    >
        <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif"
            fontSize="24"
            fontWeight="bold"
            fill="currentColor"
        >
            {iconText}
        </text>
    </svg>
  );
}