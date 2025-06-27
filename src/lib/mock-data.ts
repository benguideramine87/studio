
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
    problemType: 'infrastructure',
    location: 'الرياض, السعودية',
    isDone: true,
    solvedBy: 'بلدية الرياض',
    stats: {
      likes: 25,
      yellowCards: 115,
      redCards: 5,
      comments: 34,
      shares: 12,
    },
    createdAt: '2h',
  },
  {
    id: 'post-2',
    user: mockUsers[3],
    content: 'تم بحمد الله إصلاح الحفرة في شارع الملك فهد. شكراً لجهود بلدية الرياض وتعاون السكان.',
    type: 'news',
    location: 'الرياض, السعودية',
    stats: {
      likes: 150,
      yellowCards: 240,
      redCards: 10,
      comments: 50,
      shares: 25,
    },
    createdAt: '1h',
  },
  {
    id: 'post-5',
    user: mockUsers[3], // بلدية الرياض (premium)
    content: 'إعلان: سيتم قطع المياه عن حي العليا غداً من الساعة 8 صباحاً إلى 2 ظهراً لأعمال الصيانة. نرجو من السكان أخذ احتياطاتهم.',
    type: 'announcement',
    location: 'الرياض, السعودية',
    stats: {
      likes: 200,
      yellowCards: 10,
      redCards: 0,
      comments: 30,
      shares: 80,
    },
    createdAt: '1d',
  },
  {
    id: 'post-3',
    user: mockUsers[2],
    content: 'تكدس النفايات في حديقة الياسمين منذ أسبوع. الرائحة لا تطاق والحشرات تملأ المكان. نحتاج تدخل فوري.',
    mediaUrl: 'https://placehold.co/600x400.png',
    mediaType: 'image',
    type: 'problem',
    problemType: 'other',
    location: 'جدة, السعودية',
    isDone: false,
    stats: {
      likes: 12,
      yellowCards: 80,
      redCards: 8,
      comments: 19,
      shares: 5,
    },
    createdAt: '5h',
  },
    {
    id: 'post-4',
    user: mockUsers[0],
    content: 'انقطاع المياه مستمر في حي النسيم منذ الصباح الباكر. لا يوجد أي تجاوب من شركة المياه.',
    type: 'problem',
    problemType: 'other',
    location: 'الدمام, السعودية',
    isDone: false,
    stats: {
      likes: 45,
      yellowCards: 180,
      redCards: 30,
      comments: 78,
      shares: 30,
    },
    createdAt: '8h',
  },
];
