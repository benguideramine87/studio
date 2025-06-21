
"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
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
import { mockUser } from "@/lib/mock-data";

const postSchema = z.object({
  content: z.string().min(10, { message: "الرجاء كتابة وصف لا يقل عن 10 أحرف." }),
  postType: z.enum(["news", "problem"], { required_error: "الرجاء اختيار نوع المنشور." }),
  problemType: z.string().optional(),
  location: z.string().optional(),
  media: z.any().optional(),
}).refine(data => {
    if (data.postType === "problem") {
      return !!data.problemType;
    }
    return true;
  }, {
    message: "نوع المشكل إجباري.",
    path: ["problemType"],
  })
  .refine(data => {
    if (data.postType === "problem") {
      return !!data.location && data.location.length > 0;
    }
    return true;
  }, {
    message: "تحديد المكان إجباري.",
    path: ["location"],
  });

export default function NewPostPage() {
  const [postType, setPostType] = useState<"news" | "problem">("news");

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

  return (
    <AppShell>
      <div className="container mx-auto max-w-2xl p-4">
        <Card>
          <CardHeader>
            <CardTitle>إنشاء منشور جديد</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 mb-4">
                <Avatar>
                    <AvatarImage src={mockUser.avatarUrl} />
                    <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-bold">{mockUser.name}</p>
                    <p className="text-sm text-muted-foreground">{mockUser.handle}</p>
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
                        <Textarea placeholder="ما الذي يحدث؟" rows={5} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex gap-4">
                    <Button variant="outline" type="button"><ImageIcon className="mr-2 h-4 w-4"/> إضافة صورة</Button>
                    <Button variant="outline" type="button"><Video className="mr-2 h-4 w-4"/> إضافة فيديو</Button>
                </div>

                <FormField
                  control={form.control}
                  name="postType"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>نوع المنشور</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex space-x-4 space-x-reverse"
                        >
                          <FormItem className="flex items-center space-x-2 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value="news" />
                            </FormControl>
                            <FormLabel className="font-normal">أخبار</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-x-reverse">
                            <FormControl>
                              <RadioGroupItem value="problem" />
                            </FormControl>
                            <FormLabel className="font-normal">مشكلة</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {watchedPostType === "problem" && (
                  <>
                    <FormField
                      control={form.control}
                      name="problemType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>نوع المشكلة (إجباري)</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="اختر نوع المشكلة" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="infrastructure">بنية تحتية</SelectItem>
                              <SelectItem value="health">خدمات صحية</SelectItem>
                              <SelectItem value="municipal">خدمات بلدية</SelectItem>
                              <SelectItem value="administrative">خدمات ادارية</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>الموقع (إجباري)</FormLabel>
                          <FormControl>
                            <div className="relative">
                                <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="مثال: الرياض, حي الملز" className="pr-10" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}

                <Button type="submit" className="w-full">نشر</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
