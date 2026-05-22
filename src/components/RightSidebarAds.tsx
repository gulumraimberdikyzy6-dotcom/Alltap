import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Megaphone, Instagram, Send } from 'lucide-react';

const sidebarAds = [
  {
    name: 'Askar Auto',
    info: 'Авто из Кореи',
    location: 'Бишкек, Л. Толстого',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c340?q=80&w=100',
    color: 'border-red-500/50'
  },
  {
    name: 'Baha777',
    info: 'Срочный выкуп',
    location: 'Бишкек, Аламедин-1',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=100',
    color: 'border-blue-500/50'
  },
  {
    name: 'Osh Motors',
    info: 'Южный регион',
    location: 'Ош, К. Датка',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=100',
    color: 'border-green-500/50'
  },
  {
    name: 'Talant Auto',
    info: 'Авторынок РИО',
    location: 'Бишкек, Объездная',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=100',
    color: 'border-yellow-500/50'
  }
];

export default function RightSidebarAds() {
  const [isVisible, setIsVisible] = React.useState(true);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed right-4 top-24 z-40 hidden xl:flex flex-col gap-4 w-44"
        >
          <div className="flex items-center justify-between mb-1 px-1">
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-1">
              <Megaphone size={10} />
              Реклама
            </span>
            <button 
              onClick={() => setIsVisible(false)}
              className="text-slate-600 hover:text-white transition-colors"
            >
              <X size={12} />
            </button>
          </div>

          {sidebarAds.map((ad, idx) => (
            <motion.div
              key={idx}
              whileHover={{ x: -10 }}
              className={`glass p-3 rounded-xl border-l-2 ${ad.color} group cursor-pointer relative overflow-hidden`}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden glass border-white/10 flex-shrink-0">
                    <img 
                      src={ad.image} 
                      alt={ad.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-[10px] font-black text-white uppercase tracking-tighter truncate">
                      {ad.name}
                    </h5>
                    <p className="text-[8px] text-red-500 font-bold uppercase tracking-widest truncate">
                      {ad.info}
                    </p>
                  </div>
                </div>
                <div className="pt-2 border-t border-white/5">
                  <p className="text-[8px] text-slate-500 font-medium truncate italic">
                    {ad.location}
                  </p>
                </div>
                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink size={10} className="text-white" />
                </div>
              </div>
            </motion.div>
          ))}
          
          <button className="glass p-2 rounded-lg text-[9px] font-black text-slate-400 hover:text-white uppercase tracking-widest transition-all">
            Разместить
          </button>

          <div className="mt-4 flex flex-col gap-2">
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Соцсети</span>
            <div className="flex gap-2">
              <a href="#" className="glass flex-1 aspect-square flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:border-red-500/30 transition-all">
                <Instagram size={16} />
              </a>
              <a href="#" className="glass flex-1 aspect-square flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:border-red-500/30 transition-all">
                <Send size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
