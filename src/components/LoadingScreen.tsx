import React from 'react';
import { motion } from 'motion/react';
import { Search, Globe, Shield, Zap, Database } from 'lucide-react';

interface LoadingScreenProps {
  modelName: string;
}

export default function LoadingScreen({ modelName }: LoadingScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-xl p-12 rounded-3xl border-white/10 max-w-2xl w-full relative overflow-hidden"
      >
        {/* Scanning Line */}
        <motion.div 
          animate={{
            top: ['0%', '100%', '0%']
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent z-10 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
        />

        <div className="text-center relative z-20">
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-20 h-20 bg-red-600/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-red-500/30"
          >
            <Search size={32} className="text-red-500" />
          </motion.div>

          <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter italic">
            Глобальный поиск: <span className="text-red-500">{modelName}</span>
          </h2>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em] mb-12">
            Анализ международных рынков и логистических путей
          </p>

          <div className="grid grid-cols-2 gap-4 text-left">
            {[
              { icon: Globe, label: 'Рынки ЕАЭС & Азии', status: 'Сканирование...' },
              { icon: Database, label: 'Аукционные листы', status: 'Загрузка данных' },
              { icon: Shield, label: 'Таможенные пошлины', status: 'Расчет налогов' },
              { icon: Zap, label: 'Логистические хабы', status: 'Поиск маршрутов' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.4 }}
                className="glass p-4 rounded-xl border-white/5 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-red-500">
                  <item.icon size={16} />
                </div>
                <div>
                  <div className="text-[10px] font-black text-white uppercase tracking-tight">{item.label}</div>
                  <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2">
                    <motion.div 
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="w-1 h-1 bg-green-500 rounded-full"
                    />
                    {item.status}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technical Data Bits */}
        <div className="absolute bottom-4 left-0 right-0 px-12 flex justify-between">
          <div className="text-[8px] font-mono text-slate-700 tracking-widest uppercase">
            System: ALLTAP-V3.0 // ANALYZING_{modelName.replace(/\s/g, '_').toUpperCase()}
          </div>
          <div className="text-[8px] font-mono text-slate-700 tracking-widest uppercase">
            LAT: 42.87 // LON: 74.59
          </div>
        </div>
      </motion.div>
    </div>
  );
}
