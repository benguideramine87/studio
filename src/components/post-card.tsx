
"use client";

import Image from "next/image";
import { MessageCircle, Eye, Share2, MoreHorizontal, CheckCircle2 } from "lucide-react";
import type { Post } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { useLanguage } from "@/context/language-context";

interface PostCardProps {
  post: Post;
  isPremiumUser: boolean;
}

const YellowCardIcon = () => (
    <svg aria-hidden="true" width="14" height="20" viewBox="0 0 14 20" className="h-5 w-auto -rotate-12" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 0C0.895431 0 0 0.895431 0 2V18C0 19.1046 0.895431 20 2 2H12C13.1046 20 14 19.1046 14 18V2C14 0.895431 13.1046 0 12 0H2Z"/>
    </svg>
);

const RedCardIcon = () => (
    <svg aria-hidden="true" width="14" height="20" viewBox="0 0 14 20" className="h-5 w-auto -rotate-12" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
         <path d="M2 0C0.895431 0 0 0.895431 0 2V18C0 19.1046 0.895431 20 2 2H12C13.1046 20 14 19.1046 14 18V2C14 0.895431 13.1046 0 12 0H2Z"/>
    </svg>
);


export default function PostCard({ post, isPremiumUser }: PostCardProps) {
  const { t } = useLanguage();

  return (
    <Card className={cn("w-full overflow-hidden transition-colors")}>
      <CardContent className="p-4 pb-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={post.user.avatarUrl} alt={post.user.name} data-ai-hint="person avatar" />
            <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 flex-wrap min-w-0">
                <span className="font-bold text-base truncate">{post.user.name}</span>
                {post.user.isPremium && <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />}
                <span className="text-muted-foreground truncate">{post.user.handle}</span>
                <span className="text-muted-foreground flex-shrink-0">· {post.createdAt}</span>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
            
             {post.type === 'problem' && (
              <div className="mt-2 flex gap-2 flex-wrap items-center">
                 {post.problemType && <Badge variant="destructive">{t(post.problemType as any)}</Badge>}
                 {post.location && <Badge variant="secondary">{post.location}</Badge>}
                 {post.isDone && <Badge className="border-transparent bg-green-600 text-primary-foreground hover:bg-green-600/80">{t('done')}</Badge>}
              </div>
            )}
            
            <p className="mt-2 whitespace-pre-wrap text-foreground">{post.content}</p>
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
                <Button variant="ghost" size="sm" className="gap-1 px-2 text-yellow-400 hover:text-yellow-500">
                    <YellowCardIcon />
                    <span>{post.stats.yellowCards}</span>
                </Button>
                <Button variant="ghost" size="sm" className="gap-1 px-2 text-red-500 hover:text-red-600">
                    <RedCardIcon />
                    <span>{post.stats.redCards}</span>
                </Button>
            </div>
          
            <div className="flex items-center">
                <Button variant="ghost" size="sm" className="gap-1 px-2">
                    <MessageCircle className="h-5 w-5" />
                    <span>{post.stats.comments}</span>
                </Button>
                <Button variant="ghost" size="sm" className="gap-1 px-2">
                    <Eye className="h-5 w-5" />
                    <span>{post.stats.views}</span>
                </Button>
                <Button variant="ghost" size="sm" className="gap-1 px-2">
                    <Share2 className="h-5 w-5" />
                    <span>{post.stats.shares}</span>
                </Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
