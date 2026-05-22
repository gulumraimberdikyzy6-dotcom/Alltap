import React from 'react';
import { Facebook, Instagram, Youtube, Phone, Mail, Send, Car, Truck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black/40 border-t border-white/5 pt-16 pb-8 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center p-1.5 backdrop-blur-sm">
                  <Car size={16} className="text-red-500" />
                </div>
                <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center p-1.5 shadow-lg shadow-red-900/20">
                  <Truck size={16} className="text-white" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline">
                  <span className="text-white text-xl font-black leading-none tracking-tighter uppercase italic">ALL</span>
                  <span className="text-red-500 text-xl font-black leading-none tracking-tighter uppercase italic">TAP</span>
                </div>
                <span className="text-[6px] font-black text-slate-500 uppercase tracking-[0.3em]">Кыргызстан</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Крупнейший авторынок в Кыргызстане. Продажа, покупка и обмен автомобилей, запчастей и спецтехники.
            </p>
            <div className="flex gap-4">
              <Facebook size={20} className="text-slate-500 hover:text-white cursor-pointer transition-colors" />
              <Instagram size={20} className="text-slate-500 hover:text-white cursor-pointer transition-colors" />
              <Send size={20} className="text-slate-500 hover:text-white cursor-pointer transition-colors" />
              <Youtube size={20} className="text-slate-500 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">Разделы</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Легковые авто</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Коммерческие</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Спецтехника</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Запчасти</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Помощь</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Как подать объявление</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Реклама на сайте</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Правила сайта</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Обратная связь</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Контакты</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li className="flex items-center gap-3 text-slate-300">
                <Phone size={18} className="text-red-500" />
                <span>+996 555 123 456</span>
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <Mail size={18} className="text-red-500" />
                <span>info@alltap.kg</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500 italic">© 2024 Alltap.kg. Все права защищены.</p>
          <div className="flex gap-6 text-xs text-slate-500 font-medium uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-white transition-colors">Публичная оферта</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
