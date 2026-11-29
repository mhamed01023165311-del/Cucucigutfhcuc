import React from 'react';
import { useStore } from '../store/useStore';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';
import { Compass, Calendar, ShieldCheck, User, LogOut, Sparkles, KeyRound } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    user,
    setUser,
    activeTab,
    setActiveTab,
    setBookingsModalOpen,
    setAuthModalOpen,
  } = useStore();

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 dark:bg-slate-900/95 bg-white/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab('search')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <span className="text-2xl font-black tracking-wider bg-gradient-to-r from-slate-900 via-slate-800 to-amber-600 dark:from-white dark:via-slate-100 dark:to-amber-200 bg-clip-text text-transparent">
              STAYLUXE
            </span>
            <span className="block text-[10px] tracking-widest text-amber-600 dark:text-amber-400 font-semibold uppercase">
              Luxury Hotels & Resorts
            </span>
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          <button
            onClick={() => setActiveTab('search')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'search'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span className="hidden sm:inline">Explore</span>
          </button>

          <button
            onClick={() => {
              if (!user) {
                setAuthModalOpen(true);
              } else {
                setBookingsModalOpen(true);
              }
            }}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all"
          >
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">My Bookings</span>
          </button>

          <button
            onClick={() => setActiveTab('manager')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'manager'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-amber-600 dark:text-amber-400 hover:bg-amber-500/10'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span className="hidden sm:inline">Hotel PMS</span>
          </button>

          {user?.role === 'ADMIN' && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'admin'
                  ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-500/30'
                  : 'text-indigo-600 dark:text-indigo-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          )}

          <div className="flex items-center space-x-2 pl-2 border-l border-slate-200 dark:border-slate-700">
            <ThemeToggle />
            <LanguageToggle />
          </div>

          {/* User Profile / Auth */}
          {user ? (
            <div className="flex items-center space-x-3 pl-2 border-l border-slate-200 dark:border-slate-700">
              <div className="hidden md:block text-right">
                <div className="text-sm font-bold text-slate-900 dark:text-white">{user.name}</div>
                <div className="text-xs text-amber-600 dark:text-amber-400 uppercase font-semibold">{user.role}</div>
              </div>
              <button
                onClick={() => setUser(null)}
                title="Sign Out"
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-red-500 hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 hover:brightness-115 transition-all text-sm"
            >
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
