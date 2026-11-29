/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState } from 'react';
import { 
  Sparkles, Compass, Calendar, ShieldCheck, User, LogOut, KeyRound, 
  Globe, Sun, Moon, CheckCircle2, AlertCircle, Clock, MapPin, 
  ArrowRight, Search, Building, Users, FileText, X, Check, Phone, Star, Bed, Coffee, Crown, Layers, MessageSquare, Lock, Mail
} from 'lucide-react';

// --- 1. BILINGUAL TRANSLATIONS DICTIONARY (EN & AR) ---
const translations = {
  en: {
    brandTitle: 'STAYLUXE',
    brandSubtitle: 'Luxury Hotels & Resorts',
    explore: 'Explore',
    partnerLogin: 'Partner Login (Hotel Manager)',
    signOut: 'Sign Out',
    searchTitle: 'Curated Luxury Stays Worldwide',
    searchSubtitle: 'Discover exceptional five-star hotels and boutique sanctuaries with guaranteed reservations.',
    searchPlaceholder: 'Search city or hotel name...',
    checkIn: 'Check-In Date',
    checkOut: 'Check-Out Date',
    guests: 'Guests',
    searchBtn: 'Search Properties',
    availableStays: 'Featured Luxury Properties',
    viewDetails: 'View Hotel & Floor Plan',
    perNight: 'per night',
    bookNow: 'Confirm Reservation',
    roomAssigned: 'Selected Rooms',
    reservationConfirmed: 'Reservation Confirmed Successfully!',
    bookingSuccessMsg: 'Your luxury stay has been booked and synchronized with the hotel property management system.',
    close: 'Close',
    managerPortal: 'Hotel Property Management System (PMS)',
    enterHotelCode: 'Enter Hotel Manager Code (e.g. HOTEL-A for Paris, HOTEL-B for Maldives)',
    codePlaceholder: 'e.g. HOTEL-A',
    loginBtn: 'Access Hotel PMS',
    invalidCode: 'Invalid Manager Code. Try HOTEL-A, HOTEL-B, or HOTEL-C.',
    liveOverview: 'Live Architectural Floor Plan',
    upcoming: 'Upcoming Departures',
    guestDirectory: 'Guest Directory (CRM)',
    vacantRooms: 'Vacant Rooms',
    occupiedRooms: 'Occupied Rooms',
    searchGuest: 'Search guest by name or room...',
    roomNumber: 'Room #',
    roomType: 'Room Type',
    status: 'Status',
    guestName: 'Guest Full Name',
    phone: 'Guest Phone Number',
    dates: 'Stay Dates',
    vacant: 'Available',
    occupied: 'Occupied',
    backToHome: 'Back to All Properties',
    description: 'About the Property',
    amenities: 'Luxury Amenities',
    roomCategoriesTitle: 'Room Categories & Packages',
    floorPlanTitle: 'Hotel Architectural Building Floor Plan',
    floorPlanSubtitle: 'Standard = Blue | Deluxe = Green | Master VIP = Gold | Click to select multiple rooms',
    reviewsTitle: 'Verified Guest Reviews & Live Feedback',
    writeReview: 'Write a Review',
    submitReview: 'Submit Review',
    yourName: 'Your Name',
    yourComment: 'Your Experience & Review',
    frontDeskMode: 'Front Desk Walk-In Booking',
    createWalkIn: 'New Concierge Reservation',
    navRooms: 'Room Packages',
    navFloorPlan: 'Building & Rooms Map',
    navReviews: 'Guest Reviews',
    // Auth
    authTitle: 'Welcome to StayLuxe',
    authSubtitle: 'Sign in or create your personal account to manage luxury reservations.',
    fullName: 'Full Name',
    emailOrUser: 'Email or Username',
    password: 'Password',
    signInBtn: 'Sign In',
    signUpBtn: 'Create Account',
    noAccount: "Don't have an account?",
    hasAccount: 'Already have an account?',
    switchSignup: 'Sign Up',
    switchSignin: 'Sign In',
    occupancy: 'Room Occupancy',
    oneGuest: '1 Guest (Single)',
    twoGuests: '2 Guests (Double)',
  },
  ar: {
    brandTitle: 'ستاي لكس',
    brandSubtitle: 'فنادق ومنتجعات فاخرة',
    explore: 'استكشاف',
    partnerLogin: 'دخول شريك الفندق (مدير)',
    signOut: 'تسجيل الخروج',
    searchTitle: 'إقامات فاخرة مختارة بعناية حول العالم',
    searchSubtitle: 'اكتشف أفضل الفنادق من فئة الخمس نجوم والملاذات الفريدة مع تأكيد فوري للحجوزات.',
    searchPlaceholder: 'ابحث عن اسم المدن أو الفنادق...',
    checkIn: 'تاريخ الوصول',
    checkOut: 'تاريخ المغادرة',
    guests: 'الضيوف',
    searchBtn: 'بحث عن الفنادق',
    availableStays: 'الفنادق الفاخرة المميزة',
    viewDetails: 'عرض تفاصيل الفندق ومخطط الغرف',
    perNight: 'لكل ليلة',
    bookNow: 'تأكيد الحجز الفاخر',
    roomAssigned: 'الغرف المختارة',
    reservationConfirmed: 'تم تأكيد الحجز بنجاح!',
    bookingSuccessMsg: 'تم حجز إقامتك الفاخرة بنجاح ومزامنتها مع نظام إدارة العقارات الخاص بالفندق.',
    close: 'إغلاق',
    managerPortal: 'نظام إدارة عقارات الفندق (PMS)',
    enterHotelCode: 'أدخل رمز مدير الفندق (مثل HOTEL-A لباريس، HOTEL-B للمالديف)',
    codePlaceholder: 'مثل HOTEL-A',
    loginBtn: 'دخول لوحة إدارة الفندق',
    invalidCode: 'رمز المدير غير صحيح. جرب HOTEL-A أو HOTEL-B أو HOTEL-C.',
    liveOverview: 'خريطة مبنى الفندق الهندسية',
    upcoming: 'المغادرات القادمة',
    guestDirectory: 'سجل الضيوف (CRM)',
    vacantRooms: 'الغرف الشاغرة',
    occupiedRooms: 'الغرف المشغولة',
    searchGuest: 'ابحث عن الضيف بالاسم أو رقم الغرفة...',
    roomNumber: 'رقم الغرفة',
    roomType: 'نوع الغرفة',
    status: 'الحالة',
    guestName: 'اسم الضيف الثلاثي',
    phone: 'رقم الهاتف المحمول',
    dates: 'تواريخ الإقامة',
    vacant: 'متاحة',
    occupied: 'مشغولة',
    backToHome: 'العودة لجميع الفنادق',
    description: 'نبذة عن الفندق',
    amenities: 'المرافق الفاخرة',
    roomCategoriesTitle: 'أنواع الغرف وباقات الإقامة',
    floorPlanTitle: 'مخطط مبنى الفندق الهندسي',
    floorPlanSubtitle: 'الغرف العادية = أزرق | الديلوكس المتوسطة = أخضر | ماستر VIP = ذهبي | اضغط لاختيار الغرف',
    reviewsTitle: 'تقييمات النزلاء الموثقة والمراجعات الحية',
    writeReview: 'اكتب تقييماً',
    submitReview: 'إرسال التقييم',
    yourName: 'اسمك الكريم',
    yourComment: 'تجربتك وملاحظاتك',
    frontDeskMode: 'حجز الاستقبال الفوري (Walk-In)',
    createWalkIn: 'إضافة حجز مكتب الاستقبال',
    navRooms: 'باقات الغرف',
    navFloorPlan: 'مخطط المبنى والخريطة',
    navReviews: 'آراء النزلاء',
    // Auth
    authTitle: 'أهلاً بك في ستاي لكس',
    authSubtitle: 'سجل الدخول أو أنشئ حسابك الشخصي لإدارة حجوزاتك الفاخرة بكل سهولة.',
    fullName: 'الاسم الكامل',
    emailOrUser: 'البريد الإلكتروني أو اسم المستخدم',
    password: 'كلمة المرور',
    signInBtn: 'تسجيل الدخول',
    signUpBtn: 'إنشاء حساب جديد',
    noAccount: 'ليس لديك حساب؟',
    hasAccount: 'لديك حساب بالفعل؟',
    switchSignup: 'سجل الآن',
    switchSignin: 'تسجيل الدخول',
    occupancy: 'عدد الأفراد بالغرفة',
    oneGuest: 'فرد واحد (Single)',
    twoGuests: 'شخصين (Double)',
  }
};

