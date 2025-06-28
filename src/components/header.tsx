
"use client"

import Link from "next/link";
import { Search, Bell, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form } from "./ui/form";
import { useForm } from "react-hook-form";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";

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
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <header className={cn(
      "sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-card px-4",
      className
    )}>
      <div className="flex items-center gap-2">
         <svg role="img" aria-label={t('app_name')} className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.5a3.5 3.5 0 0 0-3.5 3.5v.5a8.5 8.5 0 0 0-4.5 7.5c0 1.95 1.05 3.6 2.5 4.5v.5a3.5 3.5 0 0 0 7 0v-.5c1.45-.9 2.5-2.55 2.5-4.5a8.5 8.5 0 0 0-4.5-7.5v-.5A3.5 3.5 0 0 0 12 2.5zM12 4a2 2 0 0 1 2 2v1a.5.5 0 0 0 .5.5 7 7 0 0 1 3.5 6c0 .75-.25 1.45-.65 2.05a.5.5 0 0 0 .15.65L18 16.7a2 2 0 0 1-1.4 3.45.5.5 0 0 0-.5.5v1.05a2 2 0 0 1-4 0v-1.05a.5.5 0 0 0-.5-.5 2 2 0 0 1-1.4-3.45l.5-.5a.5.5 0 0 0 .15-.65c-.4-.6-.65-1.3-.65-2.05a7 7 0 0 1 3.5-6 .5.5 0 0 0 .5-.5V6a2 2 0 0 1 2-2z"/></svg>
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
        <Link href="/settings">
          <Button variant="ghost" size="icon" aria-label={t('settings')}>
            <Settings className="h-6 w-6" />
          </Button>
        </Link>
      </div>
    </header>
  );
}
