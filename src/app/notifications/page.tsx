
"use client";

import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import LoginPrompt from "@/components/login-prompt";
import RightSidebar from "@/components/right-sidebar";

export default function NotificationsPage() {
  const { t } = useLanguage();
  const { user } = useAuth();

  if (!user) {
    return (
      <AppShell>
        <LoginPrompt
          title={t('notifications_access_denied_title')}
          description={t('notifications_access_denied_desc')}
        />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="container mx-auto flex justify-center gap-8">
        <main className="w-full max-w-2xl p-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                  <Bell />
                  {t('notifications')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="py-16 text-center text-muted-foreground">
                  <p>{t('no_new_notifications')}</p>
              </div>
            </CardContent>
          </Card>
        </main>
        <aside className="sticky top-[calc(theme(spacing.14)+1rem)] hidden h-fit w-80 flex-col gap-4 lg:flex">
          <RightSidebar />
        </aside>
      </div>
    </AppShell>
  );
}
