
"use client";

import { useParams, notFound } from "next/navigation";
import { useState, useEffect } from "react";
import AppShell from "@/components/app-shell";
import PostCard from "@/components/post-card";
import { mockPosts } from "@/lib/mock-data";
import { useAuth } from "@/context/auth-context";
import { useLanguage } from "@/context/language-context";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

function CommentCard({ comment }: { comment: any }) {
    const { t, language } = useLanguage();
    const fullName = `${comment.user.firstName} ${comment.user.lastName}`;
    const [timeAgo, setTimeAgo] = useState('');

    useEffect(() => {
        const calculateTimeAgo = (date: Date) => {
          const now = new Date();
          const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
          if (diffInSeconds < 60) return t('now');
          const diffInMinutes = Math.floor(diffInSeconds / 60);
          if (diffInMinutes < 60) return t('minutes_short', diffInMinutes);
          const diffInHours = Math.floor(diffInMinutes / 60);
          return t('hours_short', diffInHours);
        };
        setTimeAgo(calculateTimeAgo(comment.createdAt));
    }, [comment.createdAt, t, language]);


    return (
        <div className="flex items-start gap-3 border-b p-4">
            <Avatar className="h-10 w-10">
                <AvatarImage src={comment.user.avatarUrl} alt={fullName} />
                <AvatarFallback>{comment.user.firstName?.charAt(0)}{comment.user.lastName?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
                <div className="flex items-center gap-2 text-sm">
                    <span className="font-bold">{fullName}</span>
                    <span className="text-muted-foreground">{comment.user.handle}</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="text-muted-foreground">{timeAgo}</span>
                </div>
                <p className="mt-1">{comment.content}</p>
            </div>
        </div>
    )
}


export default function PostDetailPage() {
  const params = useParams();
  const { user } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();

  const postId = params.id as string;
  const post = mockPosts.find((p) => p.id === postId);

  if (!post) {
    notFound();
    return null;
  }
  
  // Create a modified post object that is not clamped
  const fullPost = { ...post, isClamped: false };

  return (
    <AppShell>
      <main className="w-full">
        <div className="flex items-center gap-4 border-b p-2">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
                <ArrowLeft />
            </Button>
            <h2 className="text-xl font-bold">{t('posts')}</h2>
        </div>
        
        {/* Pass the unclamped post to the card */}
        <PostCard post={fullPost} currentUser={user} isDetailView={true} />

        {/* Reply Section */}
        {user && (
            <div className="flex gap-3 border-b p-4">
                 <Avatar className="h-12 w-12">
                    <AvatarImage src={user.avatarUrl}  alt="User avatar" />
                    <AvatarFallback>{user.firstName?.charAt(0)}{user.lastName?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="w-full">
                    <Textarea placeholder={t('add_reply_placeholder')} className="mb-2" />
                    <div className="flex justify-end">
                         <Button>{t('replies')}</Button>
                    </div>
                </div>
            </div>
        )}

        {/* Comments Section */}
        <div className="flex flex-col">
            {post.comments && post.comments.map(comment => (
                <CommentCard key={comment.id} comment={comment} />
            ))}
        </div>
      </main>
    </AppShell>
  );
}

    