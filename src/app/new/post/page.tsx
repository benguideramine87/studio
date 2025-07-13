
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft, Loader2, UploadCloud } from "lucide-react";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import LoginPrompt from "@/components/login-prompt";
import { useToast } from "@/hooks/use-toast";

export default function NewSimplePostPage() {
  const { t } = useLanguage();
  const { user: currentUser } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const postSchema = z.object({
    content: z.string().min(10, { message: t('content_min_length', 10)}),
  });

  const form = useForm<z.infer<typeof postSchema>>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      content: "",
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
          setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  async function onSubmit(values: z.infer<typeof postSchema>) {
    setIsLoading(true);
    try {
      // In a real app, you would save this to your database.
      console.log("Submitting Post to server:", {
        ...values,
        type: 'post', // general post
        image: imagePreview ? 'has_image' : 'no_image',
      });
      
      toast({
        title: t('post_published'),
      });

      // Reset form and navigate away
      form.reset();
      setImagePreview(null);
      if(fileInputRef.current) fileInputRef.current.value = "";
      router.push('/');

    } catch (error) {
        console.error("Post submission failed:", error);
        toast({
            title: t('post_failed_title'),
            description: t('post_failed_desc'),
            variant: 'destructive',
        });
    } finally {
        setIsLoading(false);
    }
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
  
  const fullName = `${currentUser.firstName} ${currentUser.lastName}`;

  return (
    <AppShell>
       <main className="w-full">
            <div className="flex items-center gap-4 border-b p-2 sticky top-0 lg:top-auto bg-card/80 backdrop-blur-sm z-10">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft />
                </Button>
                <h2 className="text-xl font-bold">{t('create_post_title')}</h2>
            </div>
            <div className="p-4">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={currentUser.avatarUrl} />
                                <AvatarFallback>{currentUser.firstName?.charAt(0)}{currentUser.lastName?.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-bold">{fullName}</p>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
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
                            
                            <div 
                                className="border-2 border-dashed border-muted rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    className="hidden" 
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                />
                                {imagePreview ? (
                                    <img src={imagePreview} alt={t('image_preview_alt')} className="max-h-40 mx-auto rounded-md" />
                                ) : (
                                    <div className='text-muted-foreground'>
                                        <UploadCloud className="mx-auto h-12 w-12" />
                                        <p>{t('add_image')}</p>
                                    </div>
                                )}
                            </div>

                            <Button type="submit" className="w-full" disabled={isLoading}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {t('publish')}
                            </Button>
                        </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
      </main>
    </AppShell>
  );
}
