
"use client";

import AppShell from "@/components/app-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, User, LogOut, ChevronRight, X, Gem, KeyRound, Bell } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import LoginPrompt from "@/components/login-prompt";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const router = useRouter();
  
  // States for notification toggles
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [inAppNotifications, setInAppNotifications] = useState(true);

  const handleLogout = () => {
    logout();
    router.push("/");
  };
  
  if (!user) {
    return (
        <AppShell>
            <LoginPrompt
                title={t('account_access_denied_title')}
                description={t('settings_page_desc')}
            />
        </AppShell>
    );
  }

  return (
    <AppShell>
      <main className="w-full p-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <Settings />
                    {t('advanced_settings')}
                </div>
                <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label={t('close')}>
                    <X className="h-5 w-5" />
                </Button>
            </CardTitle>
             <CardDescription>
                {t('settings_page_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-2">
            
            {/* Account Settings */}
            <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-lg font-semibold"><User className="h-5 w-5" /> {t('account_settings_link')}</h3>
                <Button variant="outline" className="h-auto w-full justify-between p-4" asChild>
                    <Link href="/account">
                        <span>{t('edit_profile_link')}</span>
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </Link>
                </Button>
                 <Button variant="outline" className="h-auto w-full justify-between p-4">
                    <span>{t('change_password')}</span>
                    <KeyRound className="h-5 w-5 text-muted-foreground" />
                </Button>
            </div>

            <Separator />
            
            {/* Notification Settings */}
            <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-lg font-semibold"><Bell className="h-5 w-5" /> {t('notifications_settings')}</h3>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <label htmlFor="push-notifications" className="font-medium">{t('push_notifications')}</label>
                    <Switch
                        id="push-notifications"
                        checked={pushNotifications}
                        onCheckedChange={setPushNotifications}
                    />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <label htmlFor="email-notifications" className="font-medium">{t('email_notifications')}</label>
                     <Switch
                        id="email-notifications"
                        checked={emailNotifications}
                        onCheckedChange={setEmailNotifications}
                    />
                </div>
                 <div className="flex items-center justify-between rounded-lg border p-4">
                    <label htmlFor="inapp-notifications" className="font-medium">{t('in_app_notifications')}</label>
                     <Switch
                        id="inapp-notifications"
                        checked={inAppNotifications}
                        onCheckedChange={setInAppNotifications}
                    />
                </div>
            </div>

            <Separator />

            {/* Premium and Logout */}
             <div className="space-y-2">
                {!user.isPremium && (
                  <Button className="w-full justify-start p-4 text-base bg-gradient-to-r from-primary to-yellow-400 text-primary-foreground hover:from-primary/90 hover:to-yellow-400/90">
                    <Gem className="h-5 w-5 mr-2" />
                    <span>{t('upgrade_account')}</span>
                  </Button>
                )}
                <Button variant="outline" className="w-full justify-start p-4 text-base" onClick={handleLogout}>
                  <LogOut className="h-5 w-5 mr-2 text-muted-foreground" />
                  <span>{t('logout')}</span>
                </Button>
              </div>

          </CardContent>
        </Card>
      </main>
    </AppShell>
  );
}
