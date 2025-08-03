
import type { User, Post, Trend, CityRanking, Comment } from './types';
import { subMonths, subHours, subDays, subMinutes } from 'date-fns';

export const mockUser: User = {
  id: 'user-1',
  firstName: 'أحمد',
  lastName: 'محمود',
  handle: '@ahmad_mahmoud',
  avatarUrl: 'https://placehold.co/100x100/1D9BF0/FFFFFF.png',
  isPremium: true,
  isAdmin: true,
  homeLocation: {
    country: 'TN',
    city: 'تونس'
  },
  workLocation: {
    country: 'TN',
    city: 'أريانة'
  },
  birthDate: new Date('1990-05-15'),
  occupation: 'مهندس برمجيات',
  education: 'جامعة تونس',
  cities: ['تونس', 'سوسة']
};

export const mockUsers: User[] = [
  mockUser,
  {
    id: 'user-2',
    firstName: 'فاطمة',
    lastName: 'الزهراء',
    handle: '@fatima_z',
    avatarUrl: 'https://placehold.co/100x100/F472B6/FFFFFF.png',
    isPremium: false,
    homeLocation: { country: 'TN', city: 'صفاقس' },
    birthDate: new Date('1995-02-20'),
    occupation: 'طبيبة',
    education: 'جامعة صفاقس'
  },
  {
    id: 'user-3',
    firstName: 'خالد',
    lastName: 'عبد الله',
    handle: '@khalid_a',
    avatarUrl: 'https://placehold.co/100x100/FB923C/FFFFFF.png',
    isPremium: false,
    homeLocation: { country: 'TN', city: 'سوسة' },
    birthDate: new Date('1988-11-30'),
    occupation: 'محاسب',
    education: 'جامعة سوسة'
  },
   {
    id: 'user-4',
    firstName: 'بلدية',
    lastName: 'تونس',
    handle: '@TunisMunicipality',
    avatarUrl: 'https://placehold.co/100x100/4ADE80/FFFFFF.png',
    isPremium: true,
    homeLocation: { country: 'TN', city: 'تونس' },
  },
  {
    id: 'user-5',
    firstName: 'شركة XYZ',
    lastName: 'العقارية',
    handle: '@xyz_properties',
    avatarUrl: 'https://placehold.co/100x100/A78BFA/FFFFFF.png',
    isPremium: true,
    homeLocation: { country: 'TN', city: 'تونس' },
  }
];

const mockComments: Comment[] = [
    {
        id: 'comment-1',
        user: mockUsers[0],
        content: 'فعلاً مشكلة خطيرة، أتمنى يتم حلها بسرعة.',
        createdAt: subMinutes(new Date(), 90),
    },
    {
        id: 'comment-2',
        user: mockUsers[3],
        content: 'شكراً على البلاغ، تم استلامه وجاري العمل على الإصلاح.',
        createdAt: subMinutes(new Date(), 65),
    }
]


