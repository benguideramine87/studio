
"use client";

import Image from "next/image";
import { useState, useMemo } from "react";
import AppShell from "@/components/app-shell";
import { useLanguage } from "@/context/language-context";
import { mockPosts } from "@/lib/mock-data";
import { Map as MapIcon, MapPin, Search } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { Post } from "@/lib/types";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/context/auth-context";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { subDays, subMonths } from "date-fns";


function getPinColor(post: Post): string {
    if (post.type === 'problem') {
        switch (post.problemStatus) {
            case 'pending': return 'text-destructive'; // Red
            case 'received': return 'text-yellow-500'; // Yellow
            case 'solved': return 'text-green-600'; // Green
            default: return 'text-muted-foreground';
        }
    }
    if (post.type === 'ad') {
        return 'text-purple-500';
    }
    return 'text-primary'; // Blue for news/notification
}

function MapPostPopover({ post }: { post: Post }) {
    const { t } = useLanguage();
    const postUserFullName = `${post.user.firstName} ${post.user.lastName}`;

    let title = post.content;
    if (post.type === 'problem' && post.problemType) {
       title = `${t('problem')} ${t(post.problemType as any)}`;
    } else if (post.type === 'news') {
       title = t('news');
    } else if (post.type === 'ad') {
       title = t('advertisement');
    }

    return (
        <div className="flex items-start gap-3">
            <Avatar className="h-10 w-10">
                <AvatarImage src={post.user.avatarUrl} alt={postUserFullName} data-ai-hint="person avatar" />
                <AvatarFallback>{post.user.firstName?.charAt(0)}{post.user.lastName?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="space-y-1">
                <h4 className="text-sm font-semibold">{title}</h4>
                <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.content}
                </p>
                {post.location && (
                    <div className="flex items-center pt-2">
                        <MapPin className="mr-2 h-4 w-4 opacity-70" />{" "}
                        <span className="text-xs text-muted-foreground">
                            {post.location}
                        </span>
                    </div>
                )}
            </div>
        </div>
    )
}

export default function MapPage() {
    const { t } = useLanguage();
    const { user } = useAuth();
    
    const [citySearch, setCitySearch] = useState("");
    const [selectedCity, setSelectedCity] = useState(user?.homeLocation?.city || "تونس");
    const [timeRange, setTimeRange] = useState("all");

    const posts = useMemo(() => {
        const now = new Date();
        let cutoffDate: Date | null = null;

        switch(timeRange) {
            case 'day':
                cutoffDate = subDays(now, 1);
                break;
            case 'week':
                cutoffDate = subDays(now, 7);
                break;
            case 'month':
                cutoffDate = subMonths(now, 1);
                break;
            case '3months':
                cutoffDate = subMonths(now, 3);
                break;
            case 'all':
            default:
                cutoffDate = null;
                break;
        }

        return mockPosts.filter(p => {
            const cityMatch = p.coordinates && p.location?.includes(selectedCity);
            if (!cityMatch) {
                return false;
            }

            if (cutoffDate && p.createdAt < cutoffDate) {
                return false;
            }

            return true;
        });
    }, [selectedCity, timeRange]);
    
    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // In a real app, you might have more complex logic to find a city
        // For now, we'll just set the searched city or default back.
        setSelectedCity(citySearch || (user?.homeLocation?.city || "تونس"));
    };

    return (
        <AppShell>
            <main className="w-full">
                <div className="border-b p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-xl font-bold flex items-center gap-2">
                            <MapIcon className="h-6 w-6" /> {t('map_for_city', selectedCity)}
                        </h1>
                        <p className="text-muted-foreground">{t('interactive_map_desc')}</p>
                    </div>
                     <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                        <form onSubmit={handleSearch} className="relative w-full sm:w-auto">
                            <Search className="absolute left-3 right-auto rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input 
                                placeholder={t('search_by_city')} 
                                className="pl-10 rtl:pr-10 w-full sm:w-[180px]" 
                                value={citySearch}
                                onChange={(e) => setCitySearch(e.target.value)}
                            />
                        </form>
                        <Select value={timeRange} onValueChange={setTimeRange}>
                            <SelectTrigger className="w-full sm:w-[180px]">
                                <SelectValue placeholder={t('time_range')} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="day">{t('last_24_hours')}</SelectItem>
                                <SelectItem value="week">{t('last_week')}</SelectItem>
                                <SelectItem value="month">{t('last_month')}</SelectItem>
                                <SelectItem value="3months">{t('last_3_months')}</SelectItem>
                                <SelectItem value="all">{t('all_time')}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="relative w-full h-[calc(100vh-238px)] lg:h-[calc(100vh-126px)]">
                    <Image
                        src="https://placehold.co/1200x800.png"
                        alt="City Map"
                        layout="fill"
                        objectFit="cover"
                        className="opacity-50"
                        data-ai-hint="city map"
                    />
                    <div className="absolute inset-0">
                        {posts.map((post) => (
                            post.coordinates && (
                                <Popover key={post.id}>
                                    <PopoverTrigger asChild>
                                        <button
                                            style={{
                                                left: `${post.coordinates.x}%`,
                                                top: `${post.coordinates.y}%`,
                                            }}
                                            className="absolute -translate-x-1/2 -translate-y-1/2 transform transition-transform hover:scale-125 focus:outline-none"
                                            aria-label={`Post by ${post.user.handle}`}
                                        >
                                            <MapPin className={cn("h-8 w-8 drop-shadow-lg", getPinColor(post))} fill="currentColor" />
                                        </button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-80">
                                        <MapPostPopover post={post} />
                                    </PopoverContent>
                                </Popover>
                            )
                        ))}
                    </div>
                </div>
            </main>
        </AppShell>
    );
}
