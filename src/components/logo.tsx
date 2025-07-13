
"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";

export function Logo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  const { t } = useLanguage();
  const appName = t('app_name');

  // Adjust viewBox based on text length for better fitting
  const viewBoxWidth = appName.length > 8 ? 180 : 150;

  return (
    <svg
      viewBox={`0 0 ${viewBoxWidth} 40`}
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-black dark:text-white", className)}
      {...props}
    >
      <text
        x="0"
        y="32"
        fontFamily="Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif"
        fontSize="32"
        fontWeight="bold"
        fill="currentColor"
        textAnchor="start"
      >
        {appName}
      </text>
    </svg>
  );
}


export function LogoIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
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
            MC
        </text>
    </svg>
  );
}
