
import type { LucideIcon } from "lucide-react";

export type LocationInfo = {
  country: string;
  governorate?: string;
  delegation?: string;
  sector?: string;
  city?: string;
};

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  handle: string;
  avatarUrl: string;
  isPremium: boolean;
  isAdmin?: boolean;
  birthDate?: Date;
  homeLocation: LocationInfo;
  workLocation?: LocationInfo;
  occupation?: string;
  education?: string;
  // Deprecated, use homeLocation and workLocation instead
  country?: string; 
  cities?: string[];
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
  type: 'post' | 'problem' | 'ad'; // Simplified post types
  problemType?: 'infrastructure' | 'municipal_services' | 'health_services' | 'administrative_services' | 'transport_services' | 'other';
  location: string;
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
