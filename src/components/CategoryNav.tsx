import React from 'react';
import { Car, Truck, Construction, Settings, Wrench, Bike, Zap } from 'lucide-react';

const categories = [
  { icon: <Car />, name: 'Легковые', count: '12 450' },
  { icon: <Zap />, name: 'Электро из Китая', count: '1 850' },
  { icon: <Truck />, name: 'Коммерческие', count: '2 100' },
  { icon: <Construction />, name: 'Спецтехника', count: '850' },
  { icon: <Bike />, name: 'Мото', count: '320' },
  { icon: <Settings />, name: 'Запчасти', count: '45 000' },
  { icon: <Wrench />, name: 'Услуги', count: '1 200' },
];

export default function CategoryNav() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
      <div className="flex overflow-x-auto pb-4 lg:pb-0 lg:grid lg:grid-cols-7 gap-3 no-scrollbar snap-x">
        {categories.map((cat, idx) => (
          <button 
            key={idx}
            className="flex flex-col items-center justify-center p-4 min-w-[120px] lg:min-w-0 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/30 hover:bg-white/10 hover:shadow-2xl transition-all group snap-center"
          >
            <div className="text-slate-500 group-hover:text-red-400 transition-colors mb-3">
              {React.cloneElement(cat.icon as React.ReactElement, { size: 32 })}
            </div>
            <span className="text-sm font-bold text-white mb-1">{cat.name}</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{cat.count} объявлений</span>
          </button>
        ))}
      </div>
    </div>
  );
}
