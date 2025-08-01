
"use client";

import { useState, useEffect } from 'react';
import Image from "next/image";
import { CheckCircle, Edit, MapPin, Calendar, Gem, Building2, MoreVertical, UserPlus, UserMinus, ShieldAlert, Flag } from "lucide-react";
import AppShell from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import PostCard from "@/components/post-card";
import { mockPosts } from "@/lib/mock-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { useAuth } from '@/context/auth-context';
import LoginPrompt from '@/components/login-prompt';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';

export default function AccountPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [userPosts] = useState(user ? mockPosts.filter(p => p.user.id === user.id) : []);

  const handleReportUser = () => {
    toast({ title: t('report_user_success') });
    console.log(`User ${user?.handle} reported!`);
  }

  if (!user) {
    return (
      <AppShell>
        <LoginPrompt 
          title={t('account_access_denied_title')}
          description={t('account_access_denied_desc')}
        />
      </AppShell>
    );
  }
  
  const fullName = `${user.firstName} ${user.lastName}`;
  const isOwnProfile = true; // In a real app, you'd compare the page user ID with the logged-in user ID

  return (
    <AppShell>
      <main className="w-full">
        <div className="p-4 border-b">
            <div className="flex items-start gap-4">
                <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-background flex-shrink-0">
                    <img src={user.avatarUrl} alt={fullName} data-ai-hint="person corporate" className="aspect-square h-full w-full" />
                    <AvatarFallback>{user.firstName?.charAt(0)}{user.lastName?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                    <div className="flex justify-end items-center gap-2">
                        {isOwnProfile ? (
                            <Button variant="outline">{t('edit_profile')} <Edit className="mr-2 h-4 w-4" /></Button>
                        ) : (
                            <>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                        <MoreVertical />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem>
                                        <UserPlus className="mr-2 h-4 w-4" />
                                        <span>{t('follow_user')}</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        <UserMinus className="mr-2 h-4 w-4" />
                                        <span>{t('unfollow_user')}</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        <ShieldAlert className="mr-2 h-4 w-4" />
                                        <span>{t('block_user')}</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={handleReportUser}>
                                        <Flag className="mr-2 h-4 w-4 text-destructive" />
                                        <span className="text-destructive">{t('report_account')}</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <Button>{t('follow')}</Button>
                            </>
                        )}
                    </div>
                    <div className="mt-4 space-y-1">
                        <div className="flex items-center gap-2">
                            <h2 className="text-2xl font-bold">{fullName}</h2>
                            {user.isPremium && <CheckCircle className="h-5 w-5 text-primary" />}
                        </div>
                        <p className="text-muted-foreground">{user.handle}</p>
                    </div>
                </div>
            </div>

            <div className="mt-4 text-foreground">
                <p>{t('premium_user_bio')}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-muted-foreground">
                <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{user.homeLocation?.city || t('location_tunis')}</span>
                </div>
                <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{t('joined_at')} 2023</span>
                </div>
            </div>

            <div className="mt-4 flex gap-4">
                <p><span className="font-bold text-foreground">134</span> <span className="text-muted-foreground">{t('followers')}</span></p>
                <p><span className="font-bold text-foreground">88</span> <span className="text-muted-foreground">{t('following')}</span></p>
            </div>
        </div>
        
        <div className="p-4">
          <Card className="mt-2">
            <CardHeader>
                <CardTitle className='flex items-center justify-between'>
                  <div className='flex items-center gap-2'>
                    <Building2 className='h-6 w-6'/>
                    {t('my_cities')}
                  </div>
                  <Button variant="secondary" size="sm">{t('manage_cities')}</Button>
                </CardTitle>
                <CardDescription>{t('my_cities_desc')}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className='flex flex-wrap gap-2'>
                  {user.cities && user.cities.length > 0 ? (
                    user.cities.map(city => (
                      <Badge key={city} variant="outline" className='text-base'>{city}</Badge>
                    ))
                  ) : (
                    <p className='text-sm text-muted-foreground'>{t('no_cities_followed')}</p>
                  )}
                </div>
            </CardContent>
          </Card>

          {!user.isPremium && (
            <Card className="mt-6 bg-accent/30 border-accent">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Gem className="text-primary"/> {t('upgrade_premium')}</CardTitle>
                    <CardDescription>
                        {t('upgrade_premium_desc')}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button>{t('subscribe_now')}</Button>
                </CardContent>
            </Card>
          )}

          <Tabs defaultValue="posts" className="mt-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="posts">{t('posts')}</TabsTrigger>
              <TabsTrigger value="replies">{t('replies')}</TabsTrigger>
              <TabsTrigger value="likes">{t('likes')}</TabsTrigger>
            </TabsList>
            <TabsContent value="posts" className="mt-4">
              <div className="flex flex-col gap-4">
                {userPosts.length > 0 ? (
                  userPosts.map(post => <PostCard key={post.id} post={post} currentUser={user} />)
                ) : (
                  <p className="text-center text-muted-foreground py-8">{t('no_posts_yet')}</p>
                )}
              </div>
            </TabsContent>
            <TabsContent value="replies">
              <p className="text-center text-muted-foreground py-8">{t('no_replies_yet')}</p>
            </TabsContent>
            <TabsContent value="likes">
               <p className="text-center text-muted-foreground py-8">{t('no_likes_yet')}</p>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </AppShell>
  );
}
