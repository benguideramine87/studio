
"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit, Megaphone } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import LoginPrompt from "./login-prompt";

export default function NewPostDialog({ children }: { children: React.ReactNode }) {
    const { t } = useLanguage();
    const router = useRouter();
    const { user } = useAuth();
    const [open, setOpen] = useState(false);

    const handleLinkClick = (href: string) => {
        setOpen(false);
        router.push(href);
    };

    if (!user) {
        return (
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>{children}</DialogTrigger>
                <DialogContent>
                   <LoginPrompt
                    title={t('posting_access_denied_title')}
                    description={t('posting_access_denied_desc')}
                   />
                </DialogContent>
            </Dialog>
        );
    }
    
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle>{t('create_new_post')}</DialogTitle>
                    <DialogDescription>{t('new_post_dialog_desc')}</DialogDescription>
                </DialogHeader>
                <div className="pt-4 space-y-4">
                     <Card 
                        className="cursor-pointer transition-all hover:border-primary hover:bg-muted/50"
                        onClick={() => handleLinkClick('/new/report')}
                    >
                        <CardHeader className="p-4">
                            <CardTitle className="flex items-center gap-3 text-lg">
                                <Megaphone className="h-7 w-7 text-primary" />
                                <span>{t('create_report_title')}</span>
                            </CardTitle>
                            <CardDescription className="pt-1">{t('create_report_desc')}</CardDescription>
                        </CardHeader>
                    </Card>

                     <Card 
                        className="cursor-pointer transition-all hover:border-primary hover:bg-muted/50"
                        onClick={() => handleLinkClick('/new/post')}
                    >
                        <CardHeader className="p-4">
                            <CardTitle className="flex items-center gap-3 text-lg">
                                <Edit className="h-7 w-7 text-primary" />
                                <span>{t('create_post_title')}</span>
                            </CardTitle>
                            <CardDescription className="pt-1">{t('create_post_desc')}</CardDescription>
                        </CardHeader>
                    </Card>
                </div>
            </DialogContent>
        </Dialog>
    );
}
