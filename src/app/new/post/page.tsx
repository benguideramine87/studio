"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft, Loader2, MapPin, UploadCloud, Megaphone, Edit } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import LoginPrompt from "@/components/login-prompt";
import { useToast } from "@/hooks/use-toast";
import { analyzeReport } from "@/ai/flows/analyze-report-flow";
import type { AnalyzeReportOutput } from "@/ai/flows/analyze-report-flow";
import { tunisiaDivisions } from "@/lib/tunisia-divisions";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

type GeolocationCoords = {
  latitude: number;
  longitude: number;
};

export default function NewUniversalPostPage() {
  const { t } = useLanguage();
  const { user: currentUser } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [coordinates, setCoordinates] = useState<GeolocationCoords | null>(null);

  const postSchema = z.object({
    postType: z.enum(['report', 'post'], { required_error: t('post_type_required') }),
    content: z.string().min(10, { message: t('content_min_length', 10)}),
    problemType: z.string().optional(),
    governorate: z.string({ required_error: t('governorate_required') }),
    delegation: z.string({ required_error: t('delegation_required') }),
    sector: z.string({ required_error: t('sector_required') }),
    coordinates: z.object({
        latitude: z.number(),
        longitude: z.number(),
    }, { required_error: t('location_required_err') })
  }).refine((data) => {
    if (data.postType === 'report') {
      return !!data.problemType;
    }
    return true;
  }, {
    message: t('problem_type_required_err'),
    path: ['problemType'],
  });

  const form = useForm<z.infer<typeof postSchema>>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      content: "",
      postType: 'report',
    },
  });
  
  const handleLocationClick = () => {
    if (!navigator.geolocation) {
      toast({
        variant: "destructive",
        title: t('gps_not_supported'),
      });
      return;
    }

    setIsFetchingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const newCoords = { latitude, longitude };
        setCoordinates(newCoords);
        form.setValue("coordinates", newCoords);
        
        // Simulate reverse geocoding
        form.setValue("governorate", "Tunis");
        form.setValue("delegation", "La Medina");
        form.setValue("sector", "La Medina");

        toast({ title: t('gps_success') });
        setIsFetchingLocation(false);
      },
      (error) => {
        let errorMsg = t('gps_error_default');
        if (error.code === error.PERMISSION_DENIED) {
          errorMsg = t('gps_permission_denied');
        }
        toast({
          variant: "destructive",
          title: t('gps_error_title'),
          description: errorMsg,
        });
        setIsFetchingLocation(false);
      },
      { enableHighAccuracy: true }
    );
  };

  useEffect(() => {
    handleLocationClick();
  }, []); // Trigger on component mount


  const watchedGovernorate = form.watch("governorate");
  const watchedDelegation = form.watch("delegation");
  const postType = form.watch("postType");

  const delegations = watchedGovernorate ? tunisiaDivisions.find(g => g.name === watchedGovernorate)?.delegations : [];
  const sectors = (watchedGovernorate && watchedDelegation && delegations) ? delegations.find(d => d.name === watchedDelegation)?.sectors : [];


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

    if (values.postType === 'report') {
      toast({ title: t('analyzing_report') });
      try {
        const analysisResult = await analyzeReport({
          reportText: values.content,
          photoDataUri: imagePreview || undefined,
        });

        if (analysisResult.category) {
          form.setValue('problemType', analysisResult.category);
        }
        
        const finalValues = form.getValues();
        await submitData(finalValues, analysisResult);

      } catch (error) {
        console.error("Analysis failed, submitting without it.", error);
        await submitData(values, null);
      } finally {
        setIsLoading(false);
      }
    } else {
       await submitData(values, null);
       setIsLoading(false);
    }
  }


  async function submitData(values: z.infer<typeof postSchema>, analysisResult: AnalyzeReportOutput | null) {
      const locationString = `${values.sector}, ${values.delegation}, ${values.governorate}`;
      const finalPostData = {
          ...values,
          type: values.postType === 'report' ? 'problem' : 'post',
          location: locationString,
          coordinates,
          analysis: analysisResult,
      };

      console.log("Submitting Post to server:", finalPostData);
      
      toast({
        title: values.postType === 'report' ? t('report_published') : t('post_published'),
      });

      form.reset();
      setImagePreview(null);
      if(fileInputRef.current) fileInputRef.current.value = "";
      router.push('/');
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
                <h2 className="text-xl font-bold">{t('create_new_post')}</h2>
            </div>
            <div className="p-4">
                <Card>
                    <CardHeader>
                        <div className="flex items-start gap-3">
                            <Avatar>
                                <AvatarImage src={currentUser.avatarUrl} />
                                <AvatarFallback>{currentUser.firstName?.charAt(0)}{currentUser.lastName?.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="w-full">
                                <p className="font-bold">{fullName}</p>
                                <p className="text-sm text-muted-foreground">{currentUser.handle}</p>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            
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
                                      className="grid grid-cols-2 gap-4"
                                    >
                                      <FormItem>
                                        <FormControl>
                                            <RadioGroupItem value="report" id="r1" className="sr-only peer" />
                                        </FormControl>
                                        <Label htmlFor="r1" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                            <Megaphone className="mb-3 h-6 w-6" />
                                            {t('create_report_title')}
                                        </Label>
                                      </FormItem>
                                      <FormItem>
                                        <FormControl>
                                            <RadioGroupItem value="post" id="r2" className="sr-only peer" />
                                        </FormControl>
                                        <Label htmlFor="r2" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                                           <Edit className="mb-3 h-6 w-6" />
                                            {t('create_post_title')}
                                        </Label>
                                      </FormItem>
                                    </RadioGroup>
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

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

                            <div className={cn("space-y-6", postType === 'post' && 'hidden')}>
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
                                            <SelectItem value="municipal_services">{t('municipal_services')}</SelectItem>
                                            <SelectItem value="health_services">{t('health_services')}</SelectItem>
                                            <SelectItem value="administrative_services">{t('administrative_services')}</SelectItem>
                                            <SelectItem value="transport_services">{t('transport_services')}</SelectItem>
                                            <SelectItem value="other">{t('other')}</SelectItem>
                                        </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />
                            </div>
                            
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-medium">{t('location_field')}</h3>
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button type="button" variant="ghost" size="icon" onClick={handleLocationClick} disabled={isFetchingLocation}>
                                                    {isFetchingLocation ? <Loader2 className="h-5 w-5 animate-spin" /> : <MapPin className="h-5 w-5 text-primary" />}
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>{t('use_my_location')}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                </div>
                                <FormField
                                  control={form.control}
                                  name="coordinates"
                                  render={() => (
                                    <FormItem>
                                        {coordinates && (
                                            <p className="text-sm text-muted-foreground">
                                                {t('coordinates_lat_lon', coordinates.latitude.toFixed(4), coordinates.longitude.toFixed(4))}
                                            </p>
                                        )}
                                        <FormMessage/>
                                    </FormItem>
                                  )}
                                />
                                <FormField
                                control={form.control}
                                name="governorate"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>{t('governorate')}</FormLabel>
                                    <Select onValueChange={(value) => {
                                        field.onChange(value);
                                        form.resetField('delegation');
                                        form.resetField('sector');
                                    }} value={field.value}>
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
                                name="delegation"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>{t('delegation')}</FormLabel>
                                    <Select onValueChange={(value) => {
                                        field.onChange(value);
                                        form.resetField('sector');
                                    }} value={field.value} disabled={!watchedGovernorate}>
                                        <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('select_delegation')} />
                                        </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                        {delegations?.map(d => <SelectItem key={d.name} value={d.name}>{d.name}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={form.control}
                                name="sector"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>{t('sector')}</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value} disabled={!watchedDelegation}>
                                        <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('select_sector')} />
                                        </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                        {sectors?.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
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
