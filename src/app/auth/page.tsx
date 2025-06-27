
"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";

function SocialButtons() {
    const { t } = useLanguage();
    return (
        <>
            <div className="grid grid-cols-2 gap-4">
                <Button variant="outline">{t('facebook')}</Button>
                <Button variant="outline">{t('google')}</Button>
            </div>
            <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">{t('or_continue_with')}</span>
                </div>
            </div>
        </>
    );
}


function LoginForm() {
  const { t } = useLanguage();
  const { login } = useAuth();
  const router = useRouter();
  
  const loginSchema = z.object({
    email: z.string().email({ message: t('invalid_email') }),
    password: z.string().min(1, { message: t('password_required') }),
  });

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: z.infer<typeof loginSchema>) {
    console.log(values);
    // Handle login logic here
    login();
    router.push('/');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <SocialButtons />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('email')}</FormLabel>
              <FormControl>
                <Input placeholder="name@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('password')}</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">{t('login')}</Button>
        <div className="text-center text-sm">
            <Link href="#" className="underline">
                {t('forgot_password')}
            </Link>
        </div>
      </form>
    </Form>
  );
}

function RegisterForm() {
  const { t } = useLanguage();
  const { login } = useAuth();
  const router = useRouter();
  
  const registerSchema = z.object({
    email: z.string().email({ message: t('invalid_email') }),
    password: z.string().min(8, { message: t('password_min_length', 8) }),
    confirmPassword: z.string(),
  }).refine((data) => data.password === data.confirmPassword, {
    message: t('passwords_no_match'),
    path: ["confirmPassword"],
  });

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: "", password: "", confirmPassword: "" },
  });

   function onSubmit(values: z.infer<typeof registerSchema>) {
    console.log(values);
    // Handle register logic here
    login();
    router.push('/');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <SocialButtons />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('email')}</FormLabel>
              <FormControl>
                <Input placeholder="name@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('password')}</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('confirm_password')}</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">{t('create_account')}</Button>
      </form>
    </Form>
  );
}


export default function AuthPage() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
         <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-primary">{t('app_name')}</h1>
            <p className="text-muted-foreground">{t('welcome_message')}</p>
        </div>
        <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">{t('login')}</TabsTrigger>
                <TabsTrigger value="register">{t('register')}</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
                <Card>
                    <CardContent className="pt-6">
                        <LoginForm />
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="register">
                <Card>
                    <CardContent className="pt-6">
                        <RegisterForm />
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
        <p className="mt-4 px-8 text-center text-xs text-muted-foreground">
            {t('terms_agreement_prefix')}{" "}
            <Link href="#" className="underline underline-offset-4 hover:text-primary">
                {t('terms_of_service')}
            </Link>{" "}
            {t('and')}{" "}
            <Link href="#" className="underline underline-offset-4 hover:text-primary">
                {t('privacy_policy')}
            </Link>
            .
        </p>
      </div>
    </div>
  );
}
