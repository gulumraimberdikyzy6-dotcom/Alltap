import React from 'react';
import { motion } from 'motion/react';
import { Globe, Truck, Anchor, Calculator, ArrowLeft, Clock, Info, ShieldCheck, Crosshair } from 'lucide-react';
import { ComparisonEntry } from '../types';

interface ComparisonViewProps {
  modelName: string;
  onBack: () => void;
}

const COMPARISON_DATA: ComparisonEntry[] = [
  {
    country: 'Кыргызстан (Местный)',
    flag: '🇰🇬',
    priceBasis: 24500,
    shipping: 0,
    customs: 0,
    total: 24500,
    imageUrl: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=400',
    deliveryTime: 'В наличии',
    carriers: [{ name: 'Авторынок РИО', type: 'Продавец' }, { name: 'Askar Auto', type: 'Дилер' }]
  },
  {
    country: 'Южная Корея (Аукцион)',
    flag: '🇰🇷',
    priceBasis: 14200,
    shipping: 1800,
    customs: 3500,
    total: 19500,
    imageUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c340?q=80&w=400',
    deliveryTime: '25-45 дней',
    carriers: [{ name: 'Auto.Korea.kg', type: 'Kargo' }, { name: 'Korea.Logistics', type: 'Shipment' }]
  },
  {
    country: 'США (Copart / IAAI)',
    flag: '🇺🇸',
    priceBasis: 11800,
    shipping: 2600,
    customs: 4400,
    total: 18800,
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=400',
    deliveryTime: '45-60 дней',
    carriers: [{ name: 'USA.Auto.Kargo', type: 'Shipment' }, { name: 'Miami.Port.kg', type: 'Freight' }]
  },
  {
    country: 'Грузия (Порт Поти)',
    flag: '🇬🇪',
    priceBasis: 15500,
    shipping: 1200,
    customs: 4200,
    total: 20900,
    imageUrl: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?q=80&w=400',
    deliveryTime: '15-20 дней',
    carriers: [{ name: 'Poti.Express', type: 'Auto-voz' }, { name: 'Georgia.Cargo', type: 'Kargo' }]
  },
  {
    country: 'ОАЭ (Дубай)',
    flag: '🇦🇪',
    priceBasis: 16800,
    shipping: 1500,
    customs: 3800,
    total: 22100,
    imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=400',
    deliveryTime: '20-30 дней',
    carriers: [{ name: 'Dubai.Kargo', type: 'Shipment' }, { name: 'Emirates.Auto', type: 'Dealer' }]
  },
  {
    country: 'Китай (Новый/EV)',
    flag: '🇨🇳',
    priceBasis: 13500,
    shipping: 2200,
    customs: 1500,
    total: 17200,
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=400',
    deliveryTime: '10-15 дней',
    carriers: [{ name: 'China.Express.kg', type: 'Kargo' }, { name: 'SilkRoad.Logistics', type: 'Forwarder' }]
  },
  {
    country: 'Беларусь (С пробегом)',
    flag: '🇧🇾',
    priceBasis: 18000,
    shipping: 800,
    customs: 2100,
    total: 20900,
    imageUrl: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=400',
    deliveryTime: '10-14 дней',
    carriers: [{ name: 'Minsk.Express', type: 'Logistics' }, { name: 'Euro.Cargo.kg', type: 'Trucking' }]
  }
];

