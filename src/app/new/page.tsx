
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, MapPin, UploadCloud } from "lucide-react";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

import AppShell from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";
import LoginPrompt from "@/components/login-prompt";
import { useToast } from "@/hooks/use-toast";
import { analyzeReport } from "@/ai/flows/analyze-report-flow";
import type { AnalyzeReportOutput } from "@/ai/flows/analyze-report-flow";
import { tunisiaDivisions } from "@/lib/tunisia-divisions";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

type GeolocationCoords = {
  latitude: number;
  longitude: number;
};

export default function NewPostPage() {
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
    content: z.string().min(10, { message: t('content_min_length', 10)}),
    postType: z.enum(["news", "problem", "notification"], { required_error: t('post_type_required') }),
    problemType: z.string().optional(),
    governorate: z.string({ required_error: t('governorate_required') }),
    delegation: z.string({ required_error: t('delegation_required') }),
    sector: z.string({ required_error: t('sector_required') }),
  }).refine(data => {
      if (data.postType === "problem") {
        return !!data.problemType;
      }
      return true;
    }, {
      message: t('problem_type_required_err'),
      path: ["problemType"],
    });

  const form = useForm<z.infer<typeof postSchema>>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      content: "",
      postType: "news",
    },
  });
  
  const watchedPostType = form.watch("postType");
  const watchedGovernorate = form.watch("governorate");
  const watchedDelegation = form.watch("delegation");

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
        setCoordinates({ latitude, longitude });
        
        // In a real app, you would use a reverse geocoding service here.
        // For this prototype, we'll just simulate by pre-filling the form.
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
      }
    );
  };


  async function onSubmit(values: z.infer<typeof postSchema>) {
    setIsLoading(true);
    try {
      let analysisResult: AnalyzeReportOutput | null = null;
      // If it's a problem report with content, run the analysis.
      if (values.postType === "problem" && values.content) {
        toast({ title: t('analyzing_report') });
        analysisResult = await analyzeReport({
            reportText: values.content,
            photoDataUri: imagePreview || undefined,
        });

        // Use AI result to auto-populate the problemType.
        // User can still override it.
        if (analysisResult.category) {
            form.setValue('problemType', analysisResult.category);
            // We need to re-validate the form if a value was set
            await form.trigger("problemType");
        }
      }
      
      const locationString = `${values.sector}, ${values.delegation}, ${values.governorate}`;

      const finalPostData = {
          ...values,
          location: locationString,
          coordinates,
          analysis: analysisResult,
      };

      // In a real app, you would save `finalPostData` to your database.
      console.log("Submitting Post to server:", finalPostData);
      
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
      <main className="w-full p-4">
        <Card>
          <CardHeader>
            <CardTitle>{t('create_new_post')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 mb-4">
                <Avatar>
                    <AvatarImage src={currentUser.avatarUrl} />
                    <AvatarFallback>{currentUser.firstName?.charAt(0)}{currentUser.lastName?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-bold">{fullName}</p>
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
                           <FormItem className="flex items-center space-x-2">
                            <FormControl>
                              <RadioGroupItem value="notification" disabled={!currentUser.isPremium} />
                            </FormControl>
                            <FormLabel className={cn("font-normal", !currentUser.isPremium && "cursor-not-allowed opacity-60")}>
                              {t('notification')}
                              {!currentUser.isPremium && <span className="text-xs text-primary/80 font-medium mx-1">({t('premium_only')})</span>}
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2">
                            <FormControl>
                              <RadioGroupItem value="news" />
                            </FormControl>
                            <FormLabel className="font-normal">{t('news')}</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2">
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
                            <SelectItem value="transportation">{t('transportation')}</SelectItem>
                            <SelectItem value="administrative">{t('administrative')}</SelectItem>
                            <SelectItem value="other">{t('other')}</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                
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
                    {coordinates && (
                        <p className="text-sm text-muted-foreground">
                            {t('coordinates_lat_lon', coordinates.latitude.toFixed(4), coordinates.longitude.toFixed(4))}
                        </p>
                    )}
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
      </main>
    </AppShell>
  );
}
