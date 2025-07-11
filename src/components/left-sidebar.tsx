"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, BarChart3, Bell, User, Settings, LogOut, PenSquare, Map, Shield, MessageSquare } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Logo, LogoIcon } from "./logo";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { mockTrends } from "@/lib/mock-data";

export default function LeftSidebar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const navItems = [
    { href: "/", label: t("home"), icon: Home },
    { href: "/map", label: t("map"), icon: Map },
    { href: "/stats", label: t("statistics"), icon: BarChart3 },
    { href: "/notifications", label: t("notifications"), icon: Bell },
    { href: "/messages", label: t("messages"), icon: MessageSquare },
    { href: "/account", label: t("my_account"), icon: User },
    ...(user?.isAdmin ? [{ href: "/admin", label: t("admin_panel"), icon: Shield }] : []),
    { href: "/settings", label: t("settings"), icon: Settings },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex h-32 items-center px-2 xl:px-4">
          <Link href="/">
            <div className="inline-block">
                <Logo className="hidden h-12 w-auto xl:block" />
            </div>
             <div className="flex justify-center xl:hidden">
                <LogoIcon className="h-10 w-10" />
            </div>
          </Link>
        </div>
        <nav className="flex flex-col items-center gap-2 xl:items-start">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Button
                key={item.href}
                variant={isActive ? "secondary" : "ghost"}
                className="w-auto justify-center rounded-full p-3 text-xl xl:w-full xl:justify-start xl:px-4 xl:py-3"
                asChild
              >
                <Link href={item.href} title={item.label}>
                  <item.icon className="h-7 w-7" />
                  <span className="hidden font-bold xl:block">{item.label}</span>
                </Link>
              </Button>
            );
          })}
          {user && (
            <Button
              variant="ghost"
              className="w-auto justify-center rounded-full p-3 text-xl xl:w-full xl:justify-start xl:px-4 xl:py-3"
              onClick={handleLogout}
              title={t('logout')}
            >
              <LogOut className="h-7 w-7" />
              <span className="hidden font-bold xl:block">{t('logout')}</span>
            </Button>
          )}
        </nav>
        <div className="mt-4 px-2">
            <Button className="w-full rounded-full py-3 text-lg font-bold" asChild>
                <Link href="/new">
                    <PenSquare className="h-7 w-7 xl:hidden" />
                    <span className="hidden xl:block">{t('publish')}</span>
                </Link>
            </Button>
        </div>
        
        <div className="mt-4 hidden px-2 xl:block">
            <Card>
                <CardHeader className="p-4">
                    <CardTitle className="text-base">{t('trends_for_you')}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3 p-4 pt-0">
                    {mockTrends.slice(0, 2).map((trend) => (
                        <div key={trend.topic} className="flex flex-col">
                            <span className="text-xs text-muted-foreground">{t(trend.category)}</span>
                            <span className="font-bold text-sm">{trend.topic}</span>
                            <span className="text-xs text-muted-foreground">{t('posts_count', trend.postsCount)}</span>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>

      </div>

      {user && (
        <div className="p-2">
            <Button variant="ghost" className="h-auto w-full justify-center rounded-full p-2 hover:bg-accent xl:justify-start" asChild>
                <Link href="/account">
                    <div className="flex flex-shrink items-center gap-3 overflow-hidden text-start">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={user.avatarUrl} alt={`${user.firstName} ${user.lastName}`} />
                        <AvatarFallback>{user.firstName?.charAt(0)}{user.lastName?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="hidden flex-col xl:flex">
                        <span className="truncate font-bold">{user.firstName} {user.lastName}</span>
                        <span className="truncate text-sm text-muted-foreground">{user.handle}</span>
                    </div>
                    </div>
                </Link>
            </Button>
        </div>
      )}
    </div>
  );
}
