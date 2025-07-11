
import type { LucideIcon } from "lucide-react";

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  handle: string;
  avatarUrl: string;
  isPremium: boolean;
  isAdmin?: boolean;
  birthDate?: Date;
  country?: string;
  cities?: string[]; // Changed from city: string
  governorate?: string;
  delegation?: string;
  sector?: string;
  occupation?: string;
  education?: string;
  rating?: number;
  reviewCount?: number;
  cityRating?: number; // This might be deprecated or re-thought
};

export type Comment = {
  id: string;
  user: User;
  content: string;
  createdAt: Date;
};

export type Post = {
  id: string;
  user: User;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  type: 'news' | 'problem' | 'notification' | 'ad';
  problemType?: 'infrastructure' | 'health' | 'transportation' | 'administrative' | 'other';
  location?: string; // Will be deprecated but kept for compatibility with old data
  governorate?: string;
  delegation?: string;
  sector?: string;
  problemStatus?: 'pending' | 'received' | 'solved';
  receivedByInfo?: { user: User; at: string };
  solvedByInfo?: { user: User; at:string };
  stats: {
    likes: number;
    comments: number;
    shares: number;
  };
  comments?: Comment[];
  createdAt: Date;
  coordinates?: { x: number; y: number };
};

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type Trend = {
  category: string;
  topic: string;
  postsCount: number;
};

export type CityRanking = {
  rank: number;
  city: string;
  population: number;
  totalReports: number;
  solvedReports: number;
  performanceScore: number;
  citizenRating: number;
};
