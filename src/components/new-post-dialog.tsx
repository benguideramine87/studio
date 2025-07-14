
"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <Button
                        variant="outline"
                        className="w-full h-24 flex-col gap-2"
                        onClick={() => handleLinkClick('/new/report')}
                    >
                        <Megaphone className="h-8 w-8 text-primary" />
                        <span className="font-semibold">{t('create_report_title')}</span>
                    </Button>

                     <Button
                        variant="outline"
                        className="w-full h-24 flex-col gap-2"
                        onClick={() => handleLinkClick('/new/post')}
                    >
                        <Edit className="h-8 w-8 text-primary" />
                         <span className="font-semibold">{t('create_post_title')}</span>
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
