"use client";

import { useState, useRef } from "react";
import AppShell from "@/components/app-shell";
import PostCard from "@/components/post-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockPosts } from "@/lib/mock-data";
import type { Post, User } from "@/lib/types";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";

function PostFeed({ posts, currentUser }: { posts: Post[], currentUser: User | null }) {
  return (
    <div className="flex flex-col">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} currentUser={currentUser} />
      ))}
    </div>
  );
}

export default function HomePage() {
  const { t } = useLanguage();
  const { user: currentUser } = useAuth();
  const [allPosts] = useState<Post[]>(mockPosts);
  const [cityPosts] = useState<Post[]>(mockPosts.filter(p => p.location?.includes('الرياض')));
  const [activeTab, setActiveTab] = useState("all");

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchEndX = useRef(0);
  const touchEndY = useRef(0);
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchStartY.current = e.targetTouches[0].clientY;
    touchEndX.current = 0; 
    touchEndY.current = 0; 
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;

    const xDistance = touchStartX.current - touchEndX.current;
    const yDistance = touchStartY.current - touchEndY.current;

    if (Math.abs(xDistance) < Math.abs(yDistance)) {
      return;
    }
    
    const isLeftSwipe = xDistance > minSwipeDistance;
    const isRightSwipe = xDistance < -minSwipeDistance;

    if (activeTab === 'all' && isLeftSwipe) {
      setActiveTab('my-city');
    }

    if (activeTab === 'my-city' && isRightSwipe) {
      setActiveTab('all');
    }
    
    touchStartX.current = 0;
    touchStartY.current = 0;
  };

  const activeTabTriggerStyle = "rounded-none text-muted-foreground data-[state=active]:bg-card data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:font-bold data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:text-base";

  return (
    <AppShell>
      <div 
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="sticky top-[calc(theme(spacing.14)+var(--header-offset,0px))] z-[9] grid w-full grid-cols-2 rounded-none border-b bg-card transition-all duration-300 ease-in-out">
            <TabsTrigger value="all" className={activeTabTriggerStyle}>{t('all')}</TabsTrigger>
            <TabsTrigger value="my-city" className={activeTabTriggerStyle}>{t('my_city')}</TabsTrigger>
          </TabsList>
          <div className="mx-auto w-full max-w-2xl">
            <TabsContent value="all">
              <PostFeed posts={allPosts} currentUser={currentUser} />
            </TabsContent>
            <TabsContent value="my-city">
              <PostFeed posts={cityPosts} currentUser={currentUser} />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </AppShell>
  );
}
