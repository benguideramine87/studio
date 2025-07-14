
"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { CalendarIcon, Home, Briefcase } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format, subYears } from "date-fns";
import { countries } from "@/lib/countries";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { tunisiaDivisions } from "@/lib/tunisia-divisions";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";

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
  const { t, language } = useLanguage();
  const { login } = useAuth();
  const router = useRouter();
  
  const locationSchema = z.object({
      country: z.string({ required_error: t('country_required') }),
      governorate: z.string().optional(),
      delegation: z.string().optional(),
      sector: z.string().optional(),
      city: z.string().optional(),
  }).refine(data => {
      if(data.country === 'TN') {
        return !!data.governorate && !!data.delegation && !!data.sector;
      }
      return true;
  }, {
      message: t('location_required_err'),
      path: ["sector"],
  }).refine(data => {
      if(data.country && data.country !== 'TN') {
        return !!data.city && data.city.trim().length > 0;
      }
      return true;
  }, {
      message: t('city_required'),
      path: ["city"],
  });

  const registerSchema = z.object({
    firstName: z.string().min(1, { message: t('firstName_required') }),
    lastName: z.string().min(1, { message: t('lastName_required') }),
    handle: z.string().min(3, { message: t('handle_min_length', 3) }).regex(/^@?([a-zA-Z0-9_])+$/, { message: t('handle_invalid') }),
    birthDate: z.date({ required_error: t('birthDate_required') }),
    homeLocation: locationSchema,
    workLocation: locationSchema.optional(),
    email: z.string().email({ message: t('invalid_email') }),
    password: z.string().min(8, { message: t('password_min_length', 8) }),
    confirmPassword: z.string(),
  }).refine((data) => data.password === data.confirmPassword, {
    message: t('passwords_no_match'),
    path: ["confirmPassword"],
  }).refine((data) => {
    if (!data.birthDate) return true;
    return data.birthDate <= subYears(new Date(), 18);
  }, {
    message: t('age_restriction_error'),
    path: ["birthDate"],
  });


  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      handle: "",
      homeLocation: { country: undefined, city: ""},
      workLocation: { country: undefined, city: ""},
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const watchedHomeCountry = form.watch("homeLocation.country");
  const watchedHomeGovernorate = form.watch("homeLocation.governorate");
  const homeDelegations = watchedHomeGovernorate ? tunisiaDivisions.find(g => g.name === watchedHomeGovernorate)?.delegations : [];
  const watchedHomeDelegation = form.watch("homeLocation.delegation");
  const homeSectors = (watchedHomeGovernorate && watchedHomeDelegation && homeDelegations) ? homeDelegations.find(d => d.name === watchedHomeDelegation)?.sectors : [];
  
  const watchedWorkCountry = form.watch("workLocation.country");
  const watchedWorkGovernorate = form.watch("workLocation.governorate");
  const workDelegations = watchedWorkGovernorate ? tunisiaDivisions.find(g => g.name === watchedWorkGovernorate)?.delegations : [];
  const watchedWorkDelegation = form.watch("workLocation.delegation");
  const workSectors = (watchedWorkGovernorate && watchedWorkDelegation && workDelegations) ? workDelegations.find(d => d.name === watchedWorkDelegation)?.sectors : [];


   function onSubmit(values: z.infer<typeof registerSchema>) {
    // If work country is not set, remove the whole workLocation object
    if (!values.workLocation?.country) {
        delete values.workLocation;
    }
    console.log(values);
    // Handle register logic here
    login();
    router.push('/');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <SocialButtons />
        <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('firstName')}</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('lastName')}</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        <FormField
          control={form.control}
          name="handle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('handle')}</FormLabel>
              <FormControl>
                <Input placeholder="@username" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="birthDate"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>{t('birthDate')}</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>{t('select_date')}</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date > new Date() || date < new Date("1900-01-01")
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {/* Home Location */}
        <div className="space-y-4 rounded-md border p-4">
          <FormLabel className="flex items-center gap-2 font-semibold">
            <Home className="h-5 w-5"/>
            {t('home_address')}
          </FormLabel>
          <FormField
            control={form.control}
            name="homeLocation.country"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('country')}</FormLabel>
                <Select onValueChange={(value) => {
                  field.onChange(value);
                  form.resetField('homeLocation.governorate');
                  form.resetField('homeLocation.delegation');
                  form.resetField('homeLocation.sector');
                  form.resetField('homeLocation.city');
                }} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={t('country_placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                      {countries.map(c => <SelectItem key={c.value} value={c.value}>{t(c.labelKey)}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {watchedHomeCountry === 'TN' ? (
            <>
              <FormField
                control={form.control}
                name="homeLocation.governorate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('governorate')}</FormLabel>
                    <Select onValueChange={(value) => {
                        field.onChange(value);
                        form.resetField('homeLocation.delegation');
                        form.resetField('homeLocation.sector');
                    }} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('select_governorate')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {tunisiaDivisions.map(g => <SelectItem key={g.name} value={g.name}>{g.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="homeLocation.delegation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('delegation')}</FormLabel>
                    <Select onValueChange={(value) => {
                      field.onChange(value);
                      form.resetField('homeLocation.sector');
                    }} defaultValue={field.value} disabled={!watchedHomeGovernorate}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('select_delegation')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {homeDelegations?.map(d => <SelectItem key={d.name} value={d.name}>{d.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="homeLocation.sector"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('sector')}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!watchedHomeDelegation}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('select_sector')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {homeSectors?.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </>
          ) : (
            <FormField
              control={form.control}
              name="homeLocation.city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('city')}</FormLabel>
                  <FormControl>
                    <Input {...field} disabled={!watchedHomeCountry}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>


        {/* Work Location */}
         <div className="space-y-4 rounded-md border p-4">
          <FormLabel className="flex items-center gap-2 font-semibold">
            <Briefcase className="h-5 w-5"/>
            {t('work_address')} ({t('optional')})
          </FormLabel>
          <FormField
            control={form.control}
            name="workLocation.country"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('country')}</FormLabel>
                <Select onValueChange={(value) => {
                  field.onChange(value);
                  form.resetField('workLocation.governorate');
                  form.resetField('workLocation.delegation');
                  form.resetField('workLocation.sector');
                  form.resetField('workLocation.city');
                }} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={t('country_placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                      {countries.map(c => <SelectItem key={c.value} value={c.value}>{t(c.labelKey)}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {watchedWorkCountry === 'TN' ? (
            <>
              <FormField
                control={form.control}
                name="workLocation.governorate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('governorate')}</FormLabel>
                    <Select onValueChange={(value) => {
                        field.onChange(value);
                        form.resetField('workLocation.delegation');
                        form.resetField('workLocation.sector');
                    }} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('select_governorate')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {tunisiaDivisions.map(g => <SelectItem key={g.name} value={g.name}>{g.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="workLocation.delegation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('delegation')}</FormLabel>
                    <Select onValueChange={(value) => {
                      field.onChange(value);
                      form.resetField('workLocation.sector');
                    }} defaultValue={field.value} disabled={!watchedWorkGovernorate}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('select_delegation')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {workDelegations?.map(d => <SelectItem key={d.name} value={d.name}>{d.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="workLocation.sector"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('sector')}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!watchedWorkDelegation}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('select_sector')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {workSectors?.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </>
          ) : (
            <FormField
              control={form.control}
              name="workLocation.city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('city')}</FormLabel>
                  <FormControl>
                    <Input {...field} disabled={!watchedWorkCountry}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>
        
        <Separator />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('email')}</FormLabel>
              <FormControl>
                <Input placeholder="name@example.com" type="email" {...field} />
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
         <div className="text-center mb-6 flex flex-col items-center">
            <Logo />
            <p className="text-muted-foreground mt-2">{t('welcome_message')}</p>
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
                    <CardHeader>
                        <CardTitle>{t('register_new_account')}</CardTitle>
                    </CardHeader>
                    <CardContent>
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
