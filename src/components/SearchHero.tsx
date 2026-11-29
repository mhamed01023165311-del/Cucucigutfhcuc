import React from 'react';
import { useStore } from '../store/useStore';
import { Search, Calendar, Users, MapPin } from 'lucide-react';

const CITIES = ['All', 'Paris', 'Tokyo', 'New York', 'Santorini', 'Maldives', 'London', 'Rome', 'Dubai', 'Sydney', 'Zurich'];

export const SearchHero: React.FC<{ onSearch: () => void }> = ({ onSearch }) => {
  const { searchParams, setSearchParams } = useStore();

  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-slate-800">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="max-w-5xl mx-auto text-center relative z-10 mb-10">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-4">
          Unrivaled Luxury, <span className="bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">Curated For You</span>
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          Explore world-class five-star resorts and boutique sanctuaries with instant guaranteed reservations.
        </p>
      </div>

      {/* Search Bar Widget */}
      <div className="max-w-4xl mx-auto bg-slate-900/90 backdrop-blur-xl border border-slate-700 rounded-2xl p-4 sm:p-6 shadow-2xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          {/* Destination */}
          <div className="space-y-1 text-left">
            <label className="text-xs uppercase tracking-wider font-bold text-amber-400 flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>Destination</span>
            </label>
            <select
              value={searchParams.city}
              onChange={(e) => setSearchParams({ city: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white font-medium focus:outline-none focus:border-amber-500"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Destinations' : c}
                </option>
              ))}
            </select>
          </div>

          {/* Check-In Date */}
          <div className="space-y-1 text-left">
            <label className="text-xs uppercase tracking-wider font-bold text-amber-400 flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Check-In</span>
            </label>
            <input
              type="date"
              value={searchParams.startDate}
              onChange={(e) => setSearchParams({ startDate: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white font-medium focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Check-Out Date */}
          <div className="space-y-1 text-left">
            <label className="text-xs uppercase tracking-wider font-bold text-amber-400 flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Check-Out</span>
            </label>
            <input
              type="date"
              value={searchParams.endDate}
              onChange={(e) => setSearchParams({ endDate: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white font-medium focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Guests & Search Button */}
          <div className="space-y-1 text-left flex flex-col justify-end">
            <label className="text-xs uppercase tracking-wider font-bold text-amber-400 flex items-center space-x-1">
              <Users className="w-3.5 h-3.5" />
              <span>Guests</span>
            </label>
            <div className="flex space-x-2">
              <input
                type="number"
                min={1}
                max={10}
                value={searchParams.guests}
                onChange={(e) => setSearchParams({ guests: Math.max(1, Number(e.target.value)) })}
                className="w-20 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-white font-medium focus:outline-none focus:border-amber-500 text-center"
              />
              <button
                onClick={onSearch}
                className="flex-1 bg-gradient-to-r from-amber-500 to-amber-400 hover:brightness-110 text-slate-950 font-black px-4 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition-transform active:scale-95"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
