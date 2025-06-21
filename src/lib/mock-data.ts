
import type { User, Post } from './types';

export const mockUser: User = {
  id: 'user-1',
  name: 'أحمد محمود',
  handle: '@ahmad_mahmoud',
  avatarUrl: 'https://placehold.co/100x100.png',
  isPremium: true,
};

export const mockUsers: User[] = [
  mockUser,
  {
    id: 'user-2',
    name: 'فاطمة الزهراء',
    handle: '@fatima_z',
    avatarUrl: 'https://placehold.co/100x100.png',
    isPremium: false,
  },
  {
    id: 'user-3',
    name: 'خالد عبد الله',
    handle: '@khalid_a',
    avatarUrl: 'https://placehold.co/100x100.png',
    isPremium: false,
  },
   {
    id: 'user-4',
    name: 'بلدية الرياض',
    handle: '@RiyadhMunicipality',
    avatarUrl: 'https://placehold.co/100x100.png',
    isPremium: true,
  },
];

export const mockPosts: Post[] = [
  {
    id: 'post-1',
    user: mockUsers[1],
    content: 'حفرة خطيرة في شارع الملك فهد، تسببت في أضرار لعدة سيارات. نرجو الإصلاح العاجل.',
    mediaUrl: 'https://placehold.co/600x400.png',
    mediaType: 'image',
    type: 'problem',
    problemType: 'بنية تحتية',
    location: 'الرياض, السعودية',
    stats: {
      likes: 120,
      comments: 34,
      views: 1500,
      shares: 12,
    },
    isDone: false,
    createdAt: '2h ago',
  },
  {
    id: 'post-2',
    user: mockUsers[3],
    content: 'تم بحمد الله إصلاح الحفرة في شارع الملك فهد. شكراً لجهود بلدية الرياض وتعاون السكان.',
    type: 'news',
    location: 'الرياض, السعودية',
    stats: {
      likes: 250,
      comments: 50,
      views: 3200,
      shares: 25,
    },
    isDone: true,
    createdAt: '1h ago',
  },
  {
    id: 'post-3',
    user: mockUsers[2],
    content: 'تكدس النفايات في حديقة الياسمين منذ أسبوع. الرائحة لا تطاق والحشرات تملأ المكان. نحتاج تدخل فوري.',
    mediaUrl: 'https://placehold.co/600x400.png',
    mediaType: 'image',
    type: 'problem',
    problemType: 'خدمات بلدية',
    location: 'جدة, السعودية',
    stats: {
      likes: 88,
      comments: 19,
      views: 940,
      shares: 5,
    },
    isDone: false,
    createdAt: '5h ago',
  },
    {
    id: 'post-4',
    user: mockUsers[0],
    content: 'انقطاع المياه مستمر في حي النسيم منذ الصباح الباكر. لا يوجد أي تجاوب من شركة المياه.',
    type: 'problem',
    problemType: 'خدمات بلدية',
    location: 'الدمام, السعودية',
    stats: {
      likes: 210,
      comments: 78,
      views: 2200,
      shares: 30,
    },
    isDone: false,
    createdAt: '8h ago',
  },
];