export default function ComparisonView({ modelName, onBack }: ComparisonViewProps) {
  // Use a consistent image for the "same car" feel
  const modelImage = modelName.toLowerCase().includes('toyota') 
    ? 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800'
    : modelName.toLowerCase().includes('bmw')
    ? 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800'
    : 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800';

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-white font-bold text-sm uppercase tracking-widest mb-8 transition-colors"
      >
        <ArrowLeft size={18} />
        Назад к поиску
      </button>

      <div className="mb-12">
        <h2 className="text-3xl font-black text-white mb-2 tracking-tighter uppercase italic">
          Сравнение цен: <span className="text-red-500">{modelName}</span>
        </h2>
        <div className="flex items-center gap-4 text-slate-400 font-bold text-xs uppercase tracking-widest bg-white/5 p-3 rounded-lg border border-white/5 inline-flex mb-4">
          <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div> Один кузов</span>
          <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div> Одна комплектация</span>
          <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div> Абсолютно идентичны</span>
        </div>
        <p className="text-slate-400 font-medium">Сравнение стоимости идентичной модели {modelName} из разных регионов с учетом всех расходов до Бишкека.</p>
      </div>

      <div className="space-y-6">
        {COMPARISON_DATA.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-xl rounded-2xl overflow-hidden flex flex-col lg:flex-row h-full group hover:border-white/40 transition-all shadow-2xl relative"
          >
            {/* Country Badge */}
            <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black flex items-center gap-2 border border-white/10 uppercase tracking-widest">
              <span>{item.flag}</span>
              <span>{item.country}</span>
            </div>

            {/* Left Image Section */}
            <div className="w-full lg:w-48 h-48 lg:h-auto overflow-hidden relative">
              <img 
                src={modelImage} 
                alt={modelName} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-900/40"></div>
              
              {/* Photo Verification for Comparison */}
              <div className="absolute bottom-2 left-2 z-30 flex flex-col gap-1">
                <div className="bg-green-600 text-white text-[7px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest flex items-center gap-1">
                  <ShieldCheck size={8} /> ФОТО ПРОВЕРЕНО
                </div>
                <div className="bg-black/60 backdrop-blur-md text-white text-[6px] px-1.5 py-0.5 rounded flex items-center gap-1">
                  <Crosshair size={7} /> GPS: {idx === 0 ? '42.87, 74.59' : 'MATCH'}
                </div>
              </div>

              {idx === 0 && (
                <div className="absolute top-2 left-2 bg-yellow-500 text-black text-[8px] font-black px-2 py-0.5 rounded shadow-sm z-30 uppercase tracking-widest">
                  БЕРИ И ЕДЬ
                </div>
              )}
            </div>

            {/* Price Breakdown Section */}
            <div className="flex-1 p-5 flex flex-col justify-center border-r border-white/5">
              <div className="mb-3">
                <h4 className="text-white font-black text-sm uppercase tracking-tight">{modelName} <span className="text-slate-500 font-medium opacity-50 px-2">|</span> <span className="text-xs text-slate-400">Комплектация: Premium</span></h4>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                    <Calculator size={10} />
                    Аукцион/Цена
                  </div>
                  <div className="text-sm font-bold text-white">${item.priceBasis.toLocaleString()}</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                    <Truck size={10} />
                    Доставка
                  </div>
                  <div className="text-sm font-bold text-white">${item.shipping.toLocaleString()}</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                    <Anchor size={10} />
                    Таможня
                  </div>
                  <div className="text-sm font-bold text-white">${item.customs.toLocaleString()}</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                    <Clock size={10} />
                    Срок
                  </div>
                  <div className="text-sm font-bold text-white uppercase tracking-tighter">{item.deliveryTime}</div>
                </div>
              </div>

              {/* Total Row */}
              <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2 text-slate-400 group-hover:text-white transition-colors">
                  <Info size={14} className="text-red-500" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Итоговая цена «Под ключ»</span>
                </div>
                <div className="text-2xl font-black text-red-500 italic flex flex-col items-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black bg-red-600/20 text-red-500 px-1.5 py-0.5 rounded uppercase tracking-widest">
                      {idx === 0 ? 'Готов' : 'В Пути'}
                    </span>
                    <span>${item.total.toLocaleString()}</span>
                  </div>
                  <span className="text-xs font-black text-white italic">{(item.total * 89.5).toLocaleString()} сом</span>
                  <span className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1">Растаможка КР +100%</span>
                </div>
              </div>
            </div>

            {/* Carriers Sidebar (Right Side) */}
            <div className="w-full lg:w-48 bg-white/5 p-4 flex flex-col justify-center gap-3 relative">
              <div className="absolute -top-2 left-4 bg-red-600 text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest">
                Проверено .KG
              </div>
              <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center justify-between mt-2">
                <span>Карго партнеры</span>
                <Truck size={10} />
              </div>
              <div className="space-y-2">
                {item.carriers?.map((carrier, cIdx) => (
                  <div key={cIdx} className="glass p-2 rounded-lg border-white/5 hover:border-red-500/30 transition-all cursor-pointer group/carrier relative overflow-hidden">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[10px] font-black text-white uppercase tracking-tight group-hover/carrier:text-red-400 transition-colors">{carrier.name}</span>
                    </div>
                    <div className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{carrier.type}</div>
                    <div className="absolute right-1 bottom-1 text-[7px] font-black text-green-500">SAFE</div>
                  </div>
                ))}
              </div>
              <button className="w-full bg-green-600/20 hover:bg-green-600 text-green-500 hover:text-white text-[9px] font-black uppercase tracking-widest py-2 rounded-lg transition-all border border-green-500/20">
                Заказать доставку
              </button>
            </div>
            
            {/* Side Glow */}
            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${idx === 4 ? 'from-green-500 to-blue-500' : 'from-red-500 to-red-900'} opacity-60 group-hover:opacity-100 transition-opacity`}></div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 glass p-6 rounded-2xl border-white/10 text-center">
        <p className="text-sm text-slate-400 font-medium leading-relaxed">
          * Все расчеты являются ориентировочными и включают в себя базовую таможенную пошлину КР, логистику до Бишкека и комиссию экспедитора. <br/>
          Свяжитесь с нашими специалистами для получения точного инвойса.
        </p>
        <button className="mt-6 bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-900/40">
          Получить точный расчет
        </button>
      </div>
    </div>
  );
}
