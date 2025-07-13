
"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {

  return (
    <div className={cn("text-black dark:text-white", className)} {...props}>
        <Image src="/logo.svg" alt="MY CITY Logo" width={130} height={35} priority />
    </div>
  );
}

export function LogoIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <Image src="/logo.svg" alt="MY CITY Logo" width={40} height={40} priority className={cn(className)} {...props} />
  );
}
