
"use client";

import AppShell from "@/components/app-shell";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { ArrowLeft, Edit, Megaphone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import LoginPrompt from "@/components/login-prompt";

export default function NewPostSelectionPage() {
    const { t } = useLanguage();
    const router = useRouter();
    const { user } = useAuth();

    if (!user) {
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
            <main className="w-full">
                <div className="flex items-center gap-4 border-b p-2">
                    <Button variant="ghost" size="icon" onClick={() => router.back()}>
                        <ArrowLeft />
                    </Button>
                    <h2 className="text-xl font-bold">{t('create_new_post')}</h2>
                </div>

                <div className="p-4 space-y-4">
                    <Link href="/new/report" className="block hover:bg-muted/30 rounded-lg">
                        <Card className="cursor-pointer transition-all hover:border-primary">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3">
                                    <Megaphone className="h-8 w-8 text-primary" />
                                    <span>{t('create_report_title')}</span>
                                </CardTitle>
                                <CardDescription>{t('create_report_desc')}</CardDescription>
                            </CardHeader>
                        </Card>
                    </Link>

                     <Link href="/new/post" className="block hover:bg-muted/30 rounded-lg">
                        <Card className="cursor-pointer transition-all hover:border-primary">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3">
                                    <Edit className="h-8 w-8 text-primary" />
                                    <span>{t('create_post_title')}</span>
                                </CardTitle>
                                <CardDescription>{t('create_post_desc')}</CardDescription>
                            </CardHeader>
                        </Card>
                    </Link>
                </div>

            </main>
        </AppShell>
    );
}
