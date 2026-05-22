import React from 'react';
import { motion } from 'motion/react';
import { Star, Instagram, Send, MessageCircle, ExternalLink } from 'lucide-react';

const PREMIUM_SALONS = [
  {
    name: 'Askar Auto',
    info: 'Эксклюзив из Кореи',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c340?q=80&w=200',
    tg: 'https://t.me/alltapkg',
    inst: 'https://instagram.com/alltapkg'
  },
  {
    name: 'Baha777',
    info: 'Срочный выкуп 24/7',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=200',
    tg: 'https://t.me/alltapkg',
    inst: 'https://instagram.com/alltapkg'
  }
];

export default function PremiumSalons() {
  return (
    <div className="glass-xl rounded-2xl p-5 border-white/10 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 blur-2xl rounded-full -z-10"></div>
      
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-white font-black text-xs uppercase tracking-widest flex items-center gap-2">
            <Star size={14} className="text-yellow-500 fill-yellow-500" />
            Партнеры недели
          </h3>
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Премиум автосалоны</p>
        </div>
      </div>

      <div className="space-y-4">
        {PREMIUM_SALONS.map((salon, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -2 }}
            className="glass p-3 rounded-xl border-white/5 hover:border-yellow-500/30 transition-all cursor-pointer group/salon"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-lg overflow-hidden glass border-white/10 flex-shrink-0">
                <img 
                  src={salon.image} 
                  alt={salon.name} 
                  className="w-full h-full object-cover grayscale group-hover/salon:grayscale-0 transition-all"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="text-xs font-black text-white uppercase tracking-tight group-hover/salon:text-yellow-500 transition-colors">
                  {salon.name}
                </h4>
                <p className="text-[9px] text-yellow-500 font-bold uppercase tracking-widest">
                  {salon.info}
                </p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <a 
                href={salon.tg} target="_blank" rel="noreferrer"
                className="flex-1 bg-sky-500/10 hover:bg-sky-500 text-sky-500 hover:text-white py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all border border-sky-500/20 flex items-center justify-center gap-1.5"
              >
                <Send size={10} /> TG
              </a>
              <a 
                href={salon.inst} target="_blank" rel="noreferrer"
                className="flex-1 bg-pink-500/10 hover:bg-pink-500 text-pink-500 hover:text-white py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all border border-pink-500/20 flex items-center justify-center gap-1.5"
              >
                <Instagram size={10} /> INST
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <button className="w-full mt-5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-[8px] font-black uppercase tracking-widest transition-all border border-white/5">
        Стать партнером
      </button>
    </div>
  );
}
