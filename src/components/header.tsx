"use client"

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Bell, Settings, X, Languages, User, Moon, Sun, LogOut } from "lucide-react";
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

function SearchDialog() {
  const form = useForm();
  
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
          <DialogTitle>بحث متقدم</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="country" className="text-right">
                الدولة
              </Label>
              <Input id="country" placeholder="مثال: السعودية" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="city" className="text-right">
                المدينة
              </Label>
              <Input id="city" placeholder="مثال: الرياض" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="report-type" className="text-right">
                نوع التقرير
              </Label>
               <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="اختر نوع" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="infrastructure">بنية تحتية</SelectItem>
                    <SelectItem value="health">خدمات صحية</SelectItem>
                    <SelectItem value="municipal">خدمات بلدية</SelectItem>
                    <SelectItem value="administrative">خدمات ادارية</SelectItem>
                    <SelectItem value="news">أخبار</SelectItem>
                  </SelectContent>
                </Select>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="keywords" className="text-right">
                كلمات مفتاحية
              </Label>
              <Input id="keywords" placeholder="مثال: حفرة, انقطاع ماء" className="col-span-3" />
            </div>
            <Button type="submit">بحث</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export default function Header({ className }: { className?: string }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState("arabic");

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

  return (
    <header className={cn(
      "sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-md",
      className
    )}>
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold text-primary">Mawtini Radar</h1>
      </div>
      <div className="flex items-center gap-2">
        <SearchDialog />
        <Link href="/notifications">
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-6 w-6" />
          </Button>
        </Link>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Settings">
                    <Settings className="h-6 w-6" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>الإعدادات</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                        <Languages />
                        <span>اختيار اللغة</span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                        <DropdownMenuSubContent>
                             <DropdownMenuRadioGroup value={language} onValueChange={setLanguage}>
                                <DropdownMenuRadioItem value="arabic">العربية</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="english">English</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="french">Français</DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                        </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                </DropdownMenuSub>
                <DropdownMenuItem asChild>
                    <Link href="/account">
                        <User />
                        <span>إعدادات الحساب</span>
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    {isDarkMode ? <Sun /> : <Moon />}
                    <span>{isDarkMode ? "الوضع النهاري" : "الوضع الليلي"}</span>
                    <Switch
                        className="mr-auto"
                        checked={isDarkMode}
                        onCheckedChange={handleThemeChange}
                        aria-label="Toggle theme"
                    />
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <LogOut />
                    <span>تسجيل الخروج</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
