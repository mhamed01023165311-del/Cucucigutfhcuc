import React, { useEffect, useState } from 'react';
import { Booking } from '../types';
import { useStore } from '../store/useStore';
import { X, Calendar, MapPin, CheckCircle, Clock, XCircle, Loader2 } from 'lucide-react';

export const BookingsModal: React.FC = () => {
  const { bookingsModalOpen, setBookingsModalOpen, user } = useStore();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!bookingsModalOpen || !user) return;
    const fetchBookings = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/user/bookings', {
          headers: {
            'Authorization': `Bearer ${user.uid}`,
          },
        });
        const data = await res.json();
        setBookings(data.bookings || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [bookingsModalOpen, user]);

  if (!bookingsModalOpen) return null;

  const handleCancelBooking = async (id: number) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    try {
      const res = await fetch(`/api/bookings/${id}/cancel`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user?.uid}`,
        },
      });
      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: 'CANCELLED' } : b))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto text-white shadow-2xl relative p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={() => setBookingsModalOpen(false)}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-950 text-white flex items-center justify-center hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-black mb-6 flex items-center space-x-2">
          <Calendar className="w-6 h-6 text-amber-400" />
          <span>My Reservations</span>
        </h2>

        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-amber-400" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-16 text-slate-400 space-y-2">
            <p className="text-lg">You have no active reservations yet.</p>
            <p className="text-sm">Explore our luxury hotels to book your next stay.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => {
              const isConfirmed = booking.status === 'CONFIRMED';
              const isPending = booking.status === 'PENDING';
              const isCancelled = booking.status === 'CANCELLED';

              return (
                <div key={booking.id} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    {booking.images && booking.images[0] && (
                      <img src={booking.images[0]} alt={booking.hotel_name} className="w-20 h-20 rounded-xl object-cover" />
                    )}
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center space-x-1 ${
                          isConfirmed ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                          isPending ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                          'bg-red-500/10 text-red-400 border border-red-500/30'
                        }`}>
                          {isConfirmed && <CheckCircle className="w-3 h-3" />}
                          {isPending && <Clock className="w-3 h-3" />}
                          {isCancelled && <XCircle className="w-3 h-3" />}
                          <span>{booking.status}</span>
                        </span>
                        <span className="text-xs text-slate-400">ID: #{booking.id}</span>
                      </div>
                      <h4 className="font-bold text-lg">{booking.hotel_name}</h4>
                      <p className="text-xs text-slate-300">{booking.room_type} • {booking.city}</p>
                      <p className="text-xs text-amber-400 font-semibold">{booking.check_in} to {booking.check_out}</p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-0 border-slate-700 gap-2">
                    <div className="text-lg font-black text-amber-400">${booking.total_price}</div>
                    {!isCancelled && (
                      <button
                        onClick={() => handleCancelBooking(booking.id)}
                        className="text-xs text-red-400 hover:text-red-300 font-bold px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition-colors"
                      >
                        Cancel Reservation
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
