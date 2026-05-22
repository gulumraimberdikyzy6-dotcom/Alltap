import React from 'react';
import { Home, Search, PlusCircle, Heart, User } from 'lucide-react';

export default function MobileNav() {
  return (
    <div className="md:hidden fixed bottom-6 left-4 right-4 z-50">
      <div className="glass-xl rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl shadow-2xl p-2 px-4 flex items-center justify-between">
        <button className="flex flex-col items-center gap-1 p-2 text-red-500">
          <Home size={20} />
          <span className="text-[8px] font-black uppercase tracking-widest">Главная</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 text-slate-400">
          <Search size={20} />
          <span className="text-[8px] font-black uppercase tracking-widest">Поиск</span>
        </button>
        <div className="relative -mt-10">
          <button className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center shadow-lg shadow-red-900/40 border-4 border-[#0a0a0b] active:scale-90 transition-transform">
            <PlusCircle size={28} className="text-white" />
          </button>
        </div>
        <button className="flex flex-col items-center gap-1 p-2 text-slate-400 font-black">
          <Heart size={20} />
          <span className="text-[8px] font-black uppercase tracking-widest">Избр.</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 text-slate-400 font-black">
          <User size={20} />
          <span className="text-[8px] font-black uppercase tracking-widest">Профиль</span>
        </button>
      </div>
    </div>
  );
}
