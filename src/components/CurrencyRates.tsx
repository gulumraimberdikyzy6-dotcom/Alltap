import React from 'react';
import { DollarSign, TrendingUp, ArrowDownRight, ArrowUpRight } from 'lucide-react';

const RATES = [
  { currency: 'USD', buy: '86.50', sell: '87.20', trend: 'up' },
  { currency: 'EUR', buy: '93.10', sell: '94.00', trend: 'down' },
  { currency: 'RUB', buy: '0.940', sell: '0.965', trend: 'up' },
  { currency: 'KZT', buy: '0.190', sell: '0.200', trend: 'up' },
];

export default function CurrencyRates() {
  return (
    <div className="glass p-4 lg:p-5 rounded-2xl border-white/5 bg-gradient-to-br from-emerald-600/10 to-transparent">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-white font-black text-[10px] lg:text-xs uppercase tracking-widest flex items-center gap-2">
          <DollarSign size={14} className="text-emerald-500" />
          Курс валют
        </h4>
        <a href="https://joldo.kg" target="_blank" rel="noreferrer" className="text-[9px] font-black text-red-500 uppercase tracking-widest hover:text-white transition-colors bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20 italic">JOLDO.KG</a>
      </div>

      <div className="space-y-2">
        {RATES.map((rate) => (
          <div key={rate.currency} className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0">
            <span className="text-[10px] font-black text-white">{rate.currency}</span>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="block text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Покупка</span>
                <span className="text-[10px] text-emerald-400 font-black">{rate.buy}</span>
              </div>
              <div className="text-right">
                <span className="block text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Продажа</span>
                <span className="text-[10px] text-white font-black">{rate.sell}</span>
              </div>
              <div className={`p-1 rounded-md ${rate.trend === 'up' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                {rate.trend === 'up' ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
           <TrendingUp size={12} className="text-emerald-500" />
           <span className="text-[8px] text-slate-400 font-medium italic">Обновлено: 10:45</span>
        </div>
        <button className="text-[8px] font-black text-emerald-500 uppercase tracking-widest hover:underline">Подробнее</button>
      </div>
    </div>
  );
}
