import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin } from 'lucide-react';

const sponsors = [
  {
    name: 'Askar auto.kg',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=100&auto=format&fit=crop',
    description: 'Авто из Кореи и Европы',
    city: 'Бишкек',
    address: 'ул. Льва Толстого, 1'
  },
  {
    name: 'baha777',
    logo: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=100&auto=format&fit=crop',
    description: 'Срочный выкуп и обмен',
    city: 'Бишкек',
    address: 'мкр. Аламедин-1'
  },
  {
    name: 'Auto Center Bishkek',
    logo: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=100&auto=format&fit=crop',
    description: 'Новые авто в наличии',
    city: 'Бишкек',
    address: 'ул. Ибраимова, 115'
  },
  {
    name: 'Osh Motors',
    logo: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=100&auto=format&fit=crop',
    description: 'Лучшие цены на юге',
    city: 'Ош',
    address: 'ул. Курманжан Датка'
  },
  {
    name: 'Nomad Customs',
    logo: 'https://images.unsplash.com/photo-1563906267088-b029e7101114?q=80&w=100&auto=format&fit=crop',
    description: 'Доставка и растаможка',
    city: 'Бишкек',
    address: 'ул. Бакаева, 132'
  },
  {
    name: 'Talant Auto',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=100&auto=format&fit=crop',
    description: 'Авторынок РИО',
    city: 'Бишкек',
    address: 'Объездная дорога'
  }
];

export default function SponsorAds() {
  // Duplicate for seamless loop
  const duplicatedSponsors = [...sponsors, ...sponsors, ...sponsors];

  return (
    <div className="mb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
          <Star size={12} className="text-red-500 fill-red-500" />
          Автосалоны Кыргызстана (Спонсоры)
        </h3>
      </div>
      
      <div className="relative flex">
        {/* Gradient Fades */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none"></div>

        <motion.div 
          className="flex gap-6 py-4 px-6"
          animate={{
            x: [0, -1600],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
        >
          {duplicatedSponsors.map((sponsor, idx) => (
            <div 
              key={idx}
              className="flex-shrink-0 w-72 glass p-4 rounded-xl border-white/5 hover:border-red-500/30 transition-all group flex items-center gap-4 cursor-pointer relative"
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden glass border-white/10 flex-shrink-0">
                <img 
                  src={sponsor.logo} 
                  alt={sponsor.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-black text-xs uppercase tracking-tight truncate group-hover:text-red-400 transition-colors">
                  {sponsor.name}
                </h4>
                <p className="text-[10px] text-slate-500 font-medium truncate mb-1">{sponsor.description}</p>
                <div className="flex items-center gap-1.5 text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-2">
                  <MapPin size={8} className="text-red-500" />
                  <span className="text-white opacity-80">{sponsor.city}</span>
                  <span className="text-slate-600">|</span>
                  <span className="truncate">{sponsor.address}</span>
                </div>
                <div className="flex gap-1.5">
                  <a 
                    href="https://t.me/alltapkg" target="_blank" rel="noreferrer"
                    className="p-1 px-2 bg-sky-500/10 hover:bg-sky-500 text-sky-500 hover:text-white rounded text-[8px] font-black uppercase tracking-widest transition-all border border-sky-500/20 flex-1 text-center"
                  >
                    TG
                  </a>
                  <a 
                    href="https://instagram.com/alltapkg" target="_blank" rel="noreferrer"
                    className="p-1 px-2 bg-pink-500/10 hover:bg-pink-500 text-pink-500 hover:text-white rounded text-[8px] font-black uppercase tracking-widest transition-all border border-pink-500/20 flex-1 text-center"
                  >
                    INST
                  </a>
                  <a 
                    href={`https://wa.me/996555123456?text=Здравствуйте, ${sponsor.name}! Видел вашу рекламу на AllTap.kg`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1 px-2 bg-green-600/10 hover:bg-green-600 text-green-500 hover:text-white rounded text-[8px] font-black uppercase tracking-widest transition-all border border-green-500/20 flex-1 text-center"
                  >
                    WA
                  </a>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