// --- 2. MULTI-TENANT & AFFORDABLE PRICING DATASTRUCTURES ---
interface Review {
  author: string;
  rating: number;
  comment: { en: string; ar: string };
  date: string;
}

interface RoomCategory {
  id: string;
  name: { en: string; ar: string };
  tier: 'standard' | 'deluxe' | 'vip';
  priceUSD: number;
  image: string;
  perks: { en: string[]; ar: string[] };
}

interface Hotel {
  id: string;
  managerCode: string;
  name: { en: string; ar: string };
  city: { en: string; ar: string };
  description: { en: string; ar: string };
  rating: number;
  reviewsCount: number;
  images: string[];
  amenities: string[];
  categories: RoomCategory[];
  reviews: Review[];
}

interface Room {
  id: string;
  hotelId: string;
  roomNumber: string;
  categoryName: string;
  tier: 'standard' | 'deluxe' | 'vip';
  wing: 'North Wing (Lobby Side)' | 'South Wing (Garden View)' | 'East Wing (Sea View)';
  status: 'VACANT' | 'OCCUPIED';
  guestName?: string;
  phone?: string;
  checkIn?: string;
  checkOut?: string;
  occupancy?: '1 Guest' | '2 Guests';
  priceUSD: number;
}

interface Booking {
  id: string;
  hotelId: string;
  roomNumbers: string[];
  categoryNames: string[];
  guestName: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  totalPriceUSD: number;
  occupancy: string;
  createdAt: string;
}

interface UserProfile {
  name: string;
  email: string;
}

interface GlobalStateContextType {
  language: 'en' | 'ar';
  setLanguage: (l: 'en' | 'ar') => void;
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
  currentUser: UserProfile | null;
  setCurrentUser: (u: UserProfile | null) => void;
  managerSession: { role: 'guest' | 'manager'; hotelId?: string };
  setManagerSession: (s: { role: 'guest' | 'manager'; hotelId?: string }) => void;
  hotels: Hotel[];
  rooms: Room[];
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => Booking;
  addReview: (hotelId: string, review: Review) => void;
  selectedHotel: Hotel | null;
  setSelectedHotel: (h: Hotel | null) => void;
  partnerModalOpen: boolean;
  setPartnerModalOpen: (open: boolean) => void;
  formatPrice: (usd: number) => string;
}

const GlobalStateContext = createContext<GlobalStateContextType | undefined>(undefined);

