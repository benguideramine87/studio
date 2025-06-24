
"use client";

import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function NotificationsPage() {
  const { t } = useLanguage();

  return (
    <AppShell>
      <div className="container mx-auto max-w-2xl p-4">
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
      </div>
    </AppShell>
  );
}
