"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { mockTrends, mockSuggestions } from "@/lib/mock-data";
import SearchPopover from "@/components/search-popover";
import { Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function RightSidebar() {
  const { t } = useLanguage();

  return (
    <>
      <SearchPopover>
        <Button
            variant="outline"
            className="relative w-full justify-start rounded-full ps-12 text-muted-foreground font-normal"
        >
            <Search className="absolute start-4 top-1/2 -translate-y-1/2 h-5 w-5" />
            <span>{t('search')}...</span>
        </Button>
      </SearchPopover>

      <Card>
        <CardHeader>
          <CardTitle>{t('who_to_follow')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
            {mockSuggestions.map((user) => (
            <div key={user.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2 overflow-hidden">
                    <Avatar className="h-10 w-10 flex-shrink-0">
                        <AvatarImage src={user.avatarUrl} alt={`${user.firstName} ${user.lastName}`} />
                        <AvatarFallback>{user.firstName?.charAt(0)}{user.lastName?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col overflow-hidden">
                        <span className="truncate font-bold text-sm">{user.firstName} {user.lastName}</span>
                        <span className="truncate text-xs text-muted-foreground">{user.handle}</span>
                    </div>
                </div>
                <Button size="sm" variant="outline" className="flex-shrink-0">{t('follow')}</Button>
            </div>
            ))}
            <Button variant="link" className="p-0 h-auto justify-start text-sm">{t('show_more')}</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('trends_for_you')}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {mockTrends.map((trend) => (
            <div key={trend.topic} className="flex flex-col">
              <span className="text-xs text-muted-foreground">{t(trend.category)}</span>
              <span className="font-bold text-sm">{trend.topic}</span>
              <span className="text-xs text-muted-foreground">{t('posts_count', trend.postsCount)}</span>
            </div>
          ))}
          <Button variant="link" className="p-0 h-auto justify-start text-sm">{t('show_more')}</Button>
        </CardContent>
      </Card>
      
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
    </>
  );
}
