import React from 'react';

const popularMakes = [
  { name: 'Toyota', count: '8,450' },
  { name: 'Mercedes-Benz', count: '5,120' },
  { name: 'BMW', count: '4,890' },
  { name: 'Lexus', count: '3,200' },
  { name: 'Honda', count: '2,900' },
  { name: 'Hyundai', count: '2,100' },
  { name: 'Kia', count: '1,850' },
  { name: 'Volkswagen', count: '1,600' },
  { name: 'Nissan', count: '1,450' },
  { name: 'Mazda', count: '1,200' },
  { name: 'Audi', count: '980' },
  { name: 'Ford', count: '850' },
];

export default function PopularMakes() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
      <h3 className="text-lg font-bold text-white mb-3 flex items-center justify-center gap-2 uppercase tracking-widest">
        Популярные марки
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {popularMakes.map((make, idx) => (
          <a 
            key={idx}
            href="#" 
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-3 flex justify-between items-center hover:border-white/30 hover:bg-white/10 transition-all group"
          >
            <span className="text-sm font-bold text-slate-300 group-hover:text-white">{make.name}</span>
            <span className="text-[11px] font-bold text-slate-500 group-hover:text-red-400">{make.count}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
