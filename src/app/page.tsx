
"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import AppShell from "@/components/app-shell";
import PostCard from "@/components/post-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockPosts } from "@/lib/mock-data";
import type { Post, User } from "@/lib/types";
import { useLanguage } from "@/context/language-context";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";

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
  
  const cityPosts = useMemo(() => {
    const userCities = currentUser?.cities;
    
    // If user has followed cities, filter posts by those cities.
    if (userCities && userCities.length > 0) {
      return mockPosts.filter(p => 
        userCities.some(city => p.location?.includes(city))
      );
    }
    
    // If no cities are followed or user is not logged in, show posts from a default city.
    return mockPosts.filter(p => p.location?.includes('تونس'));

  }, [currentUser?.cities]);

  const [activeTab, setActiveTab] = useState("my-city");

  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== "undefined" && window.innerWidth < 1024) {
        const currentScrollY = window.scrollY;
        if (currentScrollY > lastScrollY.current && currentScrollY > 56) {
          setIsNavbarVisible(false);
        } else {
          setIsNavbarVisible(true);
        }
        lastScrollY.current = currentScrollY;
      } else {
        setIsNavbarVisible(true);
      }
    };

    window.addEventListener("scroll", controlNavbar);
    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, []);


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

    if (activeTab === 'all' && isRightSwipe) {
      setActiveTab('my-city');
    }

    if (activeTab === 'my-city' && isLeftSwipe) {
      setActiveTab('all');
    }
    
    touchStartX.current = 0;
    touchStartY.current = 0;
  };

  const activeTabTriggerStyle = "rounded-none text-black dark:text-white data-[state=active]:bg-card data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:font-bold data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:text-base";

  return (
    <AppShell>
      <main 
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        className="w-full"
      >
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className={cn(
              "sticky z-[9] grid w-full grid-cols-2 rounded-none border-b bg-card/80 backdrop-blur-sm transition-all duration-300 ease-in-out lg:top-0",
              isNavbarVisible ? "top-14" : "-top-10"
            )}>
             <TabsTrigger value="my-city" className={activeTabTriggerStyle}>{t('my_city')}</TabsTrigger>
            <TabsTrigger value="all" className={activeTabTriggerStyle}>{t('all')}</TabsTrigger>
          </TabsList>
          <TabsContent value="my-city">
            <PostFeed posts={cityPosts} currentUser={currentUser} />
          </TabsContent>
          <TabsContent value="all">
            <PostFeed posts={allPosts} currentUser={currentUser} />
          </TabsContent>
        </Tabs>
      </main>
    </AppShell>
  );
}
