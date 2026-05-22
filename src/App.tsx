import React from 'react';
import Navbar from './components/Navbar';
import SearchFilter from './components/SearchFilter';
import CategoryNav from './components/CategoryNav';
import CarCard from './components/CarCard';
import Footer from './components/Footer';
import PopularMakes from './components/PopularMakes';
import ComparisonView from './components/ComparisonView';
import LoadingScreen from './components/LoadingScreen';
import NotaryFinder from './components/NotaryFinder';
import NewsSection from './components/NewsSection';
import SalonMarquee from './components/SalonMarquee';
import ServiceFinder from './components/ServiceFinder';
import MobileNav from './components/MobileNav';
import AINeuralRadar from './components/AINeuralRadar';
import { MOCK_CARS } from './mockData';
import { ChevronRight, ArrowRight, Plus } from 'lucide-react';

 export default function App() {
  const [searchingModel, setSearchingModel] = React.useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);

  const handleSearch = (model: string) => {
    setSearchingModel(model);
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans relative overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full -z-10 pointer-events-none"></div>
      
      <Navbar />
      <MobileNav />
      
      <main className="flex-grow pb-10">
        <SalonMarquee />
        <section className="pt-4 pb-2 px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-7xl mx-auto flex flex-col items-center">
            {!searchingModel && <SearchFilter onSearch={handleSearch} />}
          </div>
        </section>

        {searchingModel ? (
          isAnalyzing ? (
            <LoadingScreen modelName={searchingModel} />
          ) : (
            <ComparisonView modelName={searchingModel} onBack={() => setSearchingModel(null)} />
          )
        ) : (
          <>
            <CategoryNav />
            <PopularMakes />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Срочный выкуп */}
                <div className="glass-xl p-3 rounded-xl border-red-500/10 bg-gradient-to-r from-red-600/10 to-transparent flex items-center justify-between gap-3 border shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-red-900/40">
                      <Plus size={16} className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-black text-[10px] uppercase tracking-widest leading-none mb-1">Срочный выкуп</h4>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight leading-none">Деньги за 30 минут.</p>
                    </div>
                  </div>
                  <button className="bg-white text-black text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md hover:bg-red-600 hover:text-white transition-all active:scale-95 whitespace-nowrap">
                    Заявка
                  </button>
                </div>

                {/* Нотариусы / Безопасная сделка */}
                <NotaryFinder compact />
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
              <ServiceFinder />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-8 mb-8 lg:mb-10">
                <div className="lg:col-span-3">
                  <div className="flex justify-between items-center mb-4 lg:mb-6">
                    <div>
                      <h2 className="text-lg lg:text-xl font-black text-white flex items-center gap-2 lg:gap-3 uppercase tracking-widest">
                        <span className="w-1.5 lg:w-2 h-1.5 lg:h-2 bg-red-500 rounded-full animate-pulse"></span>
                        VIP объявления
                      </h2>
                      <p className="text-slate-500 text-[10px] lg:text-xs font-bold uppercase tracking-widest mt-0.5 lg:mt-1">Лучшие предложения рынка</p>
                    </div>
                    <button className="text-slate-400 hover:text-white font-bold text-[10px] lg:text-xs uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all group">
                      Все
                      <ChevronRight size={14} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-6">
                    {MOCK_CARS.filter(c => c.isVip).slice(0, 6).map(car => (
                      <CarCard key={car.id} car={car} />
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-1 space-y-4 lg:space-y-6">
                </div>
              </div>

              <div className="flex justify-between items-center mb-4 lg:mb-6">
                <div>
                  <h2 className="text-lg lg:text-xl font-black text-white flex items-center gap-2 lg:gap-3 uppercase tracking-widest">
                    <span className="w-1.5 lg:w-2 h-1.5 lg:h-2 bg-slate-500 rounded-full"></span>
                    Свежие поступления
                  </h2>
                  <p className="text-slate-500 text-[10px] lg:text-xs font-bold uppercase tracking-widest mt-0.5 lg:mt-1">Обновлено 5 минут назад</p>
                </div>
                <button className="text-slate-400 hover:text-white font-bold text-[10px] lg:text-xs uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all group">
                  Все
                  <ChevronRight size={14} />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 lg:gap-6">
                {MOCK_CARS.map(car => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>

              <div className="mt-8 lg:mt-10 flex justify-center">
                <button className="bg-white/5 hover:bg-white/10 text-white font-bold px-6 lg:px-8 py-3 lg:py-4 rounded-xl border border-white/10 hover:border-white/30 transition-all shadow-xl backdrop-blur-sm flex items-center gap-2 lg:gap-3 group text-[10px] lg:text-xs uppercase tracking-widest">
                  Загрузить ещё
                  <ArrowRight size={16} lg:size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="mb-10">
                <NewsSection />
              </div>
            </div>
          </>
        )}
      </main>

      <Footer />
      <AINeuralRadar />
    </div>
  );
}
