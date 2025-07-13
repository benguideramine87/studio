
"use client";

import { useState } from 'react';
import AppShell from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Users, Trash2, Edit } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import LoginPrompt from "@/components/login-prompt";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockPosts, mockUsers } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Post, User } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

function ReportsManagement() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [reports, setReports] = useState<Post[]>(mockPosts.filter(p => p.type === 'problem'));

  const handleStatusChange = (postId: string, newStatus: 'pending' | 'received' | 'solved') => {
    setReports(reports.map(r => r.id === postId ? { ...r, problemStatus: newStatus } : r));
    toast({ title: t('status_updated_success') });
  };

  const handleDeletePost = (postId: string) => {
    setReports(reports.filter(r => r.id !== postId));
    toast({ title: t('post_deleted_success'), variant: 'destructive' });
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('table_report_content')}</TableHead>
            <TableHead>{t('table_user')}</TableHead>
            <TableHead className="text-center">{t('table_status')}</TableHead>
            <TableHead className="text-center">{t('table_actions')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reports.map((report) => (
            <TableRow key={report.id}>
              <TableCell className="max-w-xs truncate">{report.content}</TableCell>
              <TableCell>{report.user.firstName} {report.user.lastName}</TableCell>
              <TableCell className="text-center">
                <Select value={report.problemStatus} onValueChange={(value) => handleStatusChange(report.id, value as any)}>
                  <SelectTrigger className="w-32 mx-auto">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">{t('pending_reports')}</SelectItem>
                    <SelectItem value="received">{t('received_reports')}</SelectItem>
                    <SelectItem value="solved">{t('solved_reports')}</SelectItem>
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell className="text-center">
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

function UsersManagement() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>(mockUsers);

  const handleDeleteUser = (userId: string) => {
    // Prevent admin from deleting themselves
    if (userId === 'user-1') {
      toast({ title: t('cannot_delete_self'), variant: 'destructive' });
      return;
    }
    setUsers(users.filter(u => u.id !== userId));
    toast({ title: t('user_deleted_success'), variant: 'destructive' });
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('table_user')}</TableHead>
            <TableHead>Email</TableHead>
            <TableHead className="text-center">{t('table_account_type')}</TableHead>
            <TableHead className="text-center">{t('table_actions')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.firstName} {user.lastName} ({user.handle})</TableCell>
              <TableCell>{`${user.handle.split('@')[1]}.com`}</TableCell>
              <TableCell className="text-center">
                <Badge variant={user.isPremium ? 'default' : 'secondary'}>
                  {user.isPremium ? t('premium_account') : t('regular_account')}
                </Badge>
              </TableCell>
              <TableCell className="text-center">
                <Button variant="ghost" size="icon" onClick={() => handleDeleteUser(user.id)}>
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
                {t('admin_panel_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="reports">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="reports">
                  <Shield className="h-4 w-4 mr-2" />
                  {t('reports_management')}
                </TabsTrigger>
                <TabsTrigger value="users">
                  <Users className="h-4 w-4 mr-2" />
                  {t('users_management')}
                </TabsTrigger>
              </TabsList>
              <TabsContent value="reports" className="mt-4">
                <ReportsManagement />
              </TabsContent>
              <TabsContent value="users" className="mt-4">
                <UsersManagement />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </AppShell>
  );
}
