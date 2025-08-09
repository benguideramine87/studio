
"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { MessageCircle, MoreVertical, CheckCircle2, ThumbsUp, Repeat, Upload, Flag, UserMinus, UserPlus, MapPin, Bookmark, Link as LinkIcon, Twitter, Facebook } from "lucide-react";
import type { Post, User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { useLanguage } from "@/context/language-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Skeleton } from "./ui/skeleton";
import Link from "next/link";

interface PostCardProps {
  post: Post;
  currentUser: User | null;
  isDetailView?: boolean;
}

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);


function StatusUpdate({ user, timestamp, label }: { user: User; timestamp: string; label: string }) {
  const fullName = `${user.firstName} ${user.lastName}`;
  return (
    <div className="flex items-center gap-2 rounded-md bg-muted/50 p-2">
      <Avatar className="h-8 w-8">
        <img src={user.avatarUrl} alt={fullName} className="aspect-square h-full w-full" />
        <AvatarFallback>{user.firstName?.charAt(0)}{user.lastName?.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="text-sm">
        <p className="text-muted-foreground">{label} <span className="font-bold text-foreground">{fullName}</span></p>
        <p className="text-xs text-muted-foreground">{timestamp}</p>
      </div>
    </div>
  );
}


export default function PostCard({ post, currentUser, isDetailView = false }: PostCardProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const router = useRouter();
  
  const [problemStatus, setProblemStatus] = useState(post.problemStatus);
  const [receivedBy, setReceivedBy] = useState(post.receivedByInfo);
  const [solvedBy, setSolvedBy] = useState(post.solvedByInfo);
  
  const [likes, setLikes] = useState(post.stats.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [reposts, setReposts] = useState(post.stats.shares);
  const [isReposted, setIsReposted] = useState(false);
  
  const [timeAgo, setTimeAgo] = useState("");
  const [fullDate, setFullDate] = useState("");
  
  const isAd = post.type === 'ad';

  useEffect(() => {
    const formatTimeAgo = (date: Date) => {
      const now = new Date();
      const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

      if (diffInSeconds < 10) {
        return t('now');
      }
      if (diffInSeconds < 60) {
        return t('seconds_short', diffInSeconds);
      }
      
      const diffInMinutes = Math.floor(diffInSeconds / 60);
      if (diffInMinutes < 60) {
        return t('minutes_short', diffInMinutes);
      }

      const diffInHours = Math.floor(diffInMinutes / 60);
      if (diffInHours < 24) {
        return t('hours_short', diffInHours);
      }
      
      const diffInDays = Math.floor(diffInHours / 24);
      if (diffInDays < 7) {
        return t('days_short', diffInDays);
      }
      
      const formatter = new Intl.DateTimeFormat(
        language === 'arabic' ? 'ar-SA' : language === 'english' ? 'en-US' : 'fr-FR', 
        { 
          month: 'short', 
          day: 'numeric',
        }
      );
      return formatter.format(date);
    };

    const formatFullDate = (date: Date) => {
      const locale = language === 'arabic' ? 'ar-SA' : language === 'english' ? 'en-US' : 'fr-FR';
      const formatter = new Intl.DateTimeFormat(locale, { 
        dateStyle: 'long',
        timeStyle: 'short',
      });
      return formatter.format(date);
    };

    setTimeAgo(formatTimeAgo(post.createdAt));
    setFullDate(formatFullDate(post.createdAt));
  }, [post.createdAt, language, t]);

  const postUserFullName = `${post.user.firstName} ${post.user.lastName}`;

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    setLikes(newLikedState ? likes + 1 : likes - 1);
  };
  
  const handleRepostClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
    const newRepostedState = !isReposted;
    setIsReposted(newRepostedState);
    setReposts(newRepostedState ? reposts + 1 : reposts - 1);
  };
  
  const handleCopyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const postUrl = `${window.location.origin}/post/${post.id}`;
    navigator.clipboard.writeText(postUrl).then(() => {
        toast({ title: t('link_copied') });
    }).catch(err => {
        console.error('Failed to copy link: ', err);
        toast({ title: t('copy_failed'), variant: 'destructive' });
    });
  };

  const handleShareWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const postUrl = `${window.location.origin}/post/${post.id}`;
    const message = encodeURIComponent(`${post.content}\n\n${postUrl}`);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleShareTwitter = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const postUrl = encodeURIComponent(`${window.location.origin}/post/${post.id}`);
    const text = encodeURIComponent(post.content.substring(0, 250)); // Twitter has char limits
    const twitterUrl = `https://twitter.com/intent/tweet?url=${postUrl}&text=${text}`;
    window.open(twitterUrl, '_blank');
  };

  const handleShareFacebook = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const postUrl = encodeURIComponent(`${window.location.origin}/post/${post.id}`);
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${postUrl}`;
    window.open(facebookUrl, '_blank');
  };

  const handleReportPost = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    // In a real app, this would send a report to the backend.
    // For now, we'll just show a toast.
    toast({
      title: t('report_post_success'),
      description: t('report_post_success_desc'),
    });
    console.log(`Post ${post.id} reported!`);
  }

  const handleAuthAction = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    e.preventDefault();
    if (!currentUser?.isPremium) {
       toast({
        title: t('officials_only_toast'),
        variant: "destructive"
      });
      return;
    }
    action();
  };
  
  const handleReceiveClick = (e: React.MouseEvent) => {
    handleAuthAction(e, () => {
      if (problemStatus === 'pending') {
        setProblemStatus('received');
        setReceivedBy({ user: currentUser!, at: t('now') || 'الآن' });
      }
    });
  };
  
  const handleSolveClick = (e: React.MouseEvent) => {
     handleAuthAction(e, () => {
        if (problemStatus === 'received') {
            setProblemStatus('solved');
            setSolvedBy({ user: currentUser!, at: t('now') || 'الآن' });
        }
    });
  };
  
  const CardWrapper = ({ children }: { children: React.ReactNode }) => {
    if (isDetailView || isAd) {
      return (
        <Card className="rounded-none border-x-0 border-t-0 border-b transition-colors">
            {children}
        </Card>
      );
    }
    return (
        <Link href={`/post/${post.id}`} className="block hover:bg-muted/50 transition-colors">
            <Card className="rounded-none border-x-0 border-t-0 border-b cursor-pointer">
                {children}
            </Card>
        </Link>
    );
  }

  const postTypeLabel = post.type === 'problem' ? 'problem' : 'post';


  return (
    <CardWrapper>
      <CardContent className="p-4 pb-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12">
            <img src={post.user.avatarUrl} alt={postUserFullName} className="aspect-square h-full w-full" />
            <AvatarFallback>{post.user.firstName?.charAt(0)}{post.user.lastName?.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                    <span className="font-bold text-base truncate">{postUserFullName}</span>
                    {post.user.isPremium && <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />}
                    <span className="text-muted-foreground text-sm truncate hidden sm:inline">{post.user.handle}</span>
                </div>
                {!isAd && (
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <Badge variant="outline" className="whitespace-nowrap text-primary border-primary">{t(postTypeLabel)}</Badge>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0" onClick={(e) => { e.stopPropagation(); e.preventDefault(); }}>
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" onClick={(e) => { e.stopPropagation(); e.preventDefault(); }}>
                            <DropdownMenuItem>
                                <Bookmark className="mr-2 h-4 w-4" />
                                <span>{t('save_post')}</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <UserPlus className="mr-2 h-4 w-4" />
                                <span>{t('follow_user')}</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <UserMinus className="mr-2 h-4 w-4" />
                                <span>{t('unfollow_user')}</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={handleReportPost}>
                                <Flag className="mr-2 h-4 w-4 text-destructive" />
                                <span className="text-destructive">{t('report_post')}</span>
                            </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                )}
            </div>

            {isAd ? (
              <span className="text-xs text-muted-foreground">{t('advertisement')}</span>
            ) : (
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                {timeAgo ? (
                                    <span className="hover:underline cursor-default">{timeAgo}</span>
                                ) : (
                                    <Skeleton className="h-4 w-12" />
                                )}
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{fullDate}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>

                    {post.location && (
                    <>
                        <span>·</span>
                        <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{post.location}</span>
                        </div>
                    </>
                    )}
                </div>
            )}


            <div className="mt-2 text-start">
                {post.type === 'problem' && post.problemType && (
                    <p className="font-bold text-foreground">
                        {t('problem')} {t(post.problemType as any)}
                    </p>
                )}
                <div className={cn(
                    "whitespace-pre-wrap text-foreground",
                    !isDetailView && "line-clamp-3"
                )}>
                    {post.content}
                </div>
            </div>
            
            {post.type === 'problem' && (
                <div className="mt-4 space-y-3">
                    {receivedBy && <StatusUpdate user={receivedBy.user} timestamp={receivedBy.at} label={t('received_by_line')} />}
                    {solvedBy && <StatusUpdate user={solvedBy.user} timestamp={solvedBy.at} label={t('solved_by_line')} />}
                    
                    <div className="flex gap-2 flex-wrap items-center">
                        {problemStatus === 'pending' && (
                            <Badge onClick={handleReceiveClick} variant={'outline'} className="cursor-pointer transition-colors border-gray-400 text-gray-500 dark:border-gray-600 dark:text-gray-400 hover:bg-muted/10">
                                {t('click_when_received')}
                            </Badge>
                        )}
                        {problemStatus === 'received' && (
                            <Badge onClick={handleSolveClick} className="cursor-pointer bg-orange-500 text-white border-transparent hover:bg-orange-500/90">
                                {t('click_when_solved')}
                            </Badge>
                        )}
                        {problemStatus === 'solved' && (
                            <Badge variant='default' className="cursor-default bg-green-600 text-primary-foreground hover:bg-green-600/80">
                                {t('problem_solved')}
                            </Badge>
                        )}
                    </div>
                </div>
            )}

          </div>
        </div>
      </CardContent>

      {post.mediaUrl && (
        <div className="mt-2 relative aspect-video">
          <img
            src={post.mediaUrl}
            alt="Post media"
            className="w-full h-full object-cover"
            data-ai-hint={isAd ? "advertisement house" : "pothole street"}
          />
        </div>
      )}

      {!isAd && (
        <CardContent className="p-4 pt-2">
          <div className="flex items-center justify-around text-muted-foreground">
              <Button variant="ghost" size="sm" className="gap-1 px-2 group" onClick={handleLikeClick}>
                  <ThumbsUp className={cn("h-5 w-5 transition-colors group-hover:text-primary", isLiked ? "text-primary fill-primary" : "")} />
                  <span className="transition-colors group-hover:text-primary">{likes}</span>
              </Button>
            
              <Button variant="ghost" size="sm" className="gap-1 px-2 group" onClick={(e) => { e.stopPropagation(); e.preventDefault(); router.push(`/post/${post.id}`) }}>
                  <MessageCircle className="h-5 w-5 transition-colors group-hover:text-primary" />
                  <span className="transition-colors group-hover:text-primary">{post.stats.comments}</span>
              </Button>

              <Button variant="ghost" size="sm" className="gap-1 px-2 group" onClick={handleRepostClick}>
                  <Repeat className={cn("h-5 w-5 transition-colors group-hover:text-green-500", isReposted ? "text-green-500" : "")} />
                  <span className={cn("transition-colors group-hover:text-green-500", isReposted ? "text-green-500" : "")}>{reposts}</span>
              </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 group" onClick={(e) => { e.stopPropagation(); e.preventDefault(); }}>
                    <Upload className="h-5 w-5 transition-colors group-hover:text-primary" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" onClick={(e) => { e.stopPropagation(); e.preventDefault(); }}>
                  <DropdownMenuItem onClick={handleShareTwitter}>
                      <Twitter className="mr-2 h-4 w-4" />
                      <span>{t('share_twitter')}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleShareFacebook}>
                      <Facebook className="mr-2 h-4 w-4" />
                      <span>{t('share_facebook')}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleShareWhatsApp}>
                      <WhatsAppIcon />
                      <span>{t('share_whatsapp')}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleCopyLink}>
                      <LinkIcon className="mr-2 h-4 w-4" />
                      <span>{t('copy_link')}</span>
                  </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

          </div>
        </CardContent>
      )}

    </CardWrapper>
  );
}
