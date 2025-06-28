
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Image as ImageIcon, Video, MapPin } from "lucide-react";

import AppShell from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";
import LoginPrompt from "@/components/login-prompt";
import RightSidebar from "@/components/right-sidebar";

export default function NewPostPage() {
  const { t } = useLanguage();
  const { user: currentUser } = useAuth();

  const postSchema = z.object({
    content: z.string().optional(),
    postType: z.enum(["news", "problem", "announcement"], { required_error: t('post_type_required') }),
    problemType: z.string().optional(),
    location: z.string().optional(),
    media: z.any().optional(),
  }).refine(data => {
      if (data.postType === "problem") {
        return !!data.problemType;
      }
      return true;
    }, {
      message: t('problem_type_required_err'),
      path: ["problemType"],
    })
    .refine(data => {
      if (data.postType === "problem") {
        return !!data.location && data.location.trim().length > 0;
      }
      return true;
    }, {
      message: t('location_required_err'),
      path: ["location"],
    });

  const form = useForm<z.infer<typeof postSchema>>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      content: "",
      postType: "news",
    },
  });
  
  const watchedPostType = form.watch("postType");

  function onSubmit(values: z.infer<typeof postSchema>) {
    console.log(values);
    // Handle post submission logic
  }

  if (!currentUser) {
    return (
      <AppShell>
        <LoginPrompt
          title={t('posting_access_denied_title')}
          description={t('posting_access_denied_desc')}
        />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="container mx-auto flex justify-center gap-8">
        <main className="w-full max-w-2xl p-4">
          <Card>
            <CardHeader>
              <CardTitle>{t('create_new_post')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-4">
                  <Avatar>
                      <AvatarImage src={currentUser.avatarUrl} />
                      <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                      <p className="font-bold">{currentUser.name}</p>
                  </div>
              </div>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea placeholder={t('what_happening')} rows={5} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="flex gap-4">
                      <Button variant="outline" type="button"><ImageIcon className="mr-2 h-4 w-4"/> {t('add_image')}</Button>
                      <Button variant="outline" type="button"><Video className="mr-2 h-4 w-4"/> {t('add_video')}</Button>
                  </div>

                  <FormField
                    control={form.control}
                    name="postType"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>{t('post_type')}</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-wrap gap-x-4 gap-y-2"
                          >
                             <FormItem className="flex items-center space-x-2 space-x-reverse">
                              <FormControl>
                                <RadioGroupItem value="announcement" disabled={!currentUser.isPremium} />
                              </FormControl>
                              <FormLabel className={cn("font-normal", !currentUser.isPremium && "cursor-not-allowed opacity-60")}>
                                {t('announcement')}
                                {!currentUser.isPremium && <span className="text-xs text-primary/80 font-medium mx-1">({t('premium_only')})</span>}
                              </FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-2 space-x-reverse">
                              <FormControl>
                                <RadioGroupItem value="news" />
                              </FormControl>
                              <FormLabel className="font-normal">{t('news')}</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-2 space-x-reverse">
                              <FormControl>
                                <RadioGroupItem value="problem" />
                              </FormControl>
                              <FormLabel className="font-normal">{t('problem')}</FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {watchedPostType === "problem" && (
                    <FormField
                      control={form.control}
                      name="problemType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('problem_type')}</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder={t('choose_problem_type')} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="infrastructure">{t('infrastructure')}</SelectItem>
                              <SelectItem value="health">{t('health')}</SelectItem>
                              <SelectItem value="administrative">{t('administrative')}</SelectItem>
                              <SelectItem value="other">{t('other')}</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {t('location_field')}
                          {watchedPostType === 'problem' && (
                            <span className="text-xs text-muted-foreground mx-1">({t('required')})</span>
                          )}
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                              <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                              <Input placeholder={t('location_example')} className="pr-10" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full">{t('publish')}</Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </main>
        <aside className="sticky top-[calc(theme(spacing.14)+1rem)] hidden h-fit w-80 flex-col gap-4 lg:flex">
          <RightSidebar />
        </aside>
      </div>
    </AppShell>
  );
}
