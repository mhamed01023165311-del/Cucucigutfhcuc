import { create } from 'zustand';
import { Hotel, SearchParams, User, Booking } from '../types';
import { format, addDays } from 'date-fns';

interface State {
  user: User | null;
  setUser: (user: User | null) => void;
  
  searchParams: SearchParams;
  setSearchParams: (params: Partial<SearchParams>) => void;

  hotels: Hotel[];
  setHotels: (hotels: Hotel[]) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;

  selectedHotel: Hotel | null;
  setSelectedHotel: (hotel: Hotel | null) => void;

  activeTab: 'search' | 'bookings' | 'admin' | 'manager';
  setActiveTab: (tab: 'search' | 'bookings' | 'admin' | 'manager') => void;

  favorites: number[];
  toggleFavorite: (hotelId: number) => void;

  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;

  bookingsModalOpen: boolean;
  setBookingsModalOpen: (open: boolean) => void;

  adminModalOpen: boolean;
  setAdminModalOpen: (open: boolean) => void;
}

const tomorrow = format(addDays(new Date(), 1), 'yyyy-MM-dd');
const nextWeek = format(addDays(new Date(), 4), 'yyyy-MM-dd');

export const useStore = create<State>((set) => ({
  user: { uid: 'demo_user_123', email: 'traveler@stayluxe.com', name: 'Alex Morgan', role: 'GUEST' },
  setUser: (user) => set({ user }),

  searchParams: {
    city: 'All',
    startDate: tomorrow,
    endDate: nextWeek,
    guests: 2,
    minPrice: 0,
    maxPrice: 2000,
    amenities: [],
    minRating: 0,
  },
  setSearchParams: (params) =>
    set((state) => ({ searchParams: { ...state.searchParams, ...params } })),

  hotels: [],
  setHotels: (hotels) => set({ hotels }),
  loading: false,
  setLoading: (loading) => set({ loading }),

  selectedHotel: null,
  setSelectedHotel: (hotel) => set({ selectedHotel: hotel }),

  activeTab: 'search',
  setActiveTab: (activeTab) => set({ activeTab }),

  favorites: [1, 3],
  toggleFavorite: (hotelId) =>
    set((state) => ({
      favorites: state.favorites.includes(hotelId)
        ? state.favorites.filter((id) => id !== hotelId)
        : [...state.favorites, hotelId],
    })),

  authModalOpen: false,
  setAuthModalOpen: (authModalOpen) => set({ authModalOpen }),

  bookingsModalOpen: false,
  setBookingsModalOpen: (bookingsModalOpen) => set({ bookingsModalOpen }),

  adminModalOpen: false,
  setAdminModalOpen: (adminModalOpen) => set({ adminModalOpen }),
}));
