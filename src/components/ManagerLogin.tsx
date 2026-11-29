import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { KeyRound, ShieldCheck, Loader2, Sparkles } from 'lucide-react';

export const ManagerLogin: React.FC<{ onSuccess: (hotelId: number) => void }> = ({ onSuccess }) => {
  const [managerCode, setManagerCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!managerCode) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/manager/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ managerCode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Invalid PIN code');

      localStorage.setItem('stayluxe_manager_token', data.token);
      localStorage.setItem('stayluxe_manager_hotel_id', data.hotelId.toString());
      onSuccess(data.hotelId);
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-16 px-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl text-white space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center mx-auto shadow-lg shadow-amber-500/20">
            <KeyRound className="w-7 h-7 text-slate-950" />
          </div>
          <h2 className="text-2xl font-black">Hotel Manager Portal</h2>
          <p className="text-slate-400 text-sm">Enter your property PIN code to access the Live PMS Room Grid.</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs uppercase tracking-wider font-bold text-amber-400 block mb-1">Manager PIN Code</label>
            <input
              type="password"
              required
              value={managerCode}
              onChange={(e) => setManagerCode(e.target.value)}
              placeholder="e.g. PIN1001 or LUXE2026"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white font-medium focus:outline-none focus:border-amber-500 text-center tracking-widest text-lg"
            />
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:brightness-110 text-slate-950 font-black py-3.5 rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition-transform active:scale-95 disabled:opacity-50"
          >
            {loading && <Loader2 className="w-5 h-5 animate-spin" />}
            <span>Access PMS Dashboard</span>
          </button>
        </form>

        <div className="text-center text-xs text-slate-500">
          Demo PIN: <span className="text-amber-400 font-bold">LUXE2026</span> or <span className="text-amber-400 font-bold">PIN1001</span>
        </div>
      </div>
    </div>
  );
};
