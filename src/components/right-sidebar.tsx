
"use client";

import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { mockSuggestions, mockTrends } from "@/lib/mock-data";

export default function RightSidebar() {
  const { t } = useLanguage();

  return (
    <>
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-normal text-muted-foreground">{t('advertisement')}</CardTitle>
        </CardHeader>
        <CardContent>
            <Image 
                src="https://placehold.co/300x250.png"
                width={300}
                height={250}
                alt="Advertisement"
                className="w-full h-auto rounded-lg"
                data-ai-hint="advertisement banner"
            />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>{t('trends_for_you')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {mockTrends.slice(0, 3).map((trend) => (
            <div key={trend.topic} className="flex flex-col">
              <span className="text-xs text-muted-foreground">{t(trend.category)}</span>
              <span className="font-bold text-sm">{trend.topic}</span>
              <span className="text-xs text-muted-foreground">{t('posts_count', trend.postsCount)}</span>
            </div>
          ))}
          <Button variant="link" className="p-0 h-auto justify-start">{t('show_more')}</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>{t('who_to_follow')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {mockSuggestions.map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.avatarUrl} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="font-bold text-sm">{user.name}</span>
                  <span className="text-xs text-muted-foreground">{user.handle}</span>
                </div>
              </div>
              <Button size="sm" variant="outline">{t('follow')}</Button>
            </div>
          ))}
           <Button variant="link" className="p-0 h-auto justify-start">{t('show_more')}</Button>
        </CardContent>
      </Card>
    </>
  );
}
