
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, BarChart3, Bell, User, Settings, MoreHorizontal, Sun, Moon, Languages, LogOut, PenSquare } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Switch } from "./ui/switch";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { mockSuggestions } from "@/lib/mock-data";

export default function LeftSidebar() {
  const pathname = usePathname();
  const { t, language, setLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = savedTheme === "dark" || (!savedTheme && prefersDark);
    setIsDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const handleThemeChange = (isDark: boolean) => {
    setIsDarkMode(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", isDark);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const navItems = [
    { href: "/", label: t("home"), icon: Home },
    { href: "/stats", label: t("statistics"), icon: BarChart3 },
    { href: "/notifications", label: t("notifications"), icon: Bell },
    { href: "/account", label: t("my_account"), icon: User },
    { href: "/settings", label: t("settings"), icon: Settings },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex h-32 items-center px-2 xl:px-4">
          <Link href="/">
            <div className="inline-block">
                <h1 className="hidden font-headline text-5xl font-bold text-black dark:text-white xl:block">{t('app_name')}</h1>
                <div className="mt-1 hidden h-1 w-full bg-black dark:bg-white xl:block" />
            </div>
             <div className="flex justify-center xl:hidden">
                <svg role="img" aria-label={t('app_name')} className="h-10 w-10 text-black dark:text-white" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.5a3.5 3.5 0 0 0-3.5 3.5v.5a8.5 8.5 0 0 0-4.5 7.5c0 1.95 1.05 3.6 2.5 4.5v.5a3.5 3.5 0 0 0 7 0v-.5c1.45-.9 2.5-2.55 2.5-4.5a8.5 8.5 0 0 0-4.5-7.5v-.5A3.5 3.5 0 0 0 12 2.5zM12 4a2 2 0 0 1 2 2v1a.5.5 0 0 0 .5.5 7 7 0 0 1 3.5 6c0 .75-.25 1.45-.65 2.05a.5.5 0 0 0 .15.65L18 16.7a2 2 0 0 1-1.4 3.45.5.5 0 0 0-.5.5v1.05a2 2 0 0 1-4 0v-1.05a.5.5 0 0 0-.5-.5 2 2 0 0 1-1.4-3.45l.5-.5a.5.5 0 0 0 .15-.65c-.4-.6-.65-1.3-.65-2.05a7 7 0 0 1 3.5-6 .5.5 0 0 0 .5-.5V6a2 2 0 0 1 2-2z"/></svg>
            </div>
          </Link>
        </div>
        <nav className="flex flex-col items-center gap-2 xl:items-start">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className="block w-full" title={item.label}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className="w-auto justify-center rounded-full p-3 text-xl xl:w-full xl:justify-start xl:px-4 xl:py-3"
                >
                  <item.icon className="h-7 w-7" />
                  <span className="hidden font-bold xl:block">{item.label}</span>
                </Button>
              </Link>
            );
          })}
          {user && (
            <Button
              variant="ghost"
              className="w-auto justify-center rounded-full p-3 text-xl xl:w-full xl:justify-start xl:px-4 xl:py-3"
              onClick={handleLogout}
              title={t('logout')}
            >
              <LogOut className="h-7 w-7" />
              <span className="hidden font-bold xl:block">{t('logout')}</span>
            </Button>
          )}
        </nav>
        <Link href="/new" className="mt-4 block px-2">
          <Button className="w-full rounded-full py-3 text-lg font-bold">
            <PenSquare className="h-7 w-7 xl:hidden" />
            <span className="hidden xl:block">{t('publish')}</span>
          </Button>
        </Link>
        <div className="mt-4 hidden px-2 xl:block">
            <Card>
                <CardHeader className="p-4 pb-2">
                    <CardTitle className="text-base font-bold">{t('who_to_follow')}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 p-4 pt-2">
                    {mockSuggestions.map((user) => (
                    <div key={user.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2 overflow-hidden">
                            <Avatar className="h-10 w-10 flex-shrink-0">
                                <AvatarImage src={user.avatarUrl} alt={`${user.firstName} ${user.lastName}`} />
                                <AvatarFallback>{user.firstName?.charAt(0)}{user.lastName?.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col overflow-hidden">
                                <span className="truncate font-bold text-sm">{user.firstName} {user.lastName}</span>
                                <span className="truncate text-xs text-muted-foreground">{user.handle}</span>
                            </div>
                        </div>
                        <Button size="sm" variant="outline" className="flex-shrink-0">{t('follow')}</Button>
                    </div>
                    ))}
                    <Button variant="link" className="p-0 h-auto justify-start text-sm">{t('show_more')}</Button>
                </CardContent>
            </Card>
        </div>
      </div>

      {user && (
        <div className="p-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-auto w-full justify-center rounded-full p-2 hover:bg-accent xl:justify-between">
                <div className="flex flex-shrink items-center gap-3 overflow-hidden text-start">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatarUrl} alt={`${user.firstName} ${user.lastName}`} />
                    <AvatarFallback>{user.firstName?.charAt(0)}{user.lastName?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="hidden flex-col xl:flex">
                    <span className="truncate font-bold">{user.firstName} {user.lastName}</span>
                    <span className="truncate text-sm text-muted-foreground">{user.handle}</span>
                  </div>
                </div>
                <MoreHorizontal className="hidden h-5 w-5 xl:block" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="top" className="w-64 mb-2">
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <Languages className="mr-2 h-4 w-4" />
                  <span>{t('choose_language')}</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <DropdownMenuRadioGroup value={language} onValueChange={(value) => setLanguage(value as any)}>
                      <DropdownMenuRadioItem value="arabic">{t('arabic')}</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="english">{t('english')}</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="french">{t('french')}</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                {isDarkMode ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
                <span>{isDarkMode ? t('day_mode') : t('night_mode')}</span>
                <Switch
                  className="mr-auto"
                  checked={isDarkMode}
                  onCheckedChange={handleThemeChange}
                  aria-label="Toggle theme"
                />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </div>
  );
}