export const mockPosts: Post[] = [
  {
    id: 'post-1',
    user: mockUsers[1],
    content: 'حفرة خطيرة في شارع الحبيب بورقيبة، تسببت في أضرار لعدة سيارات. نرجو الإصلاح العاجل.',
    mediaUrl: 'https://placehold.co/600x400/EF4444/FFFFFF.png',
    mediaType: 'image',
    type: 'problem',
    problemType: 'roads',
    location: 'تونس, تونس',
    problemStatus: 'solved',
    receivedByInfo: { user: mockUsers[3], at: 'منذ ساعة' },
    solvedByInfo: { user: mockUsers[3], at: 'منذ 30 دقيقة' },
    stats: {
      likes: 25,
      comments: 2,
      shares: 12,
    },
    comments: mockComments,
    createdAt: subHours(new Date(), 2),
    coordinates: { x: 55, y: 45 },
  },
  {
    id: 'ad-1',
    user: mockUsers[4],
    content: 'تملك شقة أحلامك في حدائق قرطاج! مساحات تبدأ من 120م وبأسعار تنافسية. تواصل معنا الآن.',
    mediaUrl: 'https://placehold.co/600x400/8B5CF6/FFFFFF.png',
    mediaType: 'image',
    type: 'ad',
    location: 'تونس, تونس',
    stats: {
      likes: 0,
      comments: 0,
      shares: 0,
    },
    createdAt: subHours(new Date(), 3),
    coordinates: { x: 58, y: 42 },
  },
  {
    id: 'post-2',
    user: mockUsers[3],
    content: 'تم بحمد الله إصلاح الحفرة في شارع الحبيب بورقيبة. شكراً لجهود بلدية تونس وتعاون السكان.',
    type: 'post',
    location: 'تونس, تونس',
    stats: {
      likes: 150,
      comments: 50,
      shares: 25,
    },
    createdAt: subHours(new Date(), 1),
    coordinates: { x: 56, y: 46 },
  },
  {
    id: 'post-5',
    user: mockUsers[3], // بلدية تونس (premium)
    content: 'إعلام: سيتم قطع المياه عن حي المنزه غداً من الساعة 8 صباحاً إلى 2 ظهراً لأعمال الصيانة. نرجو من السكان أخذ احتياطاتهم.',
    type: 'post',
    location: 'تونس, تونس',
    stats: {
      likes: 200,
      comments: 30,
      shares: 80,
    },
    createdAt: subDays(new Date(), 1),
    coordinates: { x: 50, y: 40 },
  },
  {
    id: 'post-3',
    user: mockUsers[2],
    content: 'تكدس النفايات في حديقة البلفيدير منذ أسبوع. الرائحة لا تطاق والحشرات تملأ المكان. نحتاج تدخل فوري.',
    mediaUrl: 'https://placehold.co/600x400/F97316/FFFFFF.png',
    mediaType: 'image',
    type: 'problem',
    problemType: 'sanitation',
    location: 'تونس, تونس',
    problemStatus: 'pending',
    stats: {
      likes: 12,
      comments: 19,
      shares: 5,
    },
    createdAt: subMonths(new Date(), 4), // older post
    coordinates: { x: 25, y: 65 },
  },
    {
    id: 'post-4',
    user: mockUsers[0],
    content: 'انقطاع المياه مستمر في حي التحرير منذ الصباح الباكر. لا يوجد أي تجاوب من شركة المياه.',
    type: 'problem',
    problemType: 'other',
    location: 'صفاقس, تونس',
    problemStatus: 'received',
    receivedByInfo: { user: mockUsers[3], at: 'منذ ساعتين' },
    stats: {
      likes: 45,
      comments: 78,
      shares: 30,
    },
    createdAt: subMonths(new Date(), 7), // even older
    coordinates: { x: 75, y: 35 },
  },
  {
    id: 'post-6',
    user: mockUsers[1],
    content: 'شكوى بخصوص إنارة الشوارع المعطلة في حي النصر. الظلام دامس في الليل مما يشكل خطراً على المارة.',
    mediaUrl: 'https://placehold.co/600x400/FACC15/FFFFFF.png',
    type: 'problem',
    problemType: 'public_lighting',
    location: 'تونس, تونس',
    problemStatus: 'pending',
    stats: {
      likes: 33,
      comments: 22,
      shares: 8,
    },
    createdAt: subDays(new Date(), 10),
    coordinates: { x: 53, y: 38 },
  },
  {
    id: 'post-7',
    user: mockUsers[2],
    content: 'حديقة الحي بحاجة إلى صيانة عاجلة، الألعاب مكسورة والأشجار غير مهذبة.',
    mediaUrl: 'https://placehold.co/600x400/4ADE80/FFFFFF.png',
    type: 'problem',
    problemType: 'green_spaces',
    location: 'سوسة, تونس',
    problemStatus: 'received',
    receivedByInfo: { user: mockUsers[3], at: 'منذ 3 أيام' },
    stats: {
      likes: 50,
      comments: 40,
      shares: 15,
    },
    createdAt: subMonths(new Date(), 10), // older
    coordinates: { x: 60, y: 50 },
  },
  {
    id: 'post-8',
    user: mockUsers[0],
    content: 'تأخر دائم في مواعيد حافلات النقل العام على الخط 5. نحتاج إلى حل لهذه المشكلة التي تؤثر على الكثيرين يوميًا.',
    type: 'problem',
    problemType: 'other', // This can be 'other' as it's not a direct municipal issue
    location: 'تونس, تونس',
    problemStatus: 'pending',
    stats: {
      likes: 28,
      comments: 15,
      shares: 9,
    },
    createdAt: subDays(new Date(), 5),
    coordinates: { x: 48, y: 55 },
  },
];

export const mockTrends: Trend[] = [
  { category: 'trending_in_tunis', topic: '#قطع_الماء', postsCount: 1250 },
  { category: 'roads', topic: '#حفر_الشوارع', postsCount: 874 },
  { category: 'sanitation', topic: '#نظافة_الأحياء', postsCount: 630 },
  { category: 'other', topic: '#حديقة_البلفيدير', postsCount: 340 },
];

export const mockSuggestions: User[] = [
  mockUsers[3], // بلدية تونس
  mockUsers[1], // فاطمة
];

export const mockCityRankings: CityRanking[] = [
    { rank: 1, city: 'سوسة', population: 271428, totalReports: 120, solvedReports: 115, performanceScore: 95.8, citizenRating: 4.8 },
    { rank: 2, city: 'تونس', population: 638845, totalReports: 3500, solvedReports: 3200, performanceScore: 91.4, citizenRating: 4.5 },
    { rank: 3, city: 'صفاقس', population: 331800, totalReports: 800, solvedReports: 710, performanceScore: 88.8, citizenRating: 4.2 },
    { rank: 4, city: 'القيروان', population: 186653, totalReports: 2800, solvedReports: 2300, performanceScore: 82.1, citizenRating: 3.8 },
    { rank: 5, city: 'بنزرت', population: 142966, totalReports: 1500, solvedReports: 1200, performanceScore: 80.0, citizenRating: 3.5 },
    { rank: 6, city: 'قابس', population: 152921, totalReports: 600, solvedReports: 450, performanceScore: 75.0, citizenRating: 4.1 },
];

    