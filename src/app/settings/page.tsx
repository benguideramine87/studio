
"use client";

import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";
import { useLanguage } from "@/context/language-context";

export default function SettingsPage() {
  const { t } = useLanguage();

  return (
    <AppShell>
      <div className="container mx-auto max-w-2xl p-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Settings />
                {t('settings')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="py-16 text-center text-muted-foreground">
                <p>{t('settings_page_wip')}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
