import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Cpu, MessageSquare, Target, MapPin, Zap, Globe } from 'lucide-react';

interface Alert {
  id: number;
  location: string;
  keyword: string;
  platform: string;
  action: string;
}

const LOCATIONS = ['Бишкек', 'Ош', 'Алматы', 'Талас', 'Нарын', 'Джалал-Абад', 'Каракол'];
const KEYWORDS = ['машина', 'тачка', 'уунаа', 'көлік', 'BMW', 'Toyota', 'бартер'];
const PLATFORMS = ['WhatsApp', 'Telegram', 'Instagram', 'Tiktok'];

export default function AINeuralRadar() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      const newAlert: Alert = {
        id: Date.now(),
        location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
        keyword: KEYWORDS[Math.floor(Math.random() * KEYWORDS.length)],
        platform: PLATFORMS[Math.floor(Math.random() * PLATFORMS.length)],
        action: 'Suggesting ALLTAP.KG...'
      };

      setAlerts(prev => [newAlert, ...prev].slice(0, 3));
    }, 4000);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3 pointer-events-none">
      <AnimatePresence>
        {alerts.map((alert) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.8, filter: 'blur(10px)' }}
            className="flex items-center gap-3 bg-black/80 backdrop-blur-xl border border-red-500/30 p-3 rounded-2xl shadow-2xl shadow-red-900/20 max-w-xs pointer-events-auto group"
          >
            <div className="w-10 h-10 bg-red-600/20 rounded-xl flex items-center justify-center animate-pulse border border-red-500/20">
              <Zap size={20} className="text-red-500" />
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">AI NEURAL SCAN</span>
                <span className="w-1 h-1 bg-red-500 rounded-full animate-ping"></span>
              </div>
              <p className="text-[11px] font-bold text-white leading-tight mt-0.5">
                Обнаружен запрос <span className="text-red-400">"{alert.keyword}"</span> в {alert.platform} ({alert.location})
              </p>
              <div className="flex items-center gap-2 mt-1.5 pt-1.5 border-t border-white/5">
                <Target size={10} className="text-emerald-400" />
                <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">{alert.action}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="flex items-center gap-3 bg-red-600 text-white px-4 py-2 rounded-full shadow-xl shadow-red-900/40 pointer-events-auto cursor-help border border-red-400/30 group">
        <Cpu size={16} className="group-hover:rotate-180 transition-transform duration-500" />
        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Neural Intelligence Active</span>
        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
      </div>
    </div>
  );
}
