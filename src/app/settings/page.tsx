
"use client";

import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import RightSidebar from "@/components/right-sidebar";

export default function SettingsPage() {
  const { t } = useLanguage();

  return (
    <AppShell>
      <div className="container mx-auto flex justify-center gap-8">
        <main className="w-full max-w-2xl p-4">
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
        </main>
        <aside className="sticky top-[calc(theme(spacing.14)+1rem)] hidden h-fit w-80 flex-col gap-4 lg:flex">
          <RightSidebar />
        </aside>
      </div>
    </AppShell>
  );
}