const INITIAL_HOTELS: Hotel[] = [
  {
    id: 'h1',
    managerCode: 'HOTEL-A',
    name: { en: 'The Grand Palace & Spa', ar: 'قصر وسبا ذا غراند' },
    city: { en: 'Paris, France', ar: 'باريس، فرنسا' },
    description: {
      en: 'Experience timeless Parisian elegance overlooking the Seine with bespoke butler service, Michelin-starred dining, and legendary neoclassical architecture.',
      ar: 'استمتع بالأناقة الباريسية الخالدة المطلة على نهر السين مع خدمة الخدم الشخصية والمطاعم الحائزة على نجوم ميشلان والهندسة المعمارية الكلاسيكية.'
    },
    rating: 4.9,
    reviewsCount: 312,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Spa & Wellness', 'Valet Parking', 'Infinity Pool', 'Michelin Dining', '24/7 Butler'],
    categories: [
      { 
        id: 'c1', 
        name: { en: 'Standard Room', ar: 'الغرفة العادية' }, 
        tier: 'standard',
        priceUSD: 45,
        image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=600&q=80', 
        perks: { 
          en: ['Free High-Speed Wi-Fi', 'Complimentary Breakfast', 'City View', 'Air Conditioning'], 
          ar: ['إنترنت سريع مجاني', 'إفطار مجاني', 'إطلالة على المدينة', 'تكييف هواء متطور'] 
        } 
      },
      { 
        id: 'c2', 
        name: { en: 'Deluxe Suite', ar: 'الجناح المتوسط (ديلوكس)' }, 
        tier: 'deluxe',
        priceUSD: 85,
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80', 
        perks: { 
          en: ['Free Breakfast & Lunch', 'Heated Pool Access', 'Private Balcony', 'Mini Bar Included'], 
          ar: ['إفطار وغداء مجاني', 'دخول المسبح المدفأ', 'شرفة خاصة', 'ميني بار مجاني'] 
        } 
      },
      { 
        id: 'c3', 
        name: { en: 'VIP Master Suite', ar: 'جناح ماستر فاخر (VIP)' }, 
        tier: 'vip',
        priceUSD: 150,
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80', 
        perks: { 
          en: ['24/7 Private Butler', 'Jacuzzi & Spa Access', 'VIP Lounge & Airport Transfer', 'All-Inclusive Dining'], 
          ar: ['خادم شخصي 24/7', 'جاكوزي ودخول السبا', 'صالة VIP وتوصيل المطار', 'جميع الوجبات والمشروبات'] 
        } 
      }
    ],
    reviews: [
      { author: 'Guillaume Dupont', rating: 5, comment: { en: 'An absolute masterpiece of hospitality in the heart of Paris.', ar: 'تحفة فنية مطلقة في الضيافة في قلب باريس.' }, date: '2026-10-12' },
      { author: 'Fatima Al-Mansoor', rating: 5, comment: { en: 'Exceptional rooms and flawless attention to detail.', ar: 'غرف استثنائية واهتمام لا تشوبه شائبة بالتفاصيل.' }, date: '2026-10-18' }
    ]
  },
  {
    id: 'h2',
    managerCode: 'HOTEL-B',
    name: { en: 'Azure Horizon Resort', ar: 'منتجع أزور هوريزون' },
    city: { en: 'Maldives Atolls', ar: 'جزر المالديف' },
    description: {
      en: 'Private overwater villas featuring crystal lagoons, direct coral reef access, private infinity plunge pools, and world-class aquatic adventures.',
      ar: 'فيلات خاصة فوق الماء تتميز ببحيرات كريستالية صافية، وصول مباشر للشعاب المرجانية، ومسابح خاصة لا متناهية ومغامرات مائية عالمية.'
    },
    rating: 4.95,
    reviewsCount: 480,
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Private Beach', 'Scuba Diving', 'Overwater Spa', 'Yacht Charter', 'Helipad'],
    categories: [
      { 
        id: 'hc1', 
        name: { en: 'Lagoon Bungalow', ar: 'بنغالو البحيرة العادي' }, 
        tier: 'standard',
        priceUSD: 60, 
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80', 
        perks: { 
          en: ['Direct Ocean Access', 'Floating Breakfast', 'Snorkeling Gear'], 
          ar: ['وصول مباشر للمحيط', 'إفطار عائم', 'أدوات غوص'] 
        } 
      },
      { 
        id: 'hc2', 
        name: { en: 'Overwater Deluxe', ar: 'ديلوكس فوق الماء' }, 
        tier: 'deluxe',
        priceUSD: 110, 
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', 
        perks: { 
          en: ['Glass Floor Panels', 'Private Plunge Pool', 'Sunset Cocktail'], 
          ar: ['أرضيات زجاجية', 'مسبح غاطس خاص', 'كوكتيل الغروب'] 
        } 
      },
      { 
        id: 'hc3', 
        name: { en: 'Presidential Master Villa', ar: 'فيلا الماستر الرئاسية (VIP)' }, 
        tier: 'vip',
        priceUSD: 200, 
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80', 
        perks: { 
          en: ['Private Yacht Transfer', 'Dedicated Chef Service', 'Helipad Access', 'Unlimited Spa'], 
          ar: ['يخت خاص للتنقل', 'خدمة طاهي خاص', 'مهبط طائرات', 'سبا غير محدود'] 
        } 
      }
    ],
    reviews: [
      { author: 'Marcus Vance', rating: 5, comment: { en: 'Heaven on earth. Unmatched privacy and coral reefs.', ar: 'جنة على الأرض. خصوصية لا مثيل لها وشعاب مرجانية مذهلة.' }, date: '2026-10-15' }
    ]
  },
  {
    id: 'h3',
    managerCode: 'HOTEL-C',
    name: { en: 'Mandarin Serenity', ar: 'ماندارين سيرينيتي' },
    city: { en: 'Tokyo, Japan', ar: 'طوكيو، اليابان' },
    description: {
      en: 'A harmonious blend of Japanese minimalist design and contemporary luxury high above the vibrant Tokyo skyline with traditional Onsen spas.',
      ar: 'مزيج متناغم من التصميم الياباني البسيط والفخامة المعاصرة فوق أفق طوكيو النابض بالحياة مع سبا أونسن تقليدي.'
    },
    rating: 4.88,
    reviewsCount: 215,
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Onsen Thermal Spa', 'Teppanyaki Bar', 'Zen Garden', 'Tea Ceremony Lounge'],
    categories: [
      { 
        id: 'tc1', 
        name: { en: 'Skyline Standard King', ar: 'غرفة سكايلان كينغ العادية' }, 
        tier: 'standard',
        priceUSD: 50, 
        image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=600&q=80', 
        perks: { 
          en: ['City Skyline View', 'Matcha Tea Bar', 'High-Speed Wi-Fi'], 
          ar: ['إطلالة أفق المدينة', 'بار شاي ماتشا', 'إنترنت سريع'] 
        } 
      },
      { 
        id: 'tc2', 
        name: { en: 'Zen Deluxe Tatami', ar: 'جناح تاتامي ديلوكس متوسط' }, 
        tier: 'deluxe',
        priceUSD: 90, 
        image: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=600&q=80', 
        perks: { 
          en: ['Traditional Cedar Tub', 'Kaiseki Dinner Included', 'Zen Garden Access'], 
          ar: ['حوض خشب أرز تقليدي', 'عشاء كايسيكي مشمول', 'دخول حديقة زن'] 
        } 
      },
      { 
        id: 'tc3', 
        name: { en: 'Imperial VIP Penthouse', ar: 'بنتهاوس إمبريال VIP الفاخر' }, 
        tier: 'vip',
        priceUSD: 160, 
        image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=600&q=80', 
        perks: { 
          en: ['Private Onsen Spring', 'Dedicated Butler', 'Tea Ceremony Master', 'VIP Lounge'], 
          ar: ['ينبوع أونسن خاص', 'خادم شخصي مخصص', 'معلم حفل شاي', 'صالة كبار الشخصيات'] 
        } 
      }
    ],
    reviews: [
      { author: 'Kenji Takahashi', rating: 5, comment: { en: 'Incredible serenity and immaculate cleanliness.', ar: 'هدوء لا يصدق ونظافة متناهية.' }, date: '2026-10-20' }
    ]
  }
];

// Generate structured rooms resembling hotel building layout
const generateInitialRooms = (): Room[] => {
  const generated: Room[] = [];
  const wings: ('North Wing (Lobby Side)' | 'South Wing (Garden View)' | 'East Wing (Sea View)')[] = [
    'North Wing (Lobby Side)', 
    'South Wing (Garden View)', 
    'East Wing (Sea View)'
  ];

  INITIAL_HOTELS.forEach(hotel => {
    let roomCounter = 101;
    for (let i = 0; i < 24; i++) {
      const wing = wings[i % wings.length];
      const tier: 'standard' | 'deluxe' | 'vip' = i >= 18 ? 'vip' : i >= 9 ? 'deluxe' : 'standard';
      const category = hotel.categories.find(c => c.tier === tier) || hotel.categories[0];

      // Pre-occupy a few rooms
      const isOccupied = i === 2 || i === 7 || i === 12 || i === 20;

      generated.push({
        id: `${hotel.id}-r${i + 1}`,
        hotelId: hotel.id,
        roomNumber: `${roomCounter}`,
        categoryName: category.name.en,
        tier,
        wing,
        status: isOccupied ? 'OCCUPIED' : 'VACANT',
        guestName: isOccupied ? (i === 2 ? 'Alexander Wright' : i === 7 ? 'Sophia Loren' : i === 12 ? 'Elena Rostova' : 'Kenji Sato') : undefined,
        phone: isOccupied ? '+1 555-0192' : undefined,
        checkIn: isOccupied ? '2026-10-24' : undefined,
        checkOut: isOccupied ? '2026-10-30' : undefined,
        occupancy: '2 Guests',
        priceUSD: category.priceUSD
      });

      roomCounter++;
      if (roomCounter % 100 === 9) roomCounter += 84;
    }
  });

  return generated;
};

const INITIAL_ROOMS = generateInitialRooms();

const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    hotelId: 'h1',
    roomNumbers: ['103'],
    categoryNames: ['Standard Room'],
    guestName: 'Alexander Wright',
    phone: '+1 555-0192',
    checkIn: '2026-10-24',
    checkOut: '2026-10-30',
    totalPriceUSD: 180,
    occupancy: '2 Guests',
    createdAt: '2026-10-22'
  }
];

