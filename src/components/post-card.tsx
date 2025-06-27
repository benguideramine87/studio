
"use client";

import Image from "next/image";
import { useState } from "react";
import { MessageCircle, MoreHorizontal, CheckCircle2, ThumbsUp, Share2, Flag, UserMinus, UserPlus } from "lucide-react";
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

interface PostCardProps {
  post: Post;
  currentUser: User;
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


export default function PostCard({ post, currentUser }: PostCardProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [animatingCard, setAnimatingCard] = useState<'yellow' | 'red' | null>(null);
  const [isDone, setIsDone] = useState(post.isDone);
  const [solvedBy, setSolvedBy] = useState(post.solvedBy);

  const handleCardClick = (cardType: 'yellow' | 'red') => {
    if (animatingCard) return;
    setAnimatingCard(cardType);
    setTimeout(() => {
      setAnimatingCard(null);
    }, 1200);
  };
  
  const handleDoneClick = () => {
    if (currentUser.isPremium) {
        if (!isDone) {
            setIsDone(true);
            setSolvedBy(currentUser.name);
        }
    } else {
        toast({
            description: t('officials_only_toast'),
            variant: "destructive"
        });
    }
  };


  return (
    <Card className="rounded-none border-x-0 border-t-0 border-b transition-colors">
      <CardContent className="p-4 pb-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={post.user.avatarUrl} alt={post.user.name} data-ai-hint="person avatar" />
            <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                    <span className="font-bold text-base truncate">{post.user.name}</span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                        {post.user.isPremium && <CheckCircle2 className="h-4 w-4 text-primary" />}
                        <span className="text-muted-foreground">· {post.createdAt}</span>
                         {post.type === 'problem' && (
                            <Badge variant="outline" className="whitespace-nowrap text-destructive border-destructive">{t('problem')}</Badge>
                        )}
                        {post.type === 'news' && (
                            <Badge variant="outline" className="whitespace-nowrap text-primary border-primary">{t('news')}</Badge>
                        )}
                        {post.type === 'announcement' && (
                            <Badge variant="outline" className="whitespace-nowrap text-yellow-600 border-yellow-500">{t('announcement')}</Badge>
                        )}
                    </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                        <MoreHorizontal className="h-4 w-4" />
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
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                        <Flag className="mr-2 h-4 w-4" />
                        <span>{t('report_post')}</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {post.type === 'problem' && (
              <div className="mt-2 flex gap-2 flex-wrap items-center">
                 {post.location && <Badge variant="secondary">{post.location}</Badge>}
                 
                 {isDone ? (
                    <Badge variant='default' className="border-transparent bg-green-600 text-primary-foreground hover:bg-green-600/80 cursor-default">
                        {t('problem_solved')} {solvedBy && `${t('by')} ${solvedBy}`}
                    </Badge>
                 ) : (
                    <Badge
                        onClick={handleDoneClick}
                        variant={'outline'}
                        className={cn(
                            "cursor-pointer transition-colors",
                            "border-gray-400 text-gray-500 dark:border-gray-600 dark:text-gray-400 hover:bg-muted/10"
                        )}
                    >
                        {t('problem_not_solved')}
                    </Badge>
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
            data-ai-hint="pothole street"
          />
        </div>
      )}

      <CardContent className="p-4 pt-2">
        <div className="flex flex-nowrap items-center justify-between text-muted-foreground">
            <div className="flex items-center">
                <Button variant="ghost" size="sm" className="gap-1 px-2 text-primary hover:text-primary/90">
                    <ThumbsUp className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">{post.stats.likes}</span>
                </Button>
                <Button variant="ghost" size="sm" className="gap-1 px-2 text-yellow-400 hover:text-yellow-500" onClick={() => handleCardClick('yellow')}>
                    <YellowCardIcon />
                    <span className="text-muted-foreground">{post.stats.yellowCards}</span>
                </Button>
                <Button variant="ghost" size="sm" className="gap-1 px-2 text-red-500 hover:text-red-600" onClick={() => handleCardClick('red')}>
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
      {animatingCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fade-in-out-fast">
          <div className="animate-scale-up-down-fast">
            {animatingCard === 'yellow' && <YellowCardIcon className="!h-64 !w-auto text-yellow-400" />}
            {animatingCard === 'red' && <RedCardIcon className="!h-64 !w-auto text-red-500" />}
          </div>
        </div>
      )}
    </Card>
  );
}
