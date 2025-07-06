
"use client";

import { useState, useRef } from 'react';
import AppShell from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/context/language-context';
import { useAuth } from '@/context/auth-context';
import LoginPrompt from '@/components/login-prompt';
import { BrainCircuit, Loader2, UploadCloud } from 'lucide-react';
import type { AnalyzeReportOutput } from '@/ai/flows/analyze-report-flow';
import { analyzeReport } from '@/ai/flows/analyze-report-flow';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

function AnalysisResult({ result }: { result: AnalyzeReportOutput }) {
    const { t } = useLanguage();

    const priorityVariant = {
        High: 'destructive',
        Medium: 'default',
        Low: 'secondary',
    } as const;
    
    const priorityText = {
        High: t('priority_high'),
        Medium: t('priority_medium'),
        Low: t('priority_low'),
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>{t('analysis_result')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div>
                    <h4 className="text-sm font-semibold mb-1">{t('suggested_title')}</h4>
                    <p className="text-muted-foreground">{result.suggestedTitle}</p>
                </div>
                <div className='grid grid-cols-2 gap-4'>
                    <div>
                        <h4 className="text-sm font-semibold mb-1">{t('category')}</h4>
                        <Badge variant="outline">{t(result.category)}</Badge>
                    </div>
                    <div>
                        <h4 className="text-sm font-semibold mb-1">{t('priority')}</h4>
                        <Badge variant={priorityVariant[result.priority]}>{priorityText[result.priority as keyof typeof priorityText]}</Badge>
                    </div>
                </div>
                <div>
                    <h4 className="text-sm font-semibold mb-1">{t('summary')}</h4>
                    <p className="text-muted-foreground whitespace-pre-wrap">{result.summary}</p>
                </div>
            </CardContent>
        </Card>
    )
}

export default function AiAnalystPage() {
    const { t } = useLanguage();
    const { user } = useAuth();
    const { toast } = useToast();
    const [reportText, setReportText] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<AnalyzeReportOutput | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (!user || !user.isPremium) {
        return (
            <AppShell>
                <LoginPrompt 
                    title={t('premium_feature_title')}
                    description={t('premium_feature_desc')}
                />
            </AppShell>
        );
    }
    
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAnalyze = async () => {
        if (!reportText.trim()) {
            toast({
                title: t('report_text_required'),
                variant: 'destructive'
            });
            return;
        }

        setIsLoading(true);
        setAnalysisResult(null);

        try {
            const result = await analyzeReport({
                reportText,
                photoDataUri: imagePreview || undefined,
            });
            setAnalysisResult(result);
        } catch (error) {
            console.error("Analysis failed:", error);
            toast({
                title: t('analysis_failed_title'),
                description: t('analysis_failed_desc'),
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AppShell>
            <main className="w-full p-4">
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BrainCircuit />
                                {t('ai_analyst')}
                            </CardTitle>
                            <CardDescription>{t('ai_analyst_desc')}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="report-text">{t('report_text')}</Label>
                                <Textarea 
                                    id="report-text"
                                    value={reportText}
                                    onChange={(e) => setReportText(e.target.value)}
                                    placeholder={t('paste_report_here')}
                                    rows={8}
                                />
                            </div>
                             <div className="space-y-2">
                                <Label>{t('add_optional_image')}</Label>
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
                                        <img src={imagePreview} alt="Image preview" className="max-h-40 mx-auto rounded-md" />
                                    ) : (
                                        <div className='text-muted-foreground'>
                                            <UploadCloud className="mx-auto h-12 w-12" />
                                            <p>{t('upload_image_prompt')}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <Button onClick={handleAnalyze} disabled={isLoading} className="w-full">
                                {isLoading ? <Loader2 className="animate-spin" /> : <BrainCircuit className="mr-2" />}
                                {t('analyze_report')}
                            </Button>
                        </CardContent>
                    </Card>

                    {isLoading && (
                        <div className="flex items-center justify-center py-8">
                             <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    )}
                    
                    {analysisResult && (
                       <AnalysisResult result={analysisResult} />
                    )}
                </div>
            </main>
        </AppShell>
    );
}
