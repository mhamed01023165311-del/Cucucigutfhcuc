import React, { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';

export const LanguageToggle: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'ar'>('en');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <button
      onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
      className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-bold flex items-center space-x-1.5 shadow-md transition-colors"
    >
      <Globe className="w-3.5 h-3.5 text-amber-400" />
      <span>{lang === 'en' ? 'العربية (AR)' : 'English (EN)'}</span>
    </button>
  );
};
