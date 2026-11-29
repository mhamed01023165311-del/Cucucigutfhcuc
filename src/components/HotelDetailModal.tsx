import React, { useEffect, useState } from 'react';
import { Hotel, Room, Review } from '../types';
import { useStore } from '../store/useStore';
import { X, Star, MapPin, CheckCircle, Loader2, Calendar, User, Phone } from 'lucide-react';
import { differenceInDays, parseISO } from 'date-fns';

export const HotelDetailModal: React.FC = () => {
  const { selectedHotel, setSelectedHotel, searchParams, user, setAuthModalOpen } = useStore();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingDetails, setLoadingDetails] = useState(true);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingLoading, setBookingLoading] = useState<false | number>(false);

  // Guest Details State
  const [guestName, setGuestName] = useState(user?.name || 'Alex Morgan');
  const [guestPhone, setGuestPhone] = useState('+1 (555) 234-5678');

  useEffect(() => {
    if (!selectedHotel) return;
    const fetchDetails = async () => {
      setLoadingDetails(true);
      try {
        const res = await fetch(`/api/hotels/${selectedHotel.id}`);
        const data = await res.json();
        setRooms(data.rooms || []);
        setReviews(data.reviews || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingDetails(false);
      }
    };
    fetchDetails();
  }, [selectedHotel]);

  if (!selectedHotel) return null;

  const nights = differenceInDays(parseISO(searchParams.endDate), parseISO(searchParams.startDate)) || 1;

  const handleBookRoom = async (room: Room) => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }

    if (!guestName || !guestPhone) {
      setBookingError('Please enter guest full name and phone number.');
      return;
    }

    setBookingLoading(room.id);
    setBookingError(null);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.uid}`,
        },
        body: JSON.stringify({
          roomId: room.id,
          checkIn: searchParams.startDate,
          checkOut: searchParams.endDate,
          guestName,
          guestPhone,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Booking failed');
      }

      window.location.href = data.checkoutUrl;
    } catch (err: any) {
      setBookingError(err.message || 'Failed to complete booking');
      setBookingLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto text-slate-900 dark:text-white shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={() => setSelectedHotel(null)}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-950/80 text-white flex items-center justify-center hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery Header */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-2 bg-slate-950">
          {selectedHotel.images?.map((img, idx) => (
            <div key={idx} className={`${idx === 0 ? 'md:col-span-2 h-72' : 'h-35 md:h-36'} overflow-hidden rounded-2xl`}>
              <img src={img} alt={selectedHotel.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>

        {/* Content Section */}
        <div className="p-6 sm:p-8 space-y-8">
          <div>
            <div className="flex items-center space-x-2 text-amber-500 text-sm font-semibold mb-2">
              <MapPin className="w-4 h-4" />
              <span>{selectedHotel.city}</span>
              <span className="text-slate-400">•</span>
              <div className="flex items-center space-x-1 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span className="font-bold text-amber-500">{selectedHotel.base_rating}</span>
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black">{selectedHotel.name}</h2>
            <p className="text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">{selectedHotel.description}</p>
          </div>

          {/* Guest Details Input Form for Booking */}
          <div className="bg-slate-100 dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="font-bold text-base flex items-center space-x-2">
              <User className="w-4 h-4 text-amber-500" />
              <span>Guest Reservation Details</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 block mb-1">Full Name</label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-amber-500 text-sm"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 block mb-1">Phone Number</label>
                <input
                  type="text"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-amber-500 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Room Selection */}
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black">Available Rooms</h3>
              <div className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-500" />
                <span>{searchParams.startDate} to {searchParams.endDate} ({nights} {nights === 1 ? 'night' : 'nights'})</span>
              </div>
            </div>

            {bookingError && (
              <div className="bg-red-500/10 border border-red-500 text-red-500 dark:text-red-400 p-4 rounded-xl text-sm font-medium">
                {bookingError}
              </div>
            )}

            {loadingDetails ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
              </div>
            ) : (
              <div className="space-y-4">
                {rooms.map((room) => {
                  const totalPrice = Number(room.price_per_night) * nights;
                  const isBookingThis = bookingLoading === room.id;

                  return (
                    <div key={room.id} className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-bold text-amber-600 dark:text-amber-400">Room #{room.room_number}</div>
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white">{room.room_type}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Max Occupancy: {room.max_occupancy} guests • Instant confirmation</p>
                      </div>
                      <div className="flex items-center space-x-6 w-full sm:w-auto justify-between sm:justify-end">
                        <div className="text-right">
                          <div className="text-2xl font-black text-amber-600 dark:text-amber-400">${room.price_per_night} <span className="text-xs font-normal text-slate-500 dark:text-slate-400">/ night</span></div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">Total: ${totalPrice} for {nights} nights</div>
                        </div>
                        <button
                          disabled={Boolean(bookingLoading)}
                          onClick={() => handleBookRoom(room)}
                          className="bg-gradient-to-r from-amber-500 to-amber-400 hover:brightness-110 text-slate-950 font-black px-6 py-3 rounded-xl shadow-lg shadow-amber-500/20 flex items-center space-x-2 transition-transform active:scale-95 disabled:opacity-50"
                        >
                          {isBookingThis && <Loader2 className="w-4 h-4 animate-spin" />}
                          <span>Book Now</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
