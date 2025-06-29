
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
                    <SelectItem value="notification">{t('notification')}</SelectItem>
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

  return (
    <header className={cn(
      "sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-card px-4",
      className
    )}>
      <Link href="/" className="text-xl font-bold text-primary">
        {t('app_name')}
      </Link>
      <div className="flex items-center gap-2">
        <SearchDialog />
        <Link href="/notifications">
          <Button variant="ghost" size="icon" aria-label={t('notifications')}>
              <Bell className="h-6 w-6" />
          </Button>
        </Link>
        <Link href="/settings">
          <Button variant="ghost" size="icon" aria-label={t('settings')}>
            <Settings className="h-6 w-6" />
          </Button>
        </Link>
      </div>
    </header>
  );
}
