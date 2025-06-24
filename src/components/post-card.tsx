
"use client";

import Image from "next/image";
import { Heart, MessageCircle, Eye, Share2, CheckCircle2, MoreHorizontal } from "lucide-react";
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

export default function PostCard({ post, isPremiumUser }: PostCardProps) {
  const { t } = useLanguage();

  return (
    <Card 
      className={cn("w-full overflow-hidden transition-colors", post.isDone && "bg-done border-green-200 dark:border-green-800")}
      data-done={post.isDone}
    >
      <CardContent className="p-4">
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
            <p className="mt-1 whitespace-pre-wrap text-foreground">{post.content}</p>
            {post.type === 'problem' && post.problemType && (
              <div className="mt-2 flex gap-2 flex-wrap">
                 <Badge variant="destructive">{t(post.problemType as any)}</Badge>
                 <Badge variant="secondary">{post.location}</Badge>
              </div>
            )}
            {post.mediaUrl && (
              <div className="mt-3 overflow-hidden rounded-lg border">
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
            <div className="mt-4 flex flex-wrap justify-around text-muted-foreground">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <Heart className="h-5 w-5" />
                <span>{post.stats.likes}</span>
              </Button>
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                <span>{post.stats.comments}</span>
              </Button>
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                <span>{post.stats.views}</span>
              </Button>
               <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <Share2 className="h-5 w-5" />
                <span>{post.stats.shares}</span>
              </Button>
              {isPremiumUser && post.type === 'problem' && !post.isDone && (
                <Button variant="ghost" size="sm" className="flex items-center gap-2 text-green-600 hover:text-green-700">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>{t('done')}</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
