import React from 'react';
import { motion } from 'motion/react';
import { Store, Globe, Instagram, MessageCircle } from 'lucide-react';

const OFFICIAL_SALONS = [
  { 
    id: 1, 
    name: 'A-Plus', 
    location: 'Бишкек, КР', 
    color: 'text-red-500',
    instagram: 'https://instagram.com/aplus_kg',
    whatsapp: 'https://wa.me/996555123456'
  },
  { 
    id: 2, 
    name: 'Toyota Center', 
    location: 'Бишкек, КР', 
    color: 'text-blue-500',
    instagram: 'https://instagram.com/toyotabishkek',
    whatsapp: 'https://wa.me/996312123456'
  },
  { 
    id: 3, 
    name: 'Hyundai Center', 
    location: 'Бишкек, КР', 
    color: 'text-indigo-500',
    instagram: 'https://instagram.com/hyundai_kg',
    whatsapp: 'https://wa.me/996312654321'
  },
  { 
    id: 5, 
    name: 'Bavaria Motors', 
    location: 'Бишкек, КР', 
    color: 'text-blue-400',
    instagram: 'https://instagram.com/bavaria_motors_kg',
    whatsapp: 'https://wa.me/996312555555'
  },
  { 
    id: 6, 
    name: 'Elite Avto', 
    location: 'Бишкек, КР', 
    color: 'text-emerald-500',
    instagram: 'https://instagram.com/elite_avto_kg',
    whatsapp: 'https://wa.me/996777111222'
  },
  { 
    id: 8, 
    name: 'Kia Kyrgyzstan', 
    location: 'Бишкек, КР', 
    color: 'text-red-700',
    instagram: 'https://instagram.com/kia_kyrgyzstan',
    whatsapp: 'https://wa.me/996312900900'
  },
  { 
    id: 9, 
    name: 'Mitsubishi Center', 
    location: 'Бишкек, КР', 
    color: 'text-red-600',
    instagram: 'https://instagram.com/mitsubishicenter_kg',
    whatsapp: 'https://wa.me/996312112233'
  },
  { 
    id: 10, 
    name: 'Subaru КР', 
    location: 'Бишкек, КР', 
    color: 'text-blue-800',
    instagram: 'https://instagram.com/subaru_kyrgyzstan',
    whatsapp: 'https://wa.me/996312445566'
  },
  { 
    id: 11, 
    name: 'Jetour КР', 
    location: 'Бишкек, КР', 
    color: 'text-sky-500',
    instagram: 'https://instagram.com/jetour_kyrgyzstan',
    whatsapp: 'https://wa.me/996312778899'
  },
  { 
    id: 12, 
    name: 'Geely Center', 
    location: 'Бишкек, КР', 
    color: 'text-gray-400',
    instagram: 'https://instagram.com/geely_kyrgyzstan',
    whatsapp: 'https://wa.me/996312001122'
  }
];

const PRIVATE_SALONS = [
  { 
    id: 101, 
    name: 'askar.avto', 
    location: 'Кыргызстан', 
    color: 'text-red-500',
    instagram: 'https://instagram.com/askar.avto',
    whatsapp: 'https://wa.me/996700000000'
  },
  { 
    id: 102, 
    name: 'baha77', 
    location: 'Кыргызстан', 
    color: 'text-blue-500',
    instagram: 'https://instagram.com/baha77',
    whatsapp: 'https://wa.me/996777000000'
  },
  { 
    id: 103, 
    name: 'Nomad Auto', 
    location: 'Казахстан', 
    color: 'text-yellow-500',
    instagram: 'https://instagram.com/nomadauto',
    whatsapp: 'https://wa.me/77070000000'
  },
  { 
    id: 104, 
    name: 'Caspian Motors', 
    location: 'Грузия', 
    color: 'text-emerald-500',
    instagram: 'https://instagram.com/caspian_ge',
    whatsapp: 'https://wa.me/995555000000'
  },
  { 
    id: 105, 
    name: 'AutoDOM', 
    location: 'Бишкек, КР', 
    color: 'text-rose-500',
    instagram: 'https://instagram.com/autodom_kg',
    whatsapp: 'https://wa.me/996550998877'
  }
];

interface Salon {
  id: number;
  name: string;
  location: string;
  color: string;
  instagram: string;
  whatsapp: string;
}

const SalonItem = ({ salon, idx }: { salon: Salon; idx: number; key?: string }) => (
  <div className="flex items-center gap-4 group">
    <div className="flex flex-col">
      <div className="flex items-center gap-2">
        <Store size={12} className={salon.color} />
        <span className="text-[11px] font-black text-white uppercase tracking-widest">
          {salon.name}
        </span>
      </div>
      <div className="flex items-center gap-1 opacity-50">
        <Globe size={9} className="text-slate-400" />
        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{salon.location}</span>
      </div>
    </div>

    <div className="flex items-center gap-2">
      <a 
        href={salon.instagram} 
        target="_blank" 
        rel="noreferrer"
        className="w-7 h-7 bg-white/5 hover:bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-90"
      >
        <Instagram size={12} className="text-white" />
      </a>
      <a 
        href={salon.whatsapp} 
        target="_blank" 
        rel="noreferrer"
        className="w-7 h-7 bg-white/5 hover:bg-emerald-600 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-90"
      >
        <MessageCircle size={12} className="text-white" />
      </a>
    </div>

    <div className="h-6 w-[1px] bg-white/10 ml-6"></div>
  </div>
);

export default function SalonMarquee() {
  const doubleOfficial = [...OFFICIAL_SALONS, ...OFFICIAL_SALONS, ...OFFICIAL_SALONS];
  const doublePrivate = [...PRIVATE_SALONS, ...PRIVATE_SALONS, ...PRIVATE_SALONS];

  return (
    <div className="w-full flex flex-col gap-1 mb-2">
      {/* Official Dealers Marquee */}
      <div className="w-full overflow-hidden bg-black/60 backdrop-blur-md border-b border-white/5 py-1.5">
        <div className="flex whitespace-nowrap overflow-hidden">
          <motion.div
            animate={{ x: [0, -2000] }}
            transition={{
              duration: 120,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex items-center gap-12 pr-12"
          >
            {doubleOfficial.map((salon, idx) => (
              <SalonItem key={`off-${salon.id}-${idx}`} salon={salon} idx={idx} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Private/Local Dealers Marquee - Moving Opposite Direction */}
      <div className="w-full overflow-hidden bg-black/40 backdrop-blur-md border-b border-white/5 py-1">
        <div className="flex whitespace-nowrap overflow-hidden">
          <motion.div
            animate={{ x: [-2000, 0] }}
            transition={{
              duration: 100,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex items-center gap-10 pr-10"
          >
            {doublePrivate.map((salon, idx) => (
              <SalonItem key={`pri-${salon.id}-${idx}`} salon={salon} idx={idx} />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
