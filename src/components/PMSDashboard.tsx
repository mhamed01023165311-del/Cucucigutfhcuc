import React, { useEffect, useState, useCallback } from 'react';
import { useStore } from '../store/useStore';
import { ShieldCheck, RefreshCw, CheckCircle, AlertCircle, Clock, User, Phone, Calendar, Building2 } from 'lucide-react';

interface RoomStatus {
  id: number;
  room_number: string;
  room_type: string;
  price_per_night: number;
  max_occupancy: number;
  status: 'VACANT' | 'OCCUPIED' | 'CHECKING_OUT';
  guestName?: string;
  guestPhone?: string;
  checkOutDate?: string;
}

export const PMSDashboard: React.FC<{ hotelId: number }> = ({ hotelId }) => {
  const [rooms, setRooms] = useState<RoomStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const fetchRoomsStatus = useCallback(async () => {
    try {
      const token = localStorage.getItem('stayluxe_manager_token') || 'manager_token_1';
      const res = await fetch(`/api/manager/hotels/${hotelId}/rooms/status`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setRooms(data.rooms || []);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [hotelId]);

  useEffect(() => {
    fetchRoomsStatus();

    // Real-time Event Source (SSE)
    const eventSource = new EventSource('/api/events');
    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'NEW_BOOKING' && Number(data.hotelId) === Number(hotelId)) {
          fetchRoomsStatus();
        }
      } catch (err) {
        console.error(err);
      }
    };

    return () => {
      eventSource.close();
    };
  }, [hotelId, fetchRoomsStatus]);

  const vacantCount = rooms.filter(r => r.status === 'VACANT').length;
  const occupiedCount = rooms.filter(r => r.status === 'OCCUPIED').length;
  const checkingOutCount = rooms.filter(r => r.status === 'CHECKING_OUT').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Dashboard Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 dark:bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-500">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">PMS Property Dashboard</h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Live Sync</span>
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Real-time room inventory and front-desk guest management system.</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-right hidden sm:block">
            <div className="text-xs text-slate-400">Last Synced</div>
            <div className="text-sm font-bold text-slate-700 dark:text-slate-300">{lastUpdated || 'Just now'}</div>
          </div>
          <button
            onClick={fetchRoomsStatus}
            className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center space-x-2 font-bold text-sm shadow-md"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-emerald-500/30 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Vacant Rooms</div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">{vacantCount}</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-rose-500/30 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">Occupied Rooms</div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">{occupiedCount}</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-600 dark:text-rose-400">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Checking-Out Today</div>
            <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">{checkingOutCount}</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Live Room Grid */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Live Room Status Grid</h3>
          <div className="flex items-center space-x-4 text-xs font-bold">
            <span className="flex items-center space-x-1.5 text-emerald-600 dark:text-emerald-400">
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span>Vacant</span>
            </span>
            <span className="flex items-center space-x-1.5 text-rose-600 dark:text-rose-400">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span>Occupied</span>
            </span>
            <span className="flex items-center space-x-1.5 text-amber-600 dark:text-amber-400">
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span>Checking Out</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => {
            const isVacant = room.status === 'VACANT';
            const isCheckingOut = room.status === 'CHECKING_OUT';

            const cardBg = isVacant
              ? 'bg-emerald-500/5 dark:bg-emerald-950/20 border-emerald-500/30'
              : isCheckingOut
              ? 'bg-amber-500/5 dark:bg-amber-950/20 border-amber-500/30'
              : 'bg-rose-500/5 dark:bg-rose-950/20 border-rose-500/30';

            const badgeBg = isVacant
              ? 'bg-emerald-500 text-slate-950 font-black'
              : isCheckingOut
              ? 'bg-amber-500 text-slate-950 font-black'
              : 'bg-rose-500 text-white font-black';

            return (
              <div key={room.id} className={`border rounded-2xl p-5 shadow-md transition-all flex flex-col justify-between space-y-4 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Room #{room.room_number}</div>
                    <h4 className="text-xl font-black text-slate-900 dark:text-white">{room.room_type}</h4>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs uppercase tracking-wider ${badgeBg}`}>
                    {room.status.replace('_', ' ')}
                  </span>
                </div>

                {!isVacant ? (
                  <div className="space-y-2 bg-white/80 dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm">
                    <div className="flex items-center space-x-2 text-slate-800 dark:text-slate-200">
                      <User className="w-4 h-4 text-amber-500" />
                      <span className="font-bold">{room.guestName || 'Verified Guest'}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 text-xs">
                      <Phone className="w-3.5 h-3.5 text-amber-500" />
                      <span>{room.guestPhone || '+1 (555) 019-2834'}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 text-xs">
                      <Calendar className="w-3.5 h-3.5 text-amber-500" />
                      <span>Check-out: {room.checkOutDate}</span>
                    </div>
                  </div>
                ) : (
                  <div className="py-4 text-center text-slate-400 dark:text-slate-500 text-sm font-medium">
                    Ready for check-in
                  </div>
                )}

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span>Max Occupancy: {room.max_occupancy} Guests</span>
                  <span className="text-amber-600 dark:text-amber-400">${room.price_per_night} / night</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
