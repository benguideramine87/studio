"use client";

import { cn } from "@/lib/utils";

export function Logo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 235 50"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-black dark:text-white", className)}
      {...props}
    >
      <text
        x="0"
        y="40"
        fontFamily="'Libre Baskerville', serif"
        fontSize="40"
        fontWeight="700"
        fill="currentColor"
      >
        MY CITY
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
            fontFamily="'Libre Baskerville', serif"
            fontSize="24"
            fontWeight="700"
            fill="currentColor"
        >
            MC
        </text>
    </svg>
  );
}
