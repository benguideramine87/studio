"use client";

import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import LoginPrompt from "@/components/login-prompt";

export default function AdminPage() {
  const { t } = useLanguage();
  const { user } = useAuth();

  // Protect the route for non-admins or guests
  if (!user?.isAdmin) {
    return (
      <AppShell>
        <LoginPrompt
          title={t('admin_access_denied_title')}
          description={t('admin_access_denied_desc')}
        />
      </AppShell>
    );
  }

  // Admin view
  return (
    <AppShell>
      <main className="w-full p-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield />
              {t('admin_panel')}
            </CardTitle>
            <CardDescription>
                {t('admin_access_denied_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <h3 className="text-lg font-semibold mb-4">{t('reports_list')}</h3>
            <div className="py-16 text-center text-muted-foreground">
                <p>{t('no_reports_to_review')}</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </AppShell>
  );
}
