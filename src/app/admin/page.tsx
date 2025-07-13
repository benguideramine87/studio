
"use client";

import { useState } from 'react';
import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Users, Trash2, ShieldCheck, UserX } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import LoginPrompt from "@/components/login-prompt";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockPosts, mockUsers } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import type { Post, User } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

// Simulating reported data for now
const reportedPostsData = [
  { ...mockPosts[0], reportReason: 'Hate speech' },
  { ...mockPosts[2], reportReason: 'Spam' },
];

const reportedUsersData = [
  { ...mockUsers[2], reportReason: 'Impersonation' },
];

function ReportedPostsManagement() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [reportedPosts, setReportedPosts] = useState(reportedPostsData);

  const handleDismissReport = (postId: string) => {
    setReportedPosts(reportedPosts.filter(r => r.id !== postId));
    toast({ title: t('report_dismissed_success') });
  };

  const handleDeletePost = (postId: string) => {
    setReportedPosts(reportedPosts.filter(r => r.id !== postId));
    // Also delete from mockPosts for simulation
    // In a real app, this would be a DB operation
    toast({ title: t('post_deleted_success'), variant: 'destructive' });
  };

  if (reportedPosts.length === 0) {
    return <p className="text-center text-muted-foreground py-8">{t('no_reported_posts')}</p>;
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('table_report_content')}</TableHead>
            <TableHead>{t('table_user')}</TableHead>
            <TableHead>{t('table_report_reason')}</TableHead>
            <TableHead className="text-center">{t('table_actions')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reportedPosts.map((report) => (
            <TableRow key={report.id}>
              <TableCell className="max-w-xs truncate">{report.content}</TableCell>
              <TableCell>{report.user.firstName} {report.user.lastName}</TableCell>
              <TableCell>{report.reportReason}</TableCell>
              <TableCell className="text-center space-x-2">
                <Button variant="ghost" size="icon" onClick={() => handleDismissReport(report.id)}>
                  <ShieldCheck className="h-4 w-4 text-green-600" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDeletePost(report.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function ReportedUsersManagement() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [reportedUsers, setReportedUsers] = useState(reportedUsersData);

  const handleDismissReport = (userId: string) => {
    setReportedUsers(reportedUsers.filter(u => u.id !== userId));
    toast({ title: t('report_dismissed_success') });
  };

  const handleDeleteUser = (userId: string) => {
    if (userId === 'user-1') {
      toast({ title: t('cannot_delete_self'), variant: 'destructive' });
      return;
    }
    setReportedUsers(reportedUsers.filter(u => u.id !== userId));
    toast({ title: t('user_deleted_success'), variant: 'destructive' });
  };
  
  if (reportedUsers.length === 0) {
    return <p className="text-center text-muted-foreground py-8">{t('no_reported_users')}</p>;
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('table_user')}</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>{t('table_report_reason')}</TableHead>
            <TableHead className="text-center">{t('table_actions')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reportedUsers.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.firstName} {user.lastName} ({user.handle})</TableCell>
              <TableCell>{`${user.handle.split('@')[1]}.com`}</TableCell>
              <TableCell>{user.reportReason}</TableCell>
              <TableCell className="text-center space-x-2">
                 <Button variant="ghost" size="icon" onClick={() => handleDismissReport(user.id)}>
                  <ShieldCheck className="h-4 w-4 text-green-600" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDeleteUser(user.id)}>
                  <UserX className="h-4 w-4 text-destructive" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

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
                {t('admin_panel_desc_reports')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="reported-posts">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="reported-posts">
                  <Shield className="h-4 w-4 mr-2" />
                  {t('reported_posts')}
                </TabsTrigger>
                <TabsTrigger value="reported-users">
                  <Users className="h-4 w-4 mr-2" />
                  {t('reported_users')}
                </TabsTrigger>
              </TabsList>
              <TabsContent value="reported-posts" className="mt-4">
                <ReportedPostsManagement />
              </TabsContent>
              <TabsContent value="reported-users" className="mt-4">
                <ReportedUsersManagement />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </AppShell>
  );
}

    