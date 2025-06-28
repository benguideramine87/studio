
"use client"

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Bell, Settings, X, Languages, User, Moon, Sun, LogOut, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form } from "./ui/form";
import { useForm } from "react-hook-form";
import { cn } from "@/lib/utils";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";

function SearchDialog() {
  const form = useForm();
  const { t } = useLanguage();
  
  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Search">
          <Search className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('search_advanced')}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="country" className="text-right">
                {t('country')}
              </Label>
              <Input id="country" placeholder="مثال: السعودية" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="city" className="text-right">
                {t('city')}
              </Label>
              <Input id="city" placeholder="مثال: الرياض" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="report-type" className="text-right">
                {t('report_type')}
              </Label>
               <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder={t('choose_problem_type')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="announcement">{t('announcement')}</SelectItem>
                    <SelectItem value="news">{t('news')}</SelectItem>
                    <SelectItem value="problem">{t('problem')}</SelectItem>
                    <SelectItem value="infrastructure">{t('infrastructure')}</SelectItem>
                    <SelectItem value="health">{t('health')}</SelectItem>
                    <SelectItem value="administrative">{t('administrative')}</SelectItem>
                    <SelectItem value="other">{t('other')}</SelectItem>
                  </SelectContent>
                </Select>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="keywords" className="text-right">
                {t('keywords')}
              </Label>
              <Input id="keywords" placeholder="مثال: حفرة, انقطاع ماء" className="col-span-3" />
            </div>
            <Button type="submit">{t('search')}</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export default function Header({ className }: { className?: string }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.classList.add('dark');
        setIsDarkMode(true);
    } else {
        document.documentElement.classList.remove('dark');
        setIsDarkMode(false);
    }
  }, []);

  const handleThemeChange = (isDark: boolean) => {
    setIsDarkMode(isDark);
    if (isDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className={cn(
      "sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-card px-4",
      className
    )}>
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold text-primary">{t('app_name')}</h1>
      </div>
      <div className="flex items-center gap-2">
        <SearchDialog />
        {user && (
            <Link href="/notifications">
            <Button variant="ghost" size="icon" aria-label={t('notifications')}>
                <Bell className="h-6 w-6" />
            </Button>
            </Link>
        )}
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={t('settings')}>
                    <Settings className="h-6 w-6" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>{t('settings')}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                        <Languages />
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
                    {isDarkMode ? <Sun /> : <Moon />}
                    <span>{isDarkMode ? t('day_mode') : t('night_mode')}</span>
                    <Switch
                        className="mr-auto"
                        checked={isDarkMode}
                        onCheckedChange={handleThemeChange}
                        aria-label="Toggle theme"
                    />
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {user ? (
                    <>
                    <DropdownMenuItem asChild>
                        <Link href="/account">
                            <User />
                            <span>{t('account_settings_link')}</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout}>
                        <LogOut />
                        <span>{t('logout')}</span>
                    </DropdownMenuItem>
                    </>
                ) : (
                    <DropdownMenuItem asChild>
                        <Link href="/auth">
                            <LogIn />
                            <span>{t('login')}</span>
                        </Link>
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
