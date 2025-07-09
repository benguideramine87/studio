
"use client"

import * as React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form } from "./ui/form"
import { useForm } from "react-hook-form"
import { useLanguage } from "@/context/language-context"
import { Button } from "./ui/button"

interface SearchDialogProps {
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function SearchDialog({ children, open, onOpenChange }: SearchDialogProps) {
  const form = useForm();
  const { t } = useLanguage();
  
  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {children && (
        <DialogTrigger asChild>
          {children}
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('search_advanced')}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="keywords" className="text-right">
                {t('keywords')}
              </Label>
              <Input id="keywords" placeholder="مثال: حفرة, انقطاع ماء" className="col-span-3" />
            </div>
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
                    <SelectItem value="transportation">{t('transportation')}</SelectItem>
                    <SelectItem value="administrative">{t('administrative')}</SelectItem>
                    <SelectItem value="other">{t('other')}</SelectItem>
                  </SelectContent>
                </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="time-range" className="text-right">
                {t('time_range')}
              </Label>
              <Select>
                  <SelectTrigger id="time-range" className="col-span-3">
                      <SelectValue placeholder={t('time_range')} />
                  </SelectTrigger>
                  <SelectContent>
                      <SelectItem value="day">{t('last_24_hours')}</SelectItem>
                      <SelectItem value="week">{t('last_week')}</SelectItem>
                      <SelectItem value="month">{t('last_month')}</SelectItem>
                      <SelectItem value="3months">{t('last_3_months')}</SelectItem>
                      <SelectItem value="all">{t('all_time')}</SelectItem>
                  </SelectContent>
              </Select>
            </div>
            <Button type="submit">{t('search')}</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
