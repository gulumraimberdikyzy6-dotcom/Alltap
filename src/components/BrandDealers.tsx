import React from 'react';
import { motion } from 'motion/react';
import { Building2, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

const DEALERS = [
  { name: 'Toyota Center Bishkek', brand: 'Toyota', address: 'ул. Фучика, 47', type: 'Official Dealer' },
  { name: 'Hyundai Center Kyrgyzstan', brand: 'Hyundai', address: 'пр. Айтматова, 100', type: 'Official Dealer' },
  { name: 'Asiamotors (Kia/Renault)', brand: 'Kia', address: 'ул. Исанова, 60', type: 'Exclusive Partner' },
  { name: 'BMW Center Bishkek', brand: 'BMW', address: 'ул. Льва Толстого, 202', type: 'Official Service' },
  { name: 'Lada Kyrgyzstan', brand: 'Lada', address: 'ул. Горького, 1', type: 'Official Branch' },
  { name: 'Changan Star', brand: 'Changan', address: 'ул. Байтик Баатыра, 17', type: 'Distributor' }
];

export default function BrandDealers() {
  return (
    <div className="glass-xl rounded-2xl p-6 border-white/10 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-white font-black text-sm uppercase tracking-widest flex items-center gap-2">
            <Building2 size={16} className="text-red-500" />
            Филиалы и Дилеры
          </h3>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Официальные представители в КР</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {DEALERS.map((dealer, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="group/dealer p-3 rounded-xl bg-white/5 border border-white/5 hover:border-red-500/20 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-black text-white uppercase tracking-tight group-hover/dealer:text-red-400 transition-colors">
                {dealer.name}
              </span>
              <div className="flex items-center gap-1 bg-red-600/10 px-1.5 py-0.5 rounded">
                <ShieldCheck size={8} className="text-red-500" />
                <span className="text-[7px] font-black text-red-500 uppercase">{dealer.brand}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-bold">
                <MapPin size={10} className="text-red-500" />
                {dealer.address}
              </div>
              <div className="text-[7px] font-bold text-slate-400 uppercase tracking-widest opacity-0 group-hover/dealer:opacity-100 transition-opacity">
                Перейти <ExternalLink size={6} className="inline ml-0.5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <button className="w-full mt-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest border border-white/10 transition-all">
        Все автоцентры КР
      </button>
    </div>
  );
}
