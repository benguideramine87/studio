
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { mockSuggestions } from "@/lib/mock-data";
import { Search, Languages, Sun, Moon, User, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "./ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/auth-context";
import Link from 'next/link';
import { useRouter } from "next/navigation";
import SearchDialog from "./search-dialog";
import SearchPopover from "./search-popover";

export default function RightSidebar() {
  const { t, language, setLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSearchDialogOpen, setIsSearchDialogOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = savedTheme === "dark" || (!savedTheme && prefersDark);
    setIsDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const handleThemeChange = () => {
    const newIsDark = !isDarkMode;
    setIsDarkMode(newIsDark);
    localStorage.setItem("theme", newIsDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", newIsDark);
  };
  
  const handleLanguageChange = (lang: string) => {
    setLanguage(lang as 'arabic' | 'english' | 'french');
  }

  const handleLogout = () => {
    logout();
    router.push('/');
  }

  return (
    <>
      <div className="flex w-full items-start gap-2 flex-col">
        <div className="flex items-center w-full gap-2">
            <SearchPopover>
                <Button variant="ghost" size="icon" aria-label="Search">
                    <Search className="h-5 w-5" />
                </Button>
            </SearchPopover>
            <div className="flex items-center gap-1 ml-auto">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label={t('choose_language')}>
                        <Languages className="h-5 w-5" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuRadioGroup value={language} onValueChange={handleLanguageChange}>
                    <DropdownMenuRadioItem value="arabic">{t('arabic')}</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="english">{t('english')}</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="french">{t('french')}</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" onClick={handleThemeChange} aria-label={t(isDarkMode ? 'day_mode' : 'night_mode')}>
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {!user ? (
                <Button variant="ghost" size="icon" asChild aria-label={t('login')}>
                    <Link href="/auth">
                        <User className="h-5 w-5" />
                    </Link>
                </Button>
            ) : (
                <Button variant="ghost" size="icon" onClick={handleLogout} aria-label={t('logout')}>
                    <LogOut className="h-5 w-5" />
                </Button>
            )}
            </div>
        </div>
      </div>
      
      <SearchDialog open={isSearchDialogOpen} onOpenChange={setIsSearchDialogOpen} />

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-normal text-muted-foreground">{t('advertisement')}</CardTitle>
        </CardHeader>
        <CardContent>
            <div 
                className="relative aspect-[300/250] w-full rounded-lg"
                style={{ backgroundColor: 'hsl(var(--accent))' }}
            >
                {/* Image was here, now it's a colored block */}
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('who_to_follow')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
            {mockSuggestions.map((user) => (
            <div key={user.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2 overflow-hidden">
                    <Avatar className="h-10 w-10 flex-shrink-0">
                        <img src={user.avatarUrl} alt={`${user.firstName} ${user.lastName}`} />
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
    </>
  );
}
