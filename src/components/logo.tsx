
"use client";

import { cn } from "@/lib/utils";

export function Logo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 150 110"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-black dark:text-white", className)}
      {...props}
    >
        <text
            x="0"
            y="28"
            fontFamily="Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif"
            fontSize="28"
            fontWeight="bold"
            fill="currentColor"
        >
            MY
        </text>
        <text
            x="0"
            y="105"
            fontFamily="Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif"
            fontSize="72"
            fontWeight="bold"
            fill="currentColor"
        >
            CITY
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
