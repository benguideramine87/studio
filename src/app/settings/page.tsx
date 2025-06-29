"use client";

import AppShell from "@/components/app-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, Languages, Sun, Moon, User, LogOut, ChevronRight, X, Gem } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { Switch } from "@/components/ui/switch";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SettingsPage() {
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
    router.back();
  };

  const handleLanguageChange = (lang: "arabic" | "english" | "french") => {
    setLanguage(lang);
    router.back();
  }

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <AppShell>
      <main className="w-full p-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <Settings />
                    {t('settings')}
                </div>
                <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label={t('close')}>
                    <X className="h-5 w-5" />
                </Button>
            </CardTitle>
             <CardDescription>
                {t('settings_page_desc', 'Manage your account and preferences.')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-2">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-3">
                <Languages className="h-5 w-5 text-muted-foreground" />
                <label htmlFor="language-select" className="font-medium">{t('choose_language')}</label>
              </div>
              <Select value={language} onValueChange={(value) => handleLanguageChange(value as any)}>
                <SelectTrigger id="language-select" className="w-auto sm:w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="arabic">{t('arabic')}</SelectItem>
                  <SelectItem value="english">{t('english')}</SelectItem>
                  <SelectItem value="french">{t('french')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-3">
                {isDarkMode ? <Sun className="h-5 w-5 text-muted-foreground" /> : <Moon className="h-5 w-5 text-muted-foreground" />}
                <label htmlFor="theme-switch" className="font-medium">{isDarkMode ? t('day_mode') : t('night_mode')}</label>
              </div>
              <Switch
                id="theme-switch"
                checked={isDarkMode}
                onCheckedChange={handleThemeChange}
                aria-label="Toggle theme"
              />
            </div>

            {/* Guest User View */}
            {!user && (
              <Link href="/auth" className="block w-full">
                <div className="flex items-center justify-between rounded-lg border p-4 hover:bg-accent transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">{t('signup')}</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </Link>
            )}

            {/* Logged-in User View */}
            {user && (
              <div className="space-y-2">
                <Link href="/account" className="block w-full">
                  <div className="flex items-center justify-between rounded-lg border p-4 hover:bg-accent transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <User className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">{t('account_settings_link')}</span>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </Link>

                {/* Upgrade Button (for regular users only) */}
                {!user.isPremium && (
                  <Button className="w-full justify-start p-4 text-base">
                    <Gem className="h-5 w-5" />
                    <span>{t('upgrade_account')}</span>
                  </Button>
                )}

                {/* Logout Button (for all logged-in users) */}
                <Button variant="outline" className="w-full justify-start p-4 text-base" onClick={handleLogout}>
                  <LogOut className="h-5 w-5 text-muted-foreground" />
                  <span>{t('logout')}</span>
                </Button>
              </div>
            )}

          </CardContent>
        </Card>
      </main>
    </AppShell>
  );
}
