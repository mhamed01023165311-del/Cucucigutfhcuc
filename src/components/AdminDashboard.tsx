import React, { useEffect, useState } from 'react';
import { Hotel, Booking } from '../types';
import { useStore } from '../store/useStore';
import { ShieldCheck, Plus, Building, Calendar, DollarSign, Loader2, CheckCircle, XCircle } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { user } = useStore();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'hotels' | 'bookings'>('hotels');

  // New Hotel Form State
  const [newHotelName, setNewHotelName] = useState('');
  const [newHotelCity, setNewHotelCity] = useState('Paris');
  const [newHotelDescription, setNewHotelDescription] = useState('');
  const [newHotelPrice, setNewHotelPrice] = useState(350);
  const [addingHotel, setAddingHotel] = useState(false);

  useEffect(() => {
    const fetchAdminData = async () => {
      setLoading(true);
      try {
        const [hRes, bRes] = await Promise.all([
          fetch('/api/admin/hotels', { headers: { 'Authorization': `Bearer ${user?.uid}` } }),
          fetch('/api/admin/bookings', { headers: { 'Authorization': `Bearer ${user?.uid}` } })
        ]);
        const hData = await hRes.json();
        const bData = await bRes.json();
        setHotels(hData.hotels || []);
        setBookings(bData.bookings || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, [user]);

  const handleAddHotel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHotelName || !newHotelDescription) return;
    setAddingHotel(true);

    try {
      const res = await fetch('/api/admin/hotels', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user?.uid}`,
        },
        body: JSON.stringify({
          name: newHotelName,
          city: newHotelCity,
          description: newHotelDescription,
          pricePerNight: Number(newHotelPrice),
          images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'],
          amenities: ['WiFi', 'Pool', 'Spa', 'Valet Parking'],
          base_rating: 4.9,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setHotels([data.hotel, ...hotels]);
        setNewHotelName('');
        setNewHotelDescription('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAddingHotel(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-white space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black">Admin Command Center</h1>
            <p className="text-slate-400 text-sm">Manage luxury property inventory, inventory pricing, and guest bookings.</p>
          </div>
        </div>
        <div className="flex space-x-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('hotels')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'hotels' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            Hotels ({hotels.length})
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'bookings' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            Bookings ({bookings.length})
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
        </div>
      ) : activeTab === 'hotels' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Hotel Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
            <h3 className="text-xl font-bold flex items-center space-x-2">
              <Plus className="w-5 h-5 text-indigo-400" />
              <span>Add New Property</span>
            </h3>
            <form onSubmit={handleAddHotel} className="space-y-4">
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">Hotel Name</label>
                <input
                  type="text"
                  required
                  value={newHotelName}
                  onChange={(e) => setNewHotelName(e.target.value)}
                  placeholder="e.g. Grand Azure Palace"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-medium focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">City</label>
                <select
                  value={newHotelCity}
                  onChange={(e) => setNewHotelCity(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-medium focus:outline-none focus:border-indigo-500"
                >
                  {['Paris', 'Tokyo', 'New York', 'Santorini', 'Maldives', 'London', 'Rome', 'Dubai', 'Sydney', 'Zurich'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">Base Price per Night ($)</label>
                <input
                  type="number"
                  required
                  value={newHotelPrice}
                  onChange={(e) => setNewHotelPrice(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-medium focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-slate-400 block mb-1">Description</label>
                <textarea
                  required
                  rows={3}
                  value={newHotelDescription}
                  onChange={(e) => setNewHotelDescription(e.target.value)}
                  placeholder="Luxurious five-star sanctuary..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-medium focus:outline-none focus:border-indigo-500"
                />
              </div>
              <button
                disabled={addingHotel}
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition-transform active:scale-95"
              >
                {addingHotel && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Publish Property</span>
              </button>
            </form>
          </div>

          {/* Hotels List */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-xl font-bold flex items-center space-x-2">
              <Building className="w-5 h-5 text-indigo-400" />
              <span>Managed Properties ({hotels.length})</span>
            </h3>
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              {hotels.map((hotel) => (
                <div key={hotel.id} className="bg-slate-800/60 border border-slate-700 rounded-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {hotel.images && hotel.images[0] && (
                      <img src={hotel.images[0]} alt={hotel.name} className="w-16 h-16 rounded-xl object-cover" />
                    )}
                    <div>
                      <h4 className="font-bold text-white">{hotel.name}</h4>
                      <p className="text-xs text-slate-400">{hotel.city} • Rating: {hotel.base_rating}★</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Bookings List */
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-xl font-bold flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-indigo-400" />
            <span>All System Bookings ({bookings.length})</span>
          </h3>
          <div className="space-y-3">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-slate-800/60 border border-slate-700 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                      {booking.status}
                    </span>
                    <span className="text-xs text-slate-400">Booking #{booking.id}</span>
                  </div>
                  <h4 className="font-bold text-lg">{booking.hotel_name}</h4>
                  <p className="text-xs text-slate-300">Room: {booking.room_type} • User: {booking.user_id}</p>
                  <p className="text-xs text-indigo-400 font-medium">{booking.check_in} to {booking.check_out}</p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-indigo-400">${booking.total_price}</div>
                  <div className="text-xs text-slate-500">Stripe ID: {booking.stripe_payment_id || 'N/A'}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
