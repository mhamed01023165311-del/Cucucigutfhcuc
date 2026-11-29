export interface Hotel {
  id: number;
  name: string;
  city: string;
  latitude: number;
  longitude: number;
  description: string;
  images: string[];
  amenities: string[];
  base_rating: number;
  min_price?: number;
  manager_code?: string;
  manager_uid?: string;
  created_at: string;
}

export interface Room {
  id: number;
  hotel_id: number;
  room_number: string;
  room_type: string;
  price_per_night: number;
  max_occupancy: number;
}

export interface Booking {
  id: number;
  room_id: number;
  user_id: string;
  guest_name: string;
  guest_phone: string;
  check_in: string;
  check_out: string;
  total_price: number;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'REFUNDED';
  stripe_payment_id?: string;
  created_at: string;
  room_type?: string;
  room_number?: string;
  hotel_name?: string;
  city?: string;
  images?: string[];
}

export interface Review {
  id: number;
  hotel_id: number;
  user_id: string;
  user_name?: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface SearchParams {
  city: string;
  startDate: string;
  endDate: string;
  guests: number;
  minPrice: number;
  maxPrice: number;
  amenities: string[];
  minRating: number;
}

export interface User {
  uid: string;
  email: string;
  name: string;
  role: 'GUEST' | 'ADMIN' | 'MANAGER';
}
