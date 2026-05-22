import React from 'react';
import { motion } from 'motion/react';
import { Shield, MapPin, Phone, Clock, Navigation } from 'lucide-react';

export default function NotaryFinder({ compact = false }: { compact?: boolean }) {
  const [isLocating, setIsLocating] = React.useState(false);
  const [nearbyNotaries, setNearbyNotaries] = React.useState<any[]>([]);

  const sampleNotaries = [
    { name: 'Турдукулов А.М.', address: 'пр. Чуй, 114', distance: '0.4 км', phone: '0555 12 34 56', open: true },
    { name: 'Касымова Г.С.', address: 'ул. Абдрахманова, 170', distance: '0.9 км', phone: '0700 88 99 00', open: true },
    { name: 'Мамбетов Т.Б.', address: 'ул. Киевская, 77', distance: '1.2 км', phone: '0772 11 22 33', open: false }
  ];

  const handleLocate = () => {
    setIsLocating(true);
    setTimeout(() => {
      setIsLocating(false);
      setNearbyNotaries(sampleNotaries);
    }, 1500);
  };

  if (compact) {
    return (
      <div className="glass-xl p-3 rounded-xl border-blue-500/10 bg-gradient-to-r from-blue-600/10 to-transparent flex items-center justify-between gap-3 border shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-blue-900/40">
            <Shield size={16} className="text-white" />
          </div>
          <div>
            <h4 className="text-white font-black text-[10px] uppercase tracking-widest leading-none mb-1">Нотариус</h4>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight leading-none">Безопасная сделка.</p>
          </div>
        </div>
        <button 
          onClick={handleLocate}
          className="bg-white text-black text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md hover:bg-blue-600 hover:text-white transition-all active:scale-95 whitespace-nowrap"
        >
          {isLocating ? 'Поиск...' : 'Найти'}
        </button>
      </div>
    );
  }

  return (
    <div className="glass-xl rounded-2xl p-6 border-white/10 shadow-2xl overflow-hidden relative group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-3xl rounded-full -z-10 animate-pulse"></div>
      
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-white font-black text-sm uppercase tracking-widest flex items-center gap-2">
            <Shield size={16} className="text-red-500" />
            Безопасная сделка
          </h3>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Оформить договор купли-продажи</p>
        </div>
        <button 
          onClick={handleLocate}
          disabled={isLocating}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-red-900/20"
        >
          <Navigation size={12} className={isLocating ? 'animate-spin' : ''} />
          {isLocating ? 'Поиск...' : 'Найти нотариуса'}
        </button>
      </div>

      <div className="space-y-3">
        {nearbyNotaries.length > 0 ? (
          nearbyNotaries.map((notary, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-3 rounded-xl border-white/5 hover:border-red-500/20 transition-all cursor-pointer group/item"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="text-xs font-black text-white uppercase tracking-tight group-hover/item:text-red-400 transition-colors">{notary.name}</div>
                  <div className="text-[9px] text-slate-500 font-bold flex items-center gap-1 mt-0.5">
                    <MapPin size={10} className="text-red-500" />
                    {notary.address} · <span className="text-white opacity-60">{notary.distance}</span>
                  </div>
                </div>
                <div className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest ${notary.open ? 'bg-green-500/20 text-green-500' : 'bg-white/10 text-slate-500'}`}>
                  {notary.open ? 'Открыто' : 'Закрыто'}
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <a href={`tel:${notary.phone.replace(/\s/g, '')}`} className="flex-1 bg-white/5 hover:bg-white/10 text-[9px] font-black py-1.5 rounded-lg text-center transition-all border border-white/5 flex items-center justify-center gap-2">
                  <Phone size={10} /> {notary.phone}
                </a>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="py-8 text-center bg-white/5 rounded-2xl border border-dashed border-white/10">
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest leading-relaxed">
              Найдем ближайших нотариусов<br/>для переоформления техпаспорта
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-white/5">
        <div className="flex items-center gap-3 text-[9px] text-slate-500 font-bold uppercase tracking-widest">
          <Shield size={12} className="text-red-500" />
          <span>Все нотариусы лицензированы МЮ КР</span>
        </div>
      </div>
    </div>
  );
}
