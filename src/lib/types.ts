
import type { LucideIcon } from "lucide-react";

export type User = {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  isPremium: boolean;
};

export type Post = {
  id: string;
  user: User;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  type: 'news' | 'problem';
  problemType?: 'بنية تحتية' | 'خدمات صحية' | 'خدمات بلدية' | 'خدمات ادارية';
  location?: string;
  stats: {
    likes: number;
    comments: number;
    views: number;
    shares: number;
  };
  isDone: boolean;
  createdAt: string;
};

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};
