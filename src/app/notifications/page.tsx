
import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell } from "lucide-react";

export default function NotificationsPage() {
  return (
    <AppShell>
      <div className="container mx-auto max-w-2xl p-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Bell />
                الإشعارات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="py-16 text-center text-muted-foreground">
                <p>لا توجد إشعارات جديدة.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
