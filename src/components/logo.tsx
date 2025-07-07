"use client";

import { cn } from "@/lib/utils";

export function Logo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 295 50"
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
      <g transform="translate(240, 0)">
        <circle cx="25" cy="25" r="22" stroke="currentColor" strokeWidth="3" fill="none" />
        <circle cx="25" cy="25" r="11" stroke="currentColor" strokeWidth="3" fill="none" />
        <line x1="25" y1="0" x2="25" y2="8" stroke="currentColor" strokeWidth="3" />
        <line x1="25" y1="42" x2="25" y2="50" stroke="currentColor" strokeWidth="3" />
        <line x1="0" y1="25" x2="8" y2="25" stroke="currentColor" strokeWidth="3" />
        <line x1="42" y1="25" x2="50" y2="25" stroke="currentColor" strokeWidth="3" />
        <circle cx="25" cy="25" r="3" fill="currentColor" />
      </g>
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
        <circle cx="25" cy="25" r="22" stroke="currentColor" strokeWidth="3" />
        <circle cx="25" cy="25" r="11" stroke="currentColor" strokeWidth="3" />
        <line x1="25" y1="0" x2="25" y2="8" stroke="currentColor" strokeWidth="3" />
        <line x1="25" y1="42" x2="25" y2="50" stroke="currentColor" strokeWidth="3" />
        <line x1="0" y1="25" x2="8" y2="25" stroke="currentColor" strokeWidth="3" />
        <line x1="42" y1="25" x2="50" y2="25" stroke="currentColor" strokeWidth="3" />
        <circle cx="25" cy="25" r="3" fill="currentColor" />
    </svg>
  );
}
