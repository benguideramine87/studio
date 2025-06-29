"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, MoreVertical, CheckCircle2, ThumbsUp, Share2, Flag, UserMinus, UserPlus, MapPin, Bookmark } from "lucide-react";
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

interface PostCardProps {
  post: Post;
  currentUser: User | null;
}

const YellowCardIcon = ({ className }: { className?: string }) => (
    <svg aria-hidden="true" width="14" height="20" viewBox="0 0 14 20" className={cn("h-5 w-auto rotate-[12deg]", className)} xmlns="http://www.w3.org/2000/svg">
        <path d="M2 0 C 0.895431 0 0 0.895431 0 2 V 18 C 0 19.1046 0.895431 20 2 20 H 12 C 13.1046 20 14 19.1046 14 18 V 2 C 14 0.895431 13.1046 0 12 0 H 2 Z" fill="currentColor"/>
    </svg>
);

const RedCardIcon = ({ className }: { className?: string }) => (
    <svg aria-hidden="true" width="14" height="20" viewBox="0 0 14 20" className={cn("h-5 w-auto rotate-[12deg]", className)} xmlns="http://www.w3.org/2000/svg">
         <path d="M2 0 C 0.895431 0 0 0.895431 0 2 V 18 C 0 19.1046 0.895431 20 2 20 H 12 C 13.1046 20 14 19.1046 14 18 V 2 C 14 0.895431 13.1046 0 12 0 H 2 Z" fill="currentColor"/>
    </svg>
);

function StatusUpdate({ user, timestamp, label }: { user: User; timestamp: string; label: string }) {
  const fullName = `${user.firstName} ${user.lastName}`;
  return (
    <div className="flex items-center gap-2 rounded-md bg-muted/50 p-2">
      <Avatar className="h-8 w-8">
        <AvatarImage src={user.avatarUrl} alt={fullName} />
        <AvatarFallback>{user.firstName?.charAt(0)}{user.lastName?.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="text-sm">
        <p className="text-muted-foreground">{label} <span className="font-bold text-foreground">{fullName}</span></p>
        <p className="text-xs text-muted-foreground">{timestamp}</p>
      </div>
    </div>
  );
}


export default function PostCard({ post, currentUser }: PostCardProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [animatingIcon, setAnimatingIcon] = useState<'yellow' | 'red' | null>(null);
  
  const [problemStatus, setProblemStatus] = useState(post.problemStatus);
  const [receivedBy, setReceivedBy] = useState(post.receivedByInfo);
  const [solvedBy, setSolvedBy] = useState(post.solvedByInfo);
  const [likes, setLikes] = useState(post.stats.likes);
  const [isLiked, setIsLiked] = useState(false);
  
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


  const handleCardAnimation = (iconType: 'yellow' | 'red') => {
    if (animatingIcon) return;

    if (navigator.vibrate) {
      navigator.vibrate(100);
    }

    setAnimatingIcon(iconType);

    const animationDuration = 800;
    setTimeout(() => {
      setAnimatingIcon(null);
    }, animationDuration);
  };

  const handleLikeClick = () => {
    if (navigator.vibrate) {
        navigator.vibrate(100);
    }
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    setLikes(newLikedState ? likes + 1 : likes - 1);
  };
  
  const handleAuthAction = (action: () => void) => {
    if (!currentUser?.isPremium) {
       toast({
        title: t('officials_only_toast'),
        variant: "destructive"
      });
      return;
    }
    action();
  };
  
  const handleReceiveClick = () => {
    handleAuthAction(() => {
      if (problemStatus === 'pending') {
        setProblemStatus('received');
        setReceivedBy({ user: currentUser!, at: t('now') || 'الآن' });
      }
    });
  };
  
  const handleSolveClick = () => {
     handleAuthAction(() => {
        if (problemStatus === 'received') {
            setProblemStatus('solved');
            setSolvedBy({ user: currentUser!, at: t('now') || 'الآن' });
        }
    });
  };


  return (
    <Card className="rounded-none border-x-0 border-t-0 border-b transition-colors">
      <CardContent className="p-4 pb-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={post.user.avatarUrl} alt={postUserFullName} data-ai-hint="person avatar" />
            <AvatarFallback>{post.user.firstName?.charAt(0)}{post.user.lastName?.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                    <span className="font-bold text-base truncate">{postUserFullName}</span>
                    {post.user.isPremium && <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />}
                    <span className="text-muted-foreground text-sm truncate">{post.user.handle}</span>
                </div>
                {!isAd && (
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <Badge variant="outline" className="whitespace-nowrap text-primary border-primary">{t(post.type)}</Badge>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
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
                            <DropdownMenuItem>
                                <Flag className="mr-2 h-4 w-4" />
                                <span>{t('report_post')}</span>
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
                <p className="whitespace-pre-wrap text-foreground">
                    {post.content}
                </p>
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
        <div className="mt-2">
          <Image
            src={post.mediaUrl}
            alt="Post media"
            width={600}
            height={400}
            className="h-auto w-full object-cover"
            data-ai-hint={isAd ? "advertisement house" : "pothole street"}
          />
        </div>
      )}

      {!isAd && (
        <CardContent className="p-4 pt-2">
          <div className="flex flex-nowrap items-center justify-between text-muted-foreground">
              <div className="flex items-center">
                  <Button variant="ghost" size="sm" className="gap-1 px-2" onClick={handleLikeClick}>
                      <ThumbsUp className={cn("h-5 w-5", isLiked ? "text-primary fill-primary" : "text-primary")} />
                      <span className="text-muted-foreground">{likes}</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-1 px-2 text-yellow-400 hover:text-yellow-500" onClick={() => handleCardAnimation('yellow')}>
                      <YellowCardIcon />
                      <span className="text-muted-foreground">{post.stats.yellowCards}</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-1 px-2 text-red-500 hover:text-red-600" onClick={() => handleCardAnimation('red')}>
                      <RedCardIcon />
                      <span className="text-muted-foreground">{post.stats.redCards}</span>
                  </Button>
              </div>
            
              <div className="flex items-center">
                  <Button variant="ghost" size="sm" className="gap-1 px-2">
                      <MessageCircle className="h-5 w-5" />
                      <span className="text-muted-foreground">{post.stats.comments}</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-1 px-2">
                      <Share2 className="h-5 w-5" />
                      <span className="text-muted-foreground">{post.stats.shares}</span>
                  </Button>
              </div>
          </div>
        </CardContent>
      )}

      {animatingIcon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-300/50">
          <div className={cn('animate-pop')}>
            {animatingIcon === 'yellow' && <YellowCardIcon className="!h-64 !w-auto text-yellow-400" />}
            {animatingIcon === 'red' && <RedCardIcon className="!h-64 !w-auto text-red-500" />}
          </div>
        </div>
      )}
    </Card>
  );
}