export default function App() {
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  
  // User Authentication state (Name & Password Registration / Login)
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authScreen, setAuthScreen] = useState<'signin' | 'signup' | 'app'>('signin');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');

  const [managerSession, setManagerSession] = useState<{ role: 'guest' | 'manager'; hotelId?: string }>({ role: 'guest' });
  const [hotels, setHotels] = useState<Hotel[]>(INITIAL_HOTELS);
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);

  // Currency Converter helper: USD to Egyptian Pounds (1 USD = 50 EGP)
  const formatPrice = (usd: number) => {
    if (language === 'ar') {
      const egp = usd * 50;
      return `${egp.toLocaleString()} ج.م`;
    }
    return `$${usd}`;
  };

  const addBooking = (newBookingData: Omit<Booking, 'id' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...newBookingData,
      id: `b-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setBookings(prev => [newBooking, ...prev]);

    // Update room status to OCCUPIED in database
    setRooms(prev => prev.map(r => {
      if (r.hotelId === newBooking.hotelId && newBooking.roomNumbers.includes(r.roomNumber)) {
        return {
          ...r,
          status: 'OCCUPIED',
          guestName: newBooking.guestName,
          phone: newBooking.phone,
          checkIn: newBooking.checkIn,
          checkOut: newBooking.checkOut,
          occupancy: newBooking.occupancy as ('1 Guest' | '2 Guests')
        };
      }
      return r;
    }));

    return newBooking;
  };

  const addReview = (hotelId: string, review: Review) => {
    setHotels(prev => prev.map(h => {
      if (h.id === hotelId) {
        const updatedReviews = [review, ...h.reviews];
        const newTotalRating = Number((updatedReviews.reduce((acc, r) => acc + r.rating, 0) / updatedReviews.length).toFixed(2));
        return {
          ...h,
          reviews: updatedReviews,
          rating: newTotalRating,
          reviewsCount: h.reviewsCount + 1
        };
      }
      return h;
    }));
  };

  // If user is not logged in and not in manager mode, show Authentication Screen
  if (!currentUser && managerSession.role !== 'manager') {
    return (
      <GlobalStateContext.Provider value={{
        language, setLanguage, theme, setTheme, currentUser, setCurrentUser,
        managerSession, setManagerSession, hotels, rooms, bookings,
        addBooking, addReview, selectedHotel, setSelectedHotel,
        partnerModalOpen, setPartnerModalOpen, formatPrice
      }}>
        <div
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          className={`min-h-screen transition-colors duration-300 font-sans flex items-center justify-center p-4 ${
            theme === 'dark' ? 'bg-[#0f172a] text-slate-100' : 'bg-slate-100 text-slate-900'
          }`}
        >
          <AuthPortal 
            authScreen={authScreen} setAuthScreen={setAuthScreen}
            authName={authName} setAuthName={setAuthName}
            authEmail={authEmail} setAuthEmail={setAuthEmail}
            authPassword={authPassword} setAuthPassword={setAuthPassword}
            onSuccess={(user: UserProfile) => setCurrentUser(user)}
          />
        </div>
      </GlobalStateContext.Provider>
    );
  }

  return (
    <GlobalStateContext.Provider value={{
      language, setLanguage,
      theme, setTheme,
      currentUser, setCurrentUser,
      managerSession, setManagerSession,
      hotels, rooms, bookings,
      addBooking, addReview,
      selectedHotel, setSelectedHotel,
      partnerModalOpen, setPartnerModalOpen,
      formatPrice
    }}>
      <div
        dir={language === 'ar' ? 'rtl' : 'ltr'}
        className={`min-h-screen transition-colors duration-300 font-sans ${
          theme === 'dark' ? 'bg-[#0f172a] text-slate-100' : 'bg-slate-50 text-slate-900'
        }`}
      >
        <Navbar />
        <MainRouter />
        <PartnerLoginModal />
      </div>
    </GlobalStateContext.Provider>
  );
}

// --- 3. COMPONENTS ---

function useGlobal() {
  const context = useContext(GlobalStateContext);
  if (!context) throw new Error('useGlobal must be used within GlobalStateProvider');
  return context;
}

function useT() {
  const { language } = useGlobal();
  return translations[language];
}

// Auth Portal Component (Name & Password Registration / Login)
function AuthPortal({ authScreen, setAuthScreen, authName, setAuthName, authEmail, setAuthEmail, authPassword, setAuthPassword, onSuccess }: any) {
  const { language, setLanguage, theme, setTheme, setPartnerModalOpen } = useGlobal();
  const t = useT();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim() || !authPassword.trim()) return;
    onSuccess({
      name: authName.trim() || authEmail.split('@')[0],
      email: authEmail.trim()
    });
  };

  return (
    <div className={`max-w-md w-full p-8 rounded-3xl border shadow-2xl space-y-6 ${
      theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
    }`}>
      {/* Top Header & Language / Theme Toggles */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-black">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-black tracking-wider text-lg">{t.brandTitle}</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-xl border border-slate-700 text-amber-500 hover:bg-amber-500/10"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="px-3 py-1.5 rounded-xl border border-slate-700 text-xs font-bold text-amber-500"
          >
            {language === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black">{t.authTitle}</h2>
        <p className="text-xs text-slate-400">{t.authSubtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {authScreen === 'signup' && (
          <div>
            <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.fullName}</label>
            <div className="relative flex items-center">
              <User className="absolute left-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                required
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>
        )}

        <div>
          <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.emailOrUser}</label>
          <div className="relative flex items-center">
            <Mail className="absolute left-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              required
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              placeholder="user@stayluxe.com"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.password}</label>
          <div className="relative flex items-center">
            <Lock className="absolute left-3 w-4 h-4 text-slate-400" />
            <input
              type="password"
              required
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/20"
        >
          {authScreen === 'signup' ? t.signUpBtn : t.signInBtn}
        </button>
      </form>

      <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
        <span className="text-slate-400">
          {authScreen === 'signup' ? t.hasAccount : t.noAccount}
        </span>
        <button
          onClick={() => setAuthScreen(authScreen === 'signup' ? 'signin' : 'signup')}
          className="font-bold text-amber-400 hover:underline"
        >
          {authScreen === 'signup' ? t.switchSignin : t.switchSignup}
        </button>
      </div>

      <div className="text-center pt-2">
        <button
          onClick={() => setPartnerModalOpen(true)}
          className="text-xs text-slate-400 hover:text-amber-400 font-bold underline"
        >
          {t.partnerLogin}
        </button>
      </div>
    </div>
  );
}

// Navbar Component
function Navbar() {
  const { language, setLanguage, theme, setTheme, currentUser, setCurrentUser, managerSession, setManagerSession, setSelectedHotel, setPartnerModalOpen } = useGlobal();
  const t = useT();

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-md ${
      theme === 'dark' ? 'bg-[#0f172a]/90 border-slate-800 text-white' : 'bg-white/90 border-slate-200 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <div
          onClick={() => { setManagerSession({ role: 'guest' }); setSelectedHotel(null); }}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-black shadow-md">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-black tracking-wider">{t.brandTitle}</span>
            <span className="block text-[10px] tracking-widest text-amber-500 font-bold uppercase">{t.brandSubtitle}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {managerSession.role === 'manager' ? (
            <button
              onClick={() => setManagerSession({ role: 'guest' })}
              className="px-4 py-2 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/30 text-xs font-bold hover:bg-amber-500/20 transition-colors"
            >
              {t.backToHome}
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-400 hidden sm:inline">👤 {currentUser?.name}</span>
              <button
                onClick={() => setCurrentUser(null)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold border border-slate-700 transition-colors"
              >
                {t.signOut}
              </button>
              <button
                onClick={() => setPartnerModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-bold border border-slate-700 transition-colors flex items-center space-x-1.5"
              >
                <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.partnerLogin}</span>
              </button>
            </div>
          )}

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2.5 rounded-xl border border-slate-700/50 text-amber-500 hover:bg-amber-500/10 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="px-3.5 py-2 rounded-xl border border-slate-700/50 text-xs font-bold flex items-center space-x-1.5 text-amber-500 hover:bg-amber-500/10 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'العربية' : 'English'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

// Router Controller
function MainRouter() {
  const { managerSession, selectedHotel } = useGlobal();

  if (managerSession.role === 'manager') {
    return <ManagerDashboard />;
  }

  if (selectedHotel) {
    return <HotelDetailsView />;
  }

  return <GuestHomeView />;
}

// Guest Home View
function GuestHomeView() {
  const { hotels, setSelectedHotel, theme, formatPrice } = useGlobal();
  const { language } = useGlobal();
  const t = useT();
  const [searchCity, setSearchCity] = useState('');

  const filteredHotels = hotels.filter(h => 
    h.city[language].toLowerCase().includes(searchCity.toLowerCase()) ||
    h.name[language].toLowerCase().includes(searchCity.toLowerCase())
  );

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <div className="relative bg-slate-900 text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight">{t.searchTitle}</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">{t.searchSubtitle}</p>

          {/* Search Bar */}
          <div className={`p-3 rounded-2xl shadow-2xl max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-3 border ${
            theme === 'dark' ? 'bg-slate-900/90 border-slate-700' : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center space-x-2 px-3 py-2.5 flex-1 w-full bg-slate-800/60 rounded-xl border border-slate-700/50">
              <Search className="w-4 h-4 text-amber-500" />
              <input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full bg-transparent text-white placeholder-slate-400 focus:outline-none text-sm"
              />
            </div>
            <button className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm transition-transform active:scale-95 shadow-md">
              {t.searchBtn}
            </button>
          </div>
        </div>
      </div>

      {/* Hotel Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black tracking-tight">{t.availableStays}</h2>
          <span className="text-xs text-slate-400 font-bold">{filteredHotels.length} Properties</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredHotels.map((hotel) => (
            <div
              key={hotel.id}
              onClick={() => setSelectedHotel(hotel)}
              className={`rounded-3xl overflow-hidden shadow-xl border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between ${
                theme === 'dark' ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-gray-200'
              }`}
            >
              <div className="h-64 overflow-hidden relative">
                <img src={hotel.images[0]} alt={hotel.name[language]} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amber-400 border border-slate-700 flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{hotel.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-white">
                  Manager Code: <span className="text-amber-400">{hotel.managerCode}</span>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-amber-500 font-bold uppercase tracking-wider mb-1 flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{hotel.city[language]}</span>
                  </div>
                  <h3 className="text-xl font-bold">{hotel.name[language]}</h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2">{hotel.description[language]}</p>
                </div>

                <div className="pt-4 border-t border-slate-800/50 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-black text-amber-500">{formatPrice(hotel.categories[0].priceUSD)}</span>
                    <span className="text-xs text-slate-400"> / {t.perNight}</span>
                  </div>
                  <button className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-white text-xs font-bold transition-colors">
                    {t.viewDetails}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Hotel Details View with True Isolated Tab Views & Multi-Room Toggle Selection
function HotelDetailsView() {
  const { selectedHotel, setSelectedHotel, rooms, currentUser, addBooking, addReview, theme, formatPrice } = useGlobal();
  const { language } = useGlobal();
  const t = useT();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'rooms' | 'floorplan' | 'reviews'>('rooms');

  // Multi-room selection support (toggle on/off)
  const [selectedRooms, setSelectedRooms] = useState<Room[]>([]);
  const [guestName, setGuestName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState('+20 100 555 0199');
  const [occupancy, setOccupancy] = useState<'1 Guest' | '2 Guests'>('2 Guests');
  const [checkIn, setCheckIn] = useState('2026-11-01');
  const [checkOut, setCheckOut] = useState('2026-11-05');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Review form state
  const [newReviewerName, setNewReviewerName] = useState(currentUser?.name || '');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  if (!selectedHotel) return null;

  const hotelRooms = rooms.filter(r => r.hotelId === selectedHotel.id);

  const toggleRoomSelection = (room: Room) => {
    if (selectedRooms.some(r => r.id === room.id)) {
      setSelectedRooms(selectedRooms.filter(r => r.id !== room.id));
    } else {
      setSelectedRooms([...selectedRooms, room]);
    }
  };

  const calculateTotalPriceUSD = () => {
    if (selectedRooms.length === 0) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    const baseSum = selectedRooms.reduce((acc, r) => acc + r.priceUSD, 0);
    return baseSum * diffDays;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRooms.length === 0) return;

    const newBooking = addBooking({
      hotelId: selectedHotel.id,
      roomNumbers: selectedRooms.map(r => r.roomNumber),
      categoryNames: selectedRooms.map(r => r.categoryName),
      guestName: guestName || 'Valued Guest',
      phone: phone || '+20 100 555 0199',
      checkIn,
      checkOut,
      totalPriceUSD: calculateTotalPriceUSD(),
      occupancy
    });

    setConfirmedBooking(newBooking);
    setSelectedRooms([]);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewerName.trim() || !newReviewComment.trim()) return;

    addReview(selectedHotel.id, {
      author: newReviewerName,
      rating: newReviewRating,
      comment: { en: newReviewComment, ar: newReviewComment },
      date: new Date().toISOString().split('T')[0]
    });

    setNewReviewerName('');
    setNewReviewComment('');
    setNewReviewRating(5);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <button
        onClick={() => setSelectedHotel(null)}
        className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold transition-colors flex items-center space-x-2"
      >
        <span>← {t.backToHome}</span>
      </button>

      {/* Hotel Photo Gallery */}
      <div className="space-y-4">
        <div className="h-[420px] rounded-3xl overflow-hidden shadow-2xl relative">
          <img src={selectedHotel.images[activeImageIndex]} alt={selectedHotel.name[language]} className="w-full h-full object-cover transition-all duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-8">
            <div className="space-y-2 text-white">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase">{selectedHotel.city[language]}</span>
                <span className="px-3 py-1 rounded-full bg-slate-900/80 text-amber-400 text-xs font-bold border border-slate-700">Manager Code: {selectedHotel.managerCode}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-black">{selectedHotel.name[language]}</h1>
            </div>
          </div>
        </div>

        {/* Thumbnail Selector */}
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {selectedHotel.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImageIndex(idx)}
              className={`w-28 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                activeImageIndex === idx ? 'border-amber-500 scale-105 shadow-lg' : 'border-slate-800 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* TRUE ISOLATED TAB NAVIGATION BAR */}
      <div className={`sticky top-20 z-30 p-2 rounded-2xl border backdrop-blur-md shadow-xl flex justify-center space-x-3 ${
        theme === 'dark' ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'
      }`}>
        <button
          onClick={() => setActiveTab('rooms')}
          className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center space-x-2 ${
            activeTab === 'rooms' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>{t.navRooms}</span>
        </button>
        <button
          onClick={() => setActiveTab('floorplan')}
          className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center space-x-2 ${
            activeTab === 'floorplan' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>{t.navFloorPlan}</span>
        </button>
        <button
          onClick={() => setActiveTab('reviews')}
          className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center space-x-2 ${
            activeTab === 'reviews' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>{t.navReviews}</span>
        </button>
      </div>

      {/* --- ISOLATED TAB 1: ROOM PACKAGES WITH CHECKMARKS --- */}
      {activeTab === 'rooms' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <h3 className="text-2xl font-black">{t.roomCategoriesTitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {selectedHotel.categories.map(cat => (
              <div key={cat.id} className={`rounded-3xl border overflow-hidden shadow-xl flex flex-col justify-between ${
                theme === 'dark' ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <div className="h-56 relative overflow-hidden">
                  <img src={cat.image} alt={cat.name[language]} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-slate-950/80 px-3.5 py-1.5 rounded-full text-xs font-black text-amber-400">
                    {formatPrice(cat.priceUSD)} / n
                  </div>
                  <div className="absolute bottom-3 left-3 bg-slate-950/80 px-3 py-1 rounded-full text-[10px] font-black uppercase text-white">
                    Tier: {cat.tier.toUpperCase()}
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-black mb-4">{cat.name[language]}</h4>
                    <div className="space-y-2.5">
                      {cat.perks[language].map((perk, idx) => (
                        <div key={idx} className="flex items-center space-x-2.5 text-xs font-bold text-slate-300">
                          <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] flex-shrink-0">✓</span>
                          <span>{perk}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('floorplan')}
                    className="w-full py-3 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-white text-xs font-bold transition-colors shadow-md"
                  >
                    Select on Building Map →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- ISOLATED TAB 2: ARCHITECTURAL FLOOR PLAN & BOOKING SIDEBAR --- */}
      {activeTab === 'floorplan' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 animate-in fade-in duration-200">
          
          {/* Left Column: Architectural Building Floor Plan with Multi-Room Toggle */}
          <div className="lg:col-span-2 space-y-6">
            <div className={`p-8 rounded-3xl border shadow-xl space-y-6 ${
              theme === 'dark' ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-gray-200'
            }`}>
              <div>
                <h3 className="text-xl font-black flex items-center space-x-2">
                  <Building className="w-5 h-5 text-amber-500" />
                  <span>{t.floorPlanTitle}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">{t.floorPlanSubtitle}</p>
              </div>

              {/* Precise Color Coded Legend */}
              <div className="flex flex-wrap gap-4 text-xs font-bold py-3 border-y border-slate-800">
                <span className="flex items-center space-x-1.5 text-blue-400">
                  <span className="w-4 h-4 rounded bg-blue-600 inline-block"></span>
                  <span>Standard Room (Blue)</span>
                </span>
                <span className="flex items-center space-x-1.5 text-emerald-400">
                  <span className="w-4 h-4 rounded bg-emerald-600 inline-block"></span>
                  <span>Deluxe Suite (Green)</span>
                </span>
                <span className="flex items-center space-x-1.5 text-amber-400">
                  <span className="w-4 h-4 rounded bg-amber-500 inline-block"></span>
                  <span>VIP Master Suite (Gold)</span>
                </span>
                <span className="flex items-center space-x-1.5 text-slate-400">
                  <span className="w-4 h-4 rounded bg-slate-800 flex items-center justify-center text-[10px] text-slate-500 font-black border border-slate-700">X</span>
                  <span>Occupied</span>
                </span>
              </div>

              {/* Architectural Building Layout Container */}
              <div className="bg-slate-950/80 p-6 rounded-3xl border border-slate-800 space-y-8 relative">
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900 border border-amber-500/40 px-4 py-2 rounded-2xl text-center shadow-2xl z-20 pointer-events-none hidden sm:block">
                  <div className="text-[10px] font-black uppercase tracking-widest text-amber-400">🏨 Central Lobby</div>
                  <div className="text-[9px] text-slate-400">Elevator & Concierge Core</div>
                </div>

                {(['North Wing (Lobby Side)', 'South Wing (Garden View)', 'East Wing (Sea View)'] as const).map(wing => {
                  const wingRooms = hotelRooms.filter(r => r.wing === wing);
                  if (wingRooms.length === 0) return null;

                  return (
                    <div key={wing} className="space-y-3 bg-slate-900/50 p-5 rounded-2xl border border-slate-800/80">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                        <span className="text-amber-400 uppercase tracking-wider font-black">{wing}</span>
                        <span className="text-slate-500">{wingRooms.length} Rooms</span>
                      </div>

                      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                        {wingRooms.map(room => {
                          const isOccupied = room.status === 'OCCUPIED';
                          const isSelected = selectedRooms.some(r => r.id === room.id);
                          const isVIP = room.tier === 'vip';
                          const isDeluxe = room.tier === 'deluxe';

                          let bgColor = 'bg-blue-600 hover:bg-blue-500 text-white';
                          if (isOccupied) {
                            bgColor = 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed opacity-70';
                          } else if (isSelected) {
                            bgColor = 'bg-pink-500 text-white ring-4 ring-white shadow-xl scale-105 z-10 font-black';
                          } else if (isVIP) {
                            bgColor = 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-black shadow-md';
                          } else if (isDeluxe) {
                            bgColor = 'bg-emerald-600 hover:bg-emerald-500 text-white font-bold';
                          }

                          return (
                            <button
                              key={room.id}
                              type="button"
                              disabled={isOccupied}
                              onClick={() => toggleRoomSelection(room)}
                              title={`Room #${room.roomNumber} - ${room.categoryName} - ${formatPrice(room.priceUSD)}/night`}
                              className={`h-11 rounded-xl text-xs font-mono font-black flex items-center justify-center transition-all relative group ${bgColor}`}
                            >
                              {isOccupied ? 'X' : room.roomNumber}

                              {/* Tooltip */}
                              <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-[10px] p-2 rounded-xl shadow-2xl border border-slate-700 z-30 whitespace-nowrap pointer-events-none">
                                <div>Room #{room.roomNumber} ({room.categoryName})</div>
                                <div className="text-amber-400">{formatPrice(room.priceUSD)} / night</div>
                                {isOccupied && <div className="text-rose-400">Occupied by {room.guestName}</div>}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Reservation Form for Multiple Selected Rooms */}
          <div className="space-y-6">
            <div className={`p-8 rounded-3xl border shadow-2xl sticky top-36 space-y-6 ${
              theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'
            }`}>
              <div>
                <div className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-1">{selectedHotel.city[language]}</div>
                <div className="text-3xl font-black">{formatPrice(calculateTotalPriceUSD())} <span className="text-xs text-slate-400 font-normal">total stay</span></div>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <div className="text-xs font-bold text-slate-400 uppercase">{t.roomAssigned}</div>
                  <div className="font-black text-amber-400 text-sm">
                    {selectedRooms.length > 0 
                      ? selectedRooms.map(r => `#${r.roomNumber}`).join(', ') 
                      : '⚠️ Click rooms on map to select (multi-room supported)'}
                  </div>
                  {selectedRooms.length > 0 && (
                    <div className="text-[11px] text-slate-300 bg-amber-500/10 border border-amber-500/30 p-2 rounded-xl">
                      ✓ {selectedRooms.length} room(s) selected
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.guestName}</label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Michael Jordan"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm font-medium focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.phone}</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +20 100 555 0199"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm font-medium focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.occupancy}</label>
                  <select
                    value={occupancy}
                    onChange={(e) => setOccupancy(e.target.value as ('1 Guest' | '2 Guests'))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
                  >
                    <option value="1 Guest">{t.oneGuest}</option>
                    <option value="2 Guests">{t.twoGuests}</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.checkIn}</label>
                    <input
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.checkOut}</label>
                    <input
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={selectedRooms.length === 0}
                  className="w-full py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/20 transition-transform active:scale-95 disabled:opacity-50"
                >
                  {t.bookNow}
                </button>
              </form>
            </div>
          </div>

        </div>
      )}

      {/* --- ISOLATED TAB 3: VERIFIED REVIEWS & LIVE 5-STAR RATING SYSTEM --- */}
      {activeTab === 'reviews' && (
        <div className={`p-8 rounded-3xl border shadow-xl space-y-8 animate-in fade-in duration-200 ${
          theme === 'dark' ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-gray-200'
        }`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-black flex items-center space-x-2">
                <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
                <span>{t.reviewsTitle}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">Overall Hotel Score updates in real-time as users submit reviews.</p>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/30 px-5 py-2.5 rounded-2xl text-amber-400 font-black text-lg flex items-center space-x-2">
              <span>★ {selectedHotel.rating}</span>
              <span className="text-xs text-slate-400 font-normal">({selectedHotel.reviewsCount} reviews)</span>
            </div>
          </div>

          {/* Review Feed */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedHotel.reviews.map((rev, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-950/40 border border-slate-800/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-white">{rev.author}</span>
                  <div className="flex items-center space-x-1 text-amber-400 text-xs">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-300 italic">"{rev.comment[language]}"</p>
                <div className="text-[10px] text-slate-500">{rev.date}</div>
              </div>
            ))}
          </div>

          {/* Interactive Review Submission Form */}
          <form onSubmit={handleReviewSubmit} className="bg-slate-950/60 p-6 rounded-3xl border border-slate-800 space-y-4">
            <h4 className="font-black text-base">{t.writeReview}</h4>

            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-400">Select Rating:</span>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewReviewRating(star)}
                    className={`p-1 ${newReviewRating >= star ? 'text-amber-400' : 'text-slate-600'}`}
                  >
                    <Star className="w-5 h-5 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={newReviewerName}
                onChange={(e) => setNewReviewerName(e.target.value)}
                placeholder={t.yourName}
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
              />
              <input
                type="text"
                required
                value={newReviewComment}
                onChange={(e) => setNewReviewComment(e.target.value)}
                placeholder={t.yourComment}
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-md"
            >
              {t.submitReview}
            </button>
          </form>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmedBooking && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-8 text-white shadow-2xl space-y-6 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black">{t.reservationConfirmed}</h3>
              <p className="text-xs text-slate-400">{t.bookingSuccessMsg}</p>
            </div>

            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 text-left space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">{t.roomAssigned}:</span>
                <span className="font-bold text-amber-400">{confirmedBooking.roomNumbers.map(n => `#${n}`).join(', ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{t.guestName}:</span>
                <span className="font-bold text-white">{confirmedBooking.guestName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{t.occupancy}:</span>
                <span className="font-bold text-white">{confirmedBooking.occupancy}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{t.dates}:</span>
                <span className="font-bold text-white">{confirmedBooking.checkIn} to {confirmedBooking.checkOut}</span>
              </div>
            </div>

            <button
              onClick={() => { setConfirmedBooking(null); setSelectedHotel(null); }}
              className="w-full py-3.5 rounded-xl bg-amber-500 text-slate-950 font-black text-sm"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Partner Login Modal with Isolated Manager Codes ('HOTEL-A', 'HOTEL-B', 'HOTEL-C')
function PartnerLoginModal() {
  const { partnerModalOpen, setPartnerModalOpen, setManagerSession, hotels } = useGlobal();
  const t = useT();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  if (!partnerModalOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const matchedHotel = hotels.find(h => h.managerCode.toLowerCase() === code.trim().toLowerCase());

    if (matchedHotel) {
      setManagerSession({ role: 'manager', hotelId: matchedHotel.id });
      setPartnerModalOpen(false);
      setCode('');
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-8 text-white shadow-2xl relative space-y-6">
        <button
          onClick={() => setPartnerModalOpen(false)}
          className="absolute top-6 right-6 w-8 h-8 rounded-full bg-slate-950 flex items-center justify-center text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto">
            <KeyRound className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black">{t.managerPortal}</h3>
          <p className="text-xs text-slate-400">{t.enterHotelCode}</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-xs font-bold text-center">
            {t.invalidCode}
          </div>
        )}

        <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
          <div className="font-bold text-amber-400">💡 Isolated Manager Codes:</div>
          <div>• Paris Grand Palace: <code className="text-white font-mono">HOTEL-A</code></div>
          <div>• Maldives Resort: <code className="text-white font-mono">HOTEL-B</code></div>
          <div>• Tokyo Serenity: <code className="text-white font-mono">HOTEL-C</code></div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="text"
            required
            autoFocus
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={t.codePlaceholder}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-center font-black tracking-widest text-lg uppercase focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/20"
          >
            {t.loginBtn}
          </button>
        </form>
      </div>
    </div>
  );
}

// Manager Dashboard with Architectural Building Floor Plan PMS & Walk-in Map Selector
function ManagerDashboard() {
  const { managerSession, hotels, rooms, bookings, theme, addBooking, formatPrice } = useGlobal();
  const t = useT();

  const [activeTab, setActiveTab] = useState<'overview' | 'upcoming' | 'crm' | 'walkin'>('overview');
  const [guestSearch, setGuestSearch] = useState('');

  const currentHotel = hotels.find(h => h.id === managerSession.hotelId) || hotels[0];
  const hotelRooms = rooms.filter(r => r.hotelId === currentHotel.id);
  const hotelBookings = bookings.filter(b => b.hotelId === currentHotel.id);

  const filteredBookings = hotelBookings.filter(b =>
    b.guestName.toLowerCase().includes(guestSearch.toLowerCase()) ||
    b.roomNumbers.some(n => n.toLowerCase().includes(guestSearch.toLowerCase()))
  );

  // Walk-in / Front Desk booking state using MAP SELECTOR
  const [walkInSelectedRoom, setWalkInSelectedRoom] = useState<Room | null>(null);
  const [walkInName, setWalkInName] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');
  const [walkInOccupancy, setWalkInOccupancy] = useState<'1 Guest' | '2 Guests'>('2 Guests');
  const [walkInCheckIn, setWalkInCheckIn] = useState('2026-11-01');
  const [walkInCheckOut, setWalkInCheckOut] = useState('2026-11-05');
  const [walkInSuccess, setWalkInSuccess] = useState(false);

  const handleWalkInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walkInSelectedRoom) return;

    addBooking({
      hotelId: currentHotel.id,
      roomNumbers: [walkInSelectedRoom.roomNumber],
      categoryNames: [walkInSelectedRoom.categoryName],
      guestName: walkInName,
      phone: walkInPhone,
      checkIn: walkInCheckIn,
      checkOut: walkInCheckOut,
      totalPriceUSD: walkInSelectedRoom.priceUSD * 3,
      occupancy: walkInOccupancy
    });

    setWalkInSuccess(true);
    setTimeout(() => setWalkInSuccess(false), 3000);
    setWalkInName('');
    setWalkInPhone('');
    setWalkInSelectedRoom(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Dashboard Header & 4-Tab Navigation */}
      <div className={`p-6 sm:p-8 rounded-3xl border shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 ${
        theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'
      }`}>
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <div className="text-xs font-bold text-amber-500 uppercase tracking-widest">Manager Code: {currentHotel.managerCode} (Isolated)</div>
            <h1 className="text-2xl font-black">{currentHotel.name.en}</h1>
            <p className="text-xs text-slate-400">{currentHotel.city.en} Property Management System</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 bg-slate-950 p-2 rounded-2xl border border-slate-800 w-full lg:w-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'overview' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.liveOverview}
          </button>
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'upcoming' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.upcoming}
          </button>
          <button
            onClick={() => setActiveTab('crm')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'crm' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.guestDirectory}
          </button>
          <button
            onClick={() => setActiveTab('walkin')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'walkin' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.frontDeskMode}
          </button>
        </div>
      </div>

      {/* Tab 1: Live Overview (Architectural Building Layout PMS Grid) */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">{t.liveOverview}</h3>
            <div className="flex space-x-4 text-xs font-bold">
              <span className="flex items-center space-x-1.5 text-emerald-400">
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span>{hotelRooms.filter(r => r.status === 'VACANT').length} Vacant</span>
              </span>
              <span className="flex items-center space-x-1.5 text-rose-400">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span>{hotelRooms.filter(r => r.status === 'OCCUPIED').length} Occupied</span>
              </span>
            </div>
          </div>

          <div className={`p-8 rounded-3xl border shadow-xl space-y-6 ${
            theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'
          }`}>
            <div className="bg-slate-950/80 p-6 rounded-3xl border border-slate-800 space-y-8 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900 border border-amber-500/40 px-4 py-2 rounded-2xl text-center shadow-2xl z-20 pointer-events-none hidden sm:block">
                <div className="text-[10px] font-black uppercase tracking-widest text-amber-400">🏨 Central Lobby</div>
                <div className="text-[9px] text-slate-400">Elevator & Concierge Core</div>
              </div>

              {(['North Wing (Lobby Side)', 'South Wing (Garden View)', 'East Wing (Sea View)'] as const).map(wing => {
                const wingRooms = hotelRooms.filter(r => r.wing === wing);
                if (wingRooms.length === 0) return null;

                return (
                  <div key={wing} className="space-y-3 bg-slate-900/50 p-5 rounded-2xl border border-slate-800/80">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                      <span className="text-amber-400 uppercase tracking-wider font-black">{wing}</span>
                      <span className="text-slate-500">{wingRooms.length} Rooms</span>
                    </div>

                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                      {wingRooms.map(room => {
                        const isOccupied = room.status === 'OCCUPIED';

                        return (
                          <div
                            key={room.id}
                            title={isOccupied ? `Room #${room.roomNumber} - Occupied by ${room.guestName} (${room.occupancy})` : `Room #${room.roomNumber} - Available`}
                            className={`h-11 rounded-xl text-xs font-mono font-black flex items-center justify-center transition-all relative group cursor-pointer ${
                              isOccupied
                                ? 'bg-slate-800 text-slate-500 border border-slate-700 opacity-70'
                                : room.tier === 'vip'
                                ? 'bg-amber-500 text-slate-950'
                                : room.tier === 'deluxe'
                                ? 'bg-emerald-600 text-white'
                                : 'bg-blue-600 text-white'
                            }`}
                          >
                            {isOccupied ? 'X' : room.roomNumber}

                            {/* Detailed Popover on Hover for Manager */}
                            <div className="absolute bottom-full mb-2 hidden group-hover:block bg-slate-950 text-white text-[11px] p-3 rounded-xl shadow-2xl border border-slate-700 z-30 w-48 pointer-events-none space-y-1">
                              <div className="font-bold text-amber-400">Room #{room.roomNumber} ({room.categoryName})</div>
                              <div className="text-slate-300">Status: {isOccupied ? 'Occupied' : 'Vacant'}</div>
                              {isOccupied && (
                                <>
                                  <div className="text-slate-300">Guest: {room.guestName}</div>
                                  <div className="text-slate-400">Phone: {room.phone}</div>
                                  <div className="text-amber-300">Occupancy: {room.occupancy}</div>
                                  <div className="text-amber-300">Checkout: {room.checkOut}</div>
                                </>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Upcoming Departures */}
      {activeTab === 'upcoming' && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold">{t.upcoming}</h3>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
            <div className="p-6 space-y-4">
              {hotelBookings.length === 0 ? (
                <div className="text-center py-10 text-slate-500 text-sm">No upcoming departures for this property.</div>
              ) : (
                hotelBookings.map(b => (
                  <div key={b.id} className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700 flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="font-bold text-white text-sm">{b.guestName} ({b.phone})</div>
                      <div className="text-xs text-slate-400">Rooms: {b.roomNumbers.map(n => `#${n}`).join(', ')} — {b.occupancy}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-amber-400">Egress Date</div>
                      <div className="text-sm font-black text-white">{b.checkOut}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Guest Directory (CRM) */}
      {activeTab === 'crm' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h3 className="text-xl font-bold">{t.guestDirectory}</h3>
            <input
              type="text"
              value={guestSearch}
              onChange={(e) => setGuestSearch(e.target.value)}
              placeholder={t.searchGuest}
              className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-white text-xs font-medium focus:outline-none focus:border-amber-500 w-full sm:w-80"
            />
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400 bg-slate-950/50">
                    <th className="p-4">{t.guestName}</th>
                    <th className="p-4">{t.phone}</th>
                    <th className="p-4">{t.roomNumber}</th>
                    <th className="p-4">{t.occupancy}</th>
                    <th className="p-4">{t.dates}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-sm">
                  {filteredBookings.map(b => (
                    <tr key={b.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="p-4 font-bold text-white">{b.guestName}</td>
                      <td className="p-4 text-slate-400">{b.phone}</td>
                      <td className="p-4 text-amber-400 font-bold">{b.roomNumbers.map(n => `#${n}`).join(', ')}</td>
                      <td className="p-4 text-slate-300">{b.occupancy}</td>
                      <td className="p-4 text-slate-400 text-xs">{b.checkIn} to {b.checkOut}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Front Desk Walk-In Booking */}
      {activeTab === 'walkin' && (
        <div className="space-y-6 max-w-3xl mx-auto">
          <div className={`p-8 rounded-3xl border shadow-xl space-y-6 ${
            theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'
          }`}>
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-black">{t.frontDeskMode}</h3>
              <p className="text-xs text-slate-400">Click a vacant room on the architectural map below to assign it for walk-in reservation.</p>
            </div>

            {walkInSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-xl text-xs font-bold text-center">
                ✓ Walk-in reservation created and room status synchronized!
              </div>
            )}

            {/* Manager Floor Plan Selector for Walk-in */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Select Room from Building Map:</div>
              <div className="grid grid-cols-6 sm:grid-cols-12 gap-2">
                {hotelRooms.map(r => {
                  const isOccupied = r.status === 'OCCUPIED';
                  const isSelected = walkInSelectedRoom?.id === r.id;

                  return (
                    <button
                      key={r.id}
                      type="button"
                      disabled={isOccupied}
                      onClick={() => setWalkInSelectedRoom(r)}
                      className={`h-9 rounded-lg text-xs font-mono font-black flex items-center justify-center transition-all ${
                        isOccupied 
                          ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                          : isSelected 
                          ? 'bg-pink-500 text-white ring-2 ring-white scale-105' 
                          : 'bg-emerald-600 text-white hover:bg-emerald-500'
                      }`}
                    >
                      {isOccupied ? 'X' : r.roomNumber}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleWalkInSubmit} className="space-y-4">
              <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase">{t.roomAssigned}:</span>
                <span className="font-black text-amber-400 text-sm">
                  {walkInSelectedRoom ? `Room #${walkInSelectedRoom.roomNumber} (${walkInSelectedRoom.categoryName})` : '⚠️ Please select a room from map above'}
                </span>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.guestName}</label>
                <input
                  type="text"
                  required
                  value={walkInName}
                  onChange={(e) => setWalkInName(e.target.value)}
                  placeholder="e.g. John Smith"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.phone}</label>
                <input
                  type="text"
                  required
                  value={walkInPhone}
                  onChange={(e) => setWalkInPhone(e.target.value)}
                  placeholder="e.g. +20 100 555 9988"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.occupancy}</label>
                <select
                  value={walkInOccupancy}
                  onChange={(e) => setWalkInOccupancy(e.target.value as ('1 Guest' | '2 Guests'))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
                >
                  <option value="1 Guest">{t.oneGuest}</option>
                  <option value="2 Guests">{t.twoGuests}</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.checkIn}</label>
                  <input
                    type="date"
                    required
                    value={walkInCheckIn}
                    onChange={(e) => setWalkInCheckIn(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">{t.checkOut}</label>
                  <input
                    type="date"
                    required
                    value={walkInCheckOut}
                    onChange={(e) => setWalkInCheckOut(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs font-medium focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!walkInSelectedRoom}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-lg shadow-amber-500/20 disabled:opacity-50"
              >
                {t.createWalkIn}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
