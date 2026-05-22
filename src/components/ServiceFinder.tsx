import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Wrench, Fuel, Car, Navigation, MapPin, Phone, Instagram, Send, Star, GraduationCap } from 'lucide-react';

const CATEGORIES = [
  { id: 'parts', name: 'Запчасти', icon: <Settings size={14} /> },
  { id: 'sto', name: 'СТО / Сервис', icon: <Wrench size={14} /> },
  { id: 'markets', name: 'Рынки', icon: <MapPin size={14} /> },
  { id: 'school', name: 'Автошколы', icon: <GraduationCap size={14} /> }
];

const SERVICES_DATA = {
  parts: [
    { name: 'Kudaybergen Auto', address: 'ул. Патриса Лумумбы, 1/1', distance: '1.2 км', rating: 4.8, phone: '0555 11 22 33' },
    { name: 'Saku Parts', address: 'пр. Жибек-Жолу, 400', distance: '3.5 км', rating: 4.9, phone: '0700 44 55 66' }
  ],
  sto: [
    { name: 'Liqui Moly Service', address: 'ул. Льва Толстого, 21', distance: '0.8 км', rating: 5.0, phone: '0772 00 99 88' },
    { name: 'G-Energy Service', address: 'ул. Медерова, 44', distance: '2.1 км', rating: 4.7, phone: '0550 77 88 99' }
  ],
  markets: [
    { name: 'Рынок Кудайберген', address: 'ул. Патриса Лумумбы', distance: '1.2 км', rating: 4.9, phone: '0555 00 00 00' },
    { name: 'Дордой Моторс', address: 'Объездная дорога', distance: '8.4 км', rating: 4.5, phone: '0555 11 11 11' },
    { name: 'Авторынок Азамат', address: 'с. Военно-Антоновка', distance: '12.0 км', rating: 4.3, phone: '0555 22 22 22' }
  ],
  school: [
    { name: 'Автошкола Форсаж', address: 'ул. Токтогула, 125', distance: '0.9 км', rating: 4.9, phone: '0777 55 44 33' },
    { name: 'Лидер Авто', address: 'пр. Манаса, 40', distance: '2.3 км', rating: 4.7, phone: '0555 99 88 77' },
    { name: 'Автошкола Сотис', address: 'ул. Ахунбаева, 102', distance: '1.5 км', rating: 4.8, phone: '0700 12 34 56' }
  ]
};

export default function ServiceFinder() {
  const [activeTab, setActiveTab] = React.useState('parts');
  const [isLocating, setIsLocating] = React.useState(false);
  const [results, setResults] = React.useState<any[]>([]);

  const handleLocate = () => {
    setIsLocating(true);
    // Simulating geo-lookup
    setTimeout(() => {
      setIsLocating(false);
      setResults(SERVICES_DATA[activeTab as keyof typeof SERVICES_DATA]);
    }, 1200);
  };

  return (
    <section className="mb-10">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-3 uppercase tracking-widest">
            <Fuel size={20} className="text-red-500" />
            Сервис и Запчасти
          </h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Найди ближайшую помощь для авто</p>
        </div>
        
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveTab(cat.id);
                if (results.length > 0) setResults(SERVICES_DATA[cat.id as keyof typeof SERVICES_DATA]);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === cat.id ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              {cat.icon}
              <span className="hidden sm:inline">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-1">
          <div className="glass p-4 rounded-2xl border-white/5 bg-gradient-to-br from-red-600/5 to-transparent h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-red-600/20 rounded-full flex items-center justify-center mb-4 border border-red-500/30">
              <Navigation size={24} className={`text-red-500 ${isLocating ? 'animate-pulse' : ''}`} />
            </div>
            <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2">Где я нахожусь?</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-6 leading-relaxed">
              Разрешите доступ к геопозиции для подбора сервисов в вашем районе Бишкека
            </p>
            <button
              onClick={handleLocate}
              disabled={isLocating}
              className="w-full bg-red-600 hover:bg-red-700 text-white text-[10px] font-black uppercase tracking-widest py-3 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <MapPin size={14} />
              {isLocating ? 'Определяем...' : 'Найти ближайшие'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {results.length > 0 ? (
                results.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.1 }}
                    className="glass p-5 rounded-2xl border-white/5 hover:border-red-500/20 transition-all group cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-white font-black text-xs uppercase tracking-tight group-hover:text-red-400 transition-colors">{item.name}</h4>
                        <div className="text-[10px] text-slate-500 font-bold flex items-center gap-1.5 mt-1">
                          <MapPin size={10} className="text-red-500" />
                          {item.address}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-yellow-500/10 px-1.5 py-0.5 rounded text-[9px] font-black text-yellow-500">
                        <Star size={10} className="fill-yellow-500" /> {item.rating}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-[10px] font-black text-green-500 bg-green-500/10 px-2 py-0.5 rounded flex items-center gap-1">
                        <Navigation size={10} /> {item.distance}
                      </span>
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Прямо сейчас: Открыто</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <a href={`tel:${item.phone}`} className="col-span-2 bg-white/5 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest py-2 rounded-lg text-center flex items-center justify-center gap-2 border border-white/5">
                        <Phone size={12} /> Позвонить
                      </a>
                      <a href="https://t.me/alltapkg" className="bg-sky-500/10 hover:bg-sky-500 text-sky-500 hover:text-white rounded-lg flex items-center justify-center transition-all border border-sky-500/20">
                        <Send size={14} />
                      </a>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-20 flex flex-col items-center justify-center text-center bg-white/2 rounded-3xl border border-dashed border-white/5">
                  <div className="bg-white/5 p-4 rounded-full mb-4">
                    <Wrench size={32} className="text-slate-600" />
                  </div>
                  <p className="text-xs text-slate-500 font-black uppercase tracking-widest">Выберите категорию и нажмите "Найти ближайшие"</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
