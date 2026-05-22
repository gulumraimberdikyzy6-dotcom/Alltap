import React from 'react';
import { Car } from '../types';
import { Eye, MapPin, Calendar, Gauge, Heart, MessageCircle, Phone, Download, ShieldCheck, Clock, Crosshair } from 'lucide-react';
import { motion } from 'motion/react';

interface CarCardProps {
  car: Car;
  key?: string | number;
}

export default function CarCard({ car }: CarCardProps) {
  const [isSom, setIsSom] = React.useState(false);
  const handleDownload = () => {
    // Simple mock download alert
    alert('Спецификация автомобиля ALLTAP.KG скачивается...');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden shadow-sm border ${car.isVip ? 'border-red-500/50 ring-2 ring-red-500/20 shadow-lg shadow-red-900/10' : 'border-white/10'} hover:border-white/30 transition-all group relative`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={car.images[0]} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Anti-Fraud Meta Badge */}
        {car.verifiedMeta && (
          <div className="absolute top-2 left-2 z-20 flex flex-col gap-1">
            <div className="bg-green-600 text-white text-[8px] font-black px-2 py-0.5 rounded shadow-lg uppercase tracking-widest flex items-center gap-1 border border-green-400/50">
              <ShieldCheck size={8} /> Проверено: GPS ВЕРНО
            </div>
            <div className="bg-black/60 backdrop-blur-md text-white text-[7px] font-mono px-2 py-0.5 rounded flex items-center gap-1">
              <Crosshair size={8} /> {car.verifiedMeta.location}
            </div>
            <div className="bg-black/60 backdrop-blur-md text-white text-[7px] font-mono px-2 py-0.5 rounded flex items-center gap-1">
              <Clock size={8} /> {car.verifiedMeta.timestamp}
            </div>
          </div>
        )}

        {!car.verifiedMeta && car.isVip && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-sm z-10 uppercase tracking-tighter">
            VIP PRO
          </div>
        )}
        
        <div className="absolute bottom-2 left-2 flex gap-1 z-10">
          <div className="bg-green-600/90 backdrop-blur-md text-white text-[9px] font-black px-2 py-0.5 rounded shadow-sm uppercase tracking-widest border border-green-400/30">
            Растаможен
          </div>
          <div className="bg-blue-600/90 backdrop-blur-md text-white text-[9px] font-black px-2 py-0.5 rounded shadow-sm uppercase tracking-widest border border-blue-400/30">
            Свежепригнан
          </div>
        </div>

        <div className="absolute top-2 right-2 flex flex-col gap-2 z-10">
          <button className="p-2 bg-white/10 hover:bg-white/30 backdrop-blur-md rounded-full text-white transition-colors">
            <Heart size={16} />
          </button>
          <button 
            onClick={handleDownload}
            className="p-2 bg-white/10 hover:bg-white/30 backdrop-blur-md rounded-full text-white transition-colors"
            title="Скачать объявление"
          >
            <Download size={16} />
          </button>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <div className="flex justify-between items-start mb-1.5 lg:mb-2">
          <div className="w-full">
            <h3 className="font-black text-xs sm:text-sm text-white group-hover:text-red-400 transition-colors uppercase tracking-tight line-clamp-1">
              {car.make} {car.model}
            </h3>
            <div 
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mt-1 cursor-pointer select-none group/price"
              onClick={() => setIsSom(!isSom)}
              title="Нажмите для конвертации в сом"
            >
              <p className="text-sm sm:text-base font-black text-red-500 group-hover/price:scale-105 transition-transform">
                {isSom ? `${(car.price * 89.5).toLocaleString()} сом` : `$${car.price.toLocaleString()}`}
              </p>
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-1 text-[7px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-1 py-0.5 rounded border border-emerald-500/20 shadow-sm" title="Безопасная сделка">
                  <ShieldCheck size={8} /> Сделка
                </div>
                {car.verifiedMeta?.distance && (
                   <span className="text-[9px] font-black text-green-500 bg-green-500/10 px-1 py-0.5 rounded flex items-center gap-1">
                    <MapPin size={8} /> {car.verifiedMeta.distance}
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-0">
              <p className="text-slate-400 font-normal text-[10px]">
                {isSom ? `~ $${car.price.toLocaleString()}` : `~ ${(car.price * 89.5).toLocaleString()} сом`}
              </p>
              <div className="flex items-center gap-1 text-[8px] font-black text-slate-500 uppercase tracking-tight mt-0.5 bg-white/5 px-1.5 py-0.5 rounded inline-block">
                🇺🇸 Из США: <span className="text-white">${(car.price * 0.75 + 3000).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-y-1.5 mt-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <Calendar size={12} className="text-slate-500" />
            <span>{car.year} г.</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge size={12} className="text-slate-500" />
            <span>{car.mileage.toLocaleString()} км</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 flex items-center justify-center text-[7px] font-black border border-slate-500 rounded-sm">V</div>
            <span>{car.engineSize} • {car.fuelType}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 flex items-center justify-center text-[7px] font-black border border-slate-500 rounded-sm">T</div>
            <span>{car.transmission}</span>
          </div>
        </div>

        <div className="mt-3 sm:mt-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
          <a 
            href={`https://wa.me/996555123456?text=Здравствуйте! Меня интересует ${car.make} ${car.model} за ${car.price.toLocaleString()}$ на AllTap.kg`}
            target="_blank"
            rel="noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white py-2 sm:py-1.5 rounded-lg font-black text-[9px] sm:text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-green-900/20 active:scale-95"
          >
            <MessageCircle size={10} sm:size={12} />
            WhatsApp
          </a>
          <a href="tel:+996555123456" className="bg-white/5 hover:bg-white/10 text-white py-2 sm:py-1.5 rounded-lg font-black text-[9px] sm:text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all border border-white/10 active:scale-95">
            <Phone size={10} sm:size={12} />
            Звонок
          </a>
        </div>

        <div className="mt-3 pt-3 border-t border-white/5 flex justify-between items-center text-[9px] text-slate-500 font-medium italic">
          <div className="flex items-center gap-1.5">
            <MapPin size={10} />
            <span>{car.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Eye size={10} />
              <span>{car.views}</span>
            </div>
            <span>{car.postedAt}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
