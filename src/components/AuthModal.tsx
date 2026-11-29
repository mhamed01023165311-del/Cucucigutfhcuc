import React from 'react';
import { useStore } from '../store/useStore';
import { X, User, Shield, Sparkles } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { authModalOpen, setAuthModalOpen, setUser } = useStore();

  if (!authModalOpen) return null;

  const handleGuestLogin = () => {
    setUser({
      uid: 'guest_user_' + Math.floor(Math.random() * 1000),
      email: 'traveler@stayluxe.com',
      name: 'Alex Morgan',
      role: 'GUEST',
    });
    setAuthModalOpen(false);
  };

  const handleAdminLogin = () => {
    setUser({
      uid: 'admin_uid_123',
      email: 'admin@stayluxe.com',
      name: 'System Administrator',
      role: 'ADMIN',
    });
    setAuthModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-8 text-white shadow-2xl relative animate-in fade-in zoom-in-95 duration-200 space-y-6">
        <button
          onClick={() => setAuthModalOpen(false)}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-950 text-white flex items-center justify-center hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center mx-auto shadow-lg shadow-amber-500/20">
            <Sparkles className="w-6 h-6 text-slate-950" />
          </div>
          <h2 className="text-2xl font-black">Welcome to StayLuxe</h2>
          <p className="text-slate-400 text-sm">Select your authentication profile to continue.</p>
        </div>

        <div className="space-y-3 pt-2">
          <button
            onClick={handleGuestLogin}
            className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 p-4 rounded-2xl flex items-center space-x-4 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:scale-105 transition-transform">
              <User className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="font-bold text-white">Sign in as Traveler</div>
              <div className="text-xs text-slate-400">Book luxury stays and manage reservations</div>
            </div>
          </button>

          <button
            onClick={handleAdminLogin}
            className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 p-4 rounded-2xl flex items-center space-x-4 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="font-bold text-white">Sign in as Administrator</div>
              <div className="text-xs text-slate-400">Manage properties, pricing, and platform data</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
