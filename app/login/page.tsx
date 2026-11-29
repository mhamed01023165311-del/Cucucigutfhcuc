'client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '../../src/lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { KeyRound, User, Sparkles, Globe, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<'guest' | 'hotel'>('guest');
  const [lang, setLang] = useState<'en' | 'ar'>('en');

  // Guest Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Hotel Portal Form State
  const [hotelIdCode, setHotelIdCode] = useState('');
  const [managerPin, setManagerPin] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGuestLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      document.cookie = `stayluxe_token=guest_token; path=/`;
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Firebase authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleHotelLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/manager/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ managerCode: managerPin }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Invalid credentials');

      document.cookie = `stayluxe_token=${data.token}; path=/`;
      router.push('/manager/dashboard');
    } catch (err: any) {
      setError(err.message || 'Hotel manager authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const isRtl = lang === 'ar';

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Language switcher */}
      <div className="absolute top-6 right-6">
        <button
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold flex items-center space-x-2 text-amber-400 hover:bg-slate-800 transition-colors"
        >
          <Globe className="w-4 h-4" />
          <span>{lang === 'en' ? 'العربية (AR)' : 'English (EN)'}</span>
        </button>
      </div>

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6 relative z-10">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center mx-auto shadow-lg shadow-amber-500/20">
            <Sparkles className="w-7 h-7 text-slate-950" />
          </div>
          <h1 className="text-2xl font-black">StayLuxe Portal</h1>
          <p className="text-slate-400 text-sm">Choose your login method to continue.</p>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => { setTab('guest'); setError(null); }}
            className={`py-2.5 rounded-xl text-sm font-bold flex items-center justify-center space-x-2 transition-all ${
              tab === 'guest' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" />
            <span>{isRtl ? 'تسجيل الضيف' : 'Guest Login'}</span>
          </button>
          <button
            onClick={() => { setTab('hotel'); setError(null); }}
            className={`py-2.5 rounded-xl text-sm font-bold flex items-center justify-center space-x-2 transition-all ${
              tab === 'hotel' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>{isRtl ? 'بوابة الفندق' : 'Hotel Portal'}</span>
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        {tab === 'guest' ? (
          <form onSubmit={handleGuestLogin} className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider font-bold text-amber-400 block mb-1">
                {isRtl ? 'البريد الإلكتروني' : 'Email Address'}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="guest@stayluxe.com"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white font-medium focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider font-bold text-amber-400 block mb-1">
                {isRtl ? 'كلمة المرور' : 'Password'}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white font-medium focus:outline-none focus:border-amber-500"
              />
            </div>
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:brightness-110 text-slate-950 font-black py-3.5 rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition-transform active:scale-95 disabled:opacity-50"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              <span>{isRtl ? 'تسجيل الدخول' : 'Sign In as Guest'}</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleHotelLogin} className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider font-bold text-amber-400 block mb-1">
                {isRtl ? 'رمز معرف الفندق' : 'Hotel ID Code'}
              </label>
              <input
                type="text"
                required
                value={hotelIdCode}
                onChange={(e) => setHotelIdCode(e.target.value)}
                placeholder="e.g. HOTEL_01"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white font-medium focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider font-bold text-amber-400 block mb-1">
                {isRtl ? 'رمز المدير (PIN)' : 'Manager PIN'}
              </label>
              <input
                type="password"
                required
                value={managerPin}
                onChange={(e) => setManagerPin(e.target.value)}
                placeholder="LUXE2026 or PIN1001"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white font-medium focus:outline-none focus:border-amber-500 tracking-widest"
              />
            </div>
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:brightness-110 text-slate-950 font-black py-3.5 rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition-transform active:scale-95 disabled:opacity-50"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              <span>{isRtl ? 'دخول بوابة الفندق' : 'Access Hotel Portal'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
