
import type { User, Post, Trend, CityRanking, Comment } from './types';
import { subMonths, subHours, subDays, subMinutes } from 'date-fns';

export const mockUser: User = {
  id: 'user-1',
  firstName: 'أحمد',
  lastName: 'محمود',
  handle: '@ahmad_mahmoud',
  avatarUrl: 'https://placehold.co/100x100.png',
  isPremium: true,
  isAdmin: true,
  cities: ['الرياض', 'جدة'], // Changed from city
  country: 'المملكة العربية السعودية',
  birthDate: new Date('1990-05-15'),
  occupation: 'مهندس برمجيات',
  education: 'جامعة الملك سعود',
  rating: 4.5,
  reviewCount: 120,
};

export const mockUsers: User[] = [
  mockUser,
  {
    id: 'user-2',
    firstName: 'فاطمة',
    lastName: 'الزهراء',
    handle: '@fatima_z',
    avatarUrl: 'https://placehold.co/100x100.png',
    isPremium: false,
    cities: ['جدة'],
    country: 'المملكة العربية السعودية',
    birthDate: new Date('1995-02-20'),
    occupation: 'طبيبة',
    education: 'جامعة الملك عبد العزيز'
  },
  {
    id: 'user-3',
    firstName: 'خالد',
    lastName: 'عبد الله',
    handle: '@khalid_a',
    avatarUrl: 'https://placehold.co/100x100.png',
    isPremium: false,
    cities: ['الدمام'],
    country: 'المملكة العربية السعودية',
    birthDate: new Date('1988-11-30'),
    occupation: 'محاسب',
    education: 'جامعة الإمام عبد الرحمن بن فيصل'
  },
   {
    id: 'user-4',
    firstName: 'بلدية',
    lastName: 'الرياض',
    handle: '@RiyadhMunicipality',
    avatarUrl: 'https://placehold.co/100x100.png',
    isPremium: true,
    cities: ['الرياض'],
    country: 'المملكة العربية السعودية',
    rating: 4.2,
    reviewCount: 530,
  },
  {
    id: 'user-5',
    firstName: 'شركة XYZ',
    lastName: 'العقارية',
    handle: '@xyz_properties',
    avatarUrl: 'https://placehold.co/100x100.png',
    isPremium: true,
    cities: ['الرياض'],
    country: 'المملكة العربية السعودية',
    rating: 4.8,
    reviewCount: 88,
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
    content: 'حفرة خطيرة في شارع الملك فهد، تسببت في أضرار لعدة سيارات. نرجو الإصلاح العاجل.',
    mediaUrl: 'https://placehold.co/600x400.png',
    mediaType: 'image',
    type: 'problem',
    problemType: 'infrastructure',
    location: 'الرياض, السعودية',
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
    content: 'تملك فيلا أحلامك في شمال الرياض! مساحات تبدأ من 300م وبأسعار تنافسية. تواصل معنا الآن.',
    mediaUrl: 'https://placehold.co/600x337.png',
    mediaType: 'image',
    type: 'ad',
    location: 'الرياض, السعودية',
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
    content: 'تم بحمد الله إصلاح الحفرة في شارع الملك فهد. شكراً لجهود بلدية الرياض وتعاون السكان.',
    type: 'news',
    location: 'الرياض, السعودية',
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
    user: mockUsers[3], // بلدية الرياض (premium)
    content: 'إعلام: سيتم قطع المياه عن حي العليا غداً من الساعة 8 صباحاً إلى 2 ظهراً لأعمال الصيانة. نرجو من السكان أخذ احتياطاتهم.',
    type: 'notification',
    location: 'الرياض, السعودية',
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
    content: 'تكدس النفايات في حديقة الياسمين منذ أسبوع. الرائحة لا تطاق والحشرات تملأ المكان. نحتاج تدخل فوري.',
    mediaUrl: 'https://placehold.co/600x400.png',
    mediaType: 'image',
    type: 'problem',
    problemType: 'other',
    location: 'جدة, السعودية',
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
    content: 'انقطاع المياه مستمر في حي النسيم منذ الصباح الباكر. لا يوجد أي تجاوب من شركة المياه.',
    type: 'problem',
    problemType: 'other',
    location: 'الدمام, السعودية',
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
    content: 'شكوى بخصوص إنارة الشوارع المعطلة في حي النرجس. الظلام دامس في الليل مما يشكل خطراً على المارة.',
    type: 'problem',
    problemType: 'infrastructure',
    location: 'الرياض, السعودية',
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
    content: 'مستوصف الحي يفتقر لأطباء متخصصين في الأطفال. نرجو توفير الكوادر الطبية اللازمة.',
    type: 'problem',
    problemType: 'health',
    location: 'الرياض, السعودية',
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
    content: 'تأخر دائم في مواعيد حافلات النقل العام على المسار 5. نحتاج إلى حل لهذه المشكلة التي تؤثر على الكثيرين يوميًا.',
    type: 'problem',
    problemType: 'transportation',
    location: 'الرياض, السعودية',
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
  { category: 'trending_in_riyadh', topic: '#قطع_المياه', postsCount: 1250 },
  { category: 'infrastructure', topic: '#حفر_الشوارع', postsCount: 874 },
  { category: 'health', topic: '#مستشفى_الملك_فهد', postsCount: 630 },
  { category: 'other', topic: '#حديقة_الملز', postsCount: 340 },
];

export const mockSuggestions: User[] = [
  mockUsers[3], // بلدية الرياض
  mockUsers[1], // فاطمة
];

export const mockCityRankings: CityRanking[] = [
  { rank: 1, city: 'الخبر', population: 600000, totalReports: 120, solvedReports: 115, performanceScore: 95.8, citizenRating: 4.8 },
  { rank: 2, city: 'الرياض', population: 7700000, totalReports: 3500, solvedReports: 3200, performanceScore: 91.4, citizenRating: 4.5 },
  { rank: 3, city: 'الدمام', population: 1250000, totalReports: 800, solvedReports: 710, performanceScore: 88.8, citizenRating: 4.2 },
  { rank: 4, city: 'جدة', population: 4500000, totalReports: 2800, solvedReports: 2300, performanceScore: 82.1, citizenRating: 3.8 },
  { rank: 5, city: 'مكة المكرمة', population: 2000000, totalReports: 1500, solvedReports: 1200, performanceScore: 80.0, citizenRating: 3.5 },
  { rank: 6, city: 'بريدة', population: 700000, totalReports: 600, solvedReports: 450, performanceScore: 75.0, citizenRating: 4.1 },
];
