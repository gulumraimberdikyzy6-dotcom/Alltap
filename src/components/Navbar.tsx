import React from 'react';
import { Search, Plus, User, Menu, Heart, Instagram, Send, Car, Truck } from 'lucide-react';

export default function Navbar() {
  const [lang, setLang] = React.useState('RU');

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-14 items-center">
          <div className="flex items-center gap-8">
            <div className="flex-shrink-0 cursor-pointer flex items-center gap-3 group">
              <div className="flex -space-x-2.5">
                <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center p-2 backdrop-blur-md group-hover:border-red-500/30 transition-all group-hover:-translate-x-1">
                  <Car size={18} className="text-red-500" />
                </div>
                <div className="w-9 h-9 bg-red-600 rounded-xl flex items-center justify-center p-2 shadow-xl shadow-red-900/40 border border-red-400/30 group-hover:scale-110 transition-all z-10">
                  <Truck size={18} className="text-white" />
                </div>
              </div>
              <div className="flex flex-col ml-1">
                <div className="flex items-baseline">
                  <span className="text-white text-2xl font-black leading-none tracking-tighter uppercase italic">ALL</span>
                  <span className="text-red-500 text-2xl font-black leading-none tracking-tighter uppercase italic">TAP</span>
                </div>
                <span className="text-[7px] font-black text-slate-500 uppercase tracking-[0.3em] mt-0.5">Кыргызстан • Авторынок</span>
              </div>
            </div>
            
            <div className="hidden xl:flex items-center gap-1 bg-white/5 p-0.5 rounded-lg border border-white/10 group cursor-pointer transition-all">
              {['RU', 'KG', 'EN'].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2 py-1 text-[9px] font-black uppercase tracking-widest rounded transition-all ${
                    lang === l 
                      ? 'bg-red-600 text-white shadow-lg shadow-red-900/20' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-4 bg-black/20 px-3 py-1.5 rounded-xl border border-white/5 mx-4">
              <a href="https://joldo.kg" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-red-600/20 px-2 py-1 rounded-lg border border-red-500/30 hover:bg-red-600/40 transition-all">
                <span className="text-[10px] font-black text-red-500 italic uppercase">JOLDO</span>
                <span className="text-[10px] font-black text-white uppercase italic">.KG</span>
              </a>
              <div className="w-[1px] h-4 bg-white/10 mx-1"></div>
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-black text-white uppercase tracking-tighter">$ 89.50</span>
                <span className="text-[7px] text-slate-500 font-black uppercase tracking-widest">USD</span>
              </div>
              <div className="w-[1px] h-4 bg-white/10"></div>
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-black text-white uppercase tracking-tighter">€ 96.20</span>
                <span className="text-[7px] text-slate-500 font-black uppercase tracking-widest">EUR</span>
              </div>
              <div className="w-[1px] h-4 bg-white/10"></div>
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-black text-white uppercase tracking-tighter">₽ 0.98</span>
                <span className="text-[7px] text-slate-500 font-black uppercase tracking-widest">RUB</span>
              </div>
              <div className="w-[1px] h-4 bg-white/10"></div>
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-black text-white uppercase tracking-tighter">₸ 0.20</span>
                <span className="text-[7px] text-slate-500 font-black uppercase tracking-widest">KZT</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="hidden lg:flex items-center gap-3 pr-4 border-r border-white/10">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Send size={18} /></a>
            </div>
            <button className="p-1.5 text-slate-300 hover:text-white hidden sm:flex items-center gap-1 transition-colors">
              <Heart size={18} />
              <span className="text-xs font-black uppercase tracking-widest">8</span>
            </button>
            <button className="flex items-center space-x-1 text-slate-300 hover:text-white px-2 py-1.5 md:px-3 md:py-2 rounded-lg font-black text-[10px] md:text-xs transition-colors bg-white/5 hover:bg-white/10 uppercase tracking-widest border border-white/5">
              <User size={16} />
              <span className="hidden sm:inline">Войти</span>
            </button>
            <button className="bg-red-600 text-white px-3 py-1.5 md:px-4 md:py-2 rounded-lg font-black text-[10px] md:text-sm flex items-center gap-1 md:gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-900/20 uppercase tracking-widest active:scale-95">
              <Plus size={16} />
              <span>Подать</span>
            </button>
            <button className="md:hidden p-1.5 text-slate-300">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
