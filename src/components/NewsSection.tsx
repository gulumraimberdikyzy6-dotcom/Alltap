import React from 'react';
import { motion } from 'motion/react';
import { Newspaper, ChevronRight, Clock, MessageSquare } from 'lucide-react';

const MOCK_NEWS = [
  {
    id: 1,
    title: 'Правила содержания авто в КР для граждан и иностранцев',
    excerpt: 'Полный гид по законодательству: от регистрации в ГУОБДД до правил временного ввоза для иностранных граждан и туристов...',
    date: 'Сегодня, 11:30',
    category: 'Закон КР',
    comments: 8,
    image: 'https://images.unsplash.com/photo-1589140410710-1845bb0897e0?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 2,
    title: 'Технический регламент и осмотр: Что нужно знать каждому водителю',
    excerpt: 'Обязательные требования к состоянию транспортных средств, экологическим нормам и перечень необходимых документов при проверке...',
    date: 'Сегодня, 09:15',
    category: 'Порядок',
    comments: 15,
    image: 'https://images.unsplash.com/photo-1486006396113-ad7b22790a9a?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 3,
    title: 'Изменения в сетке таможенных пошлин для электромобилей с 2025 года',
    excerpt: 'Кабинет министров КР обсуждает продление налоговых льгот для импорта электрокаров из Китая и Европы...',
    date: 'Вчера, 14:45',
    category: 'Законодательство',
    comments: 12,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 4,
    title: 'Новый затор на границе: Очереди из автовозов на КПП «Ак-Тилек»',
    excerpt: 'Среднее время ожидания увеличилось до 48 часов из-за технических работ на стороне Казахстана...',
    date: '9 мая, 18:20',
    category: 'Логистика',
    comments: 45,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 5,
    title: 'F1News.ru: Макс Ферстаппен доминирует на Гран-при в Европе',
    excerpt: 'Последние результаты гонок F1News.ru, технические новинки болидов и инсайды из паддока перед следующим этапом...',
    date: 'Сегодня, 08:30',
    category: 'F1News.ru',
    comments: 62,
    image: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 6,
    title: 'Extreme Safari: Лучшие внедорожники для покорения пустыни',
    excerpt: 'Обзор подготовленных машин для сафари, советы по вождению на песке и лучшие маршруты для джип-туров в этом сезоне...',
    date: 'Вчера, 16:10',
    category: 'Safari',
    comments: 34,
    image: 'https://images.unsplash.com/photo-1533106497176-45ae19ece8ad?auto=format&fit=crop&q=80&w=400'
  }
];

export default function NewsSection() {
  return (
    <section className="mb-10">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-3 uppercase tracking-widest">
            <Newspaper size={20} className="text-red-500" />
            Авто Новости
          </h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Будь в курсе событий авторынка КР</p>
        </div>
        <button className="text-slate-400 hover:text-white font-bold text-xs uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all group">
          Все новости
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_NEWS.map((news) => (
          <motion.div 
            key={news.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl overflow-hidden border-white/5 hover:border-red-500/30 transition-all group cursor-pointer"
          >
            <div className="relative h-40 overflow-hidden">
              <img 
                src={news.image} 
                alt={news.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md text-[8px] font-black text-white px-2 py-1 rounded uppercase tracking-widest border border-white/10">
                {news.category}
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-3 mb-2 text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                <span className="flex items-center gap-1">
                  <Clock size={10} /> {news.date}
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare size={10} /> {news.comments}
                </span>
              </div>
              <h3 className="text-sm font-black text-white leading-tight mb-2 group-hover:text-red-400 transition-colors uppercase tracking-tight">
                {news.title}
              </h3>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed font-medium">
                {news.excerpt}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
