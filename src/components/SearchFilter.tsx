import React from 'react';
import { Search, ChevronDown, Navigation, Sparkles, Send, BrainCircuit } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface SearchFilterProps {
  onSearch?: (model: string) => void;
}

const MAKES = ['Все марки', 'Toyota', 'BMW', 'Mercedes-Benz', 'Lexus', 'Hyundai', 'Kia'];

export default function SearchFilter({ onSearch }: SearchFilterProps) {
  const [selectedMake, setSelectedMake] = React.useState('Все марки');
  const [isLocating, setIsLocating] = React.useState(false);
  const [nearbyCount, setNearbyCount] = React.useState<number | null>(null);
  const [aiInput, setAiInput] = React.useState('');
  const [isAiLoading, setIsAiLoading] = React.useState(false);
  const [aiSuggestion, setAiSuggestion] = React.useState<string | null>(null);

  const handleAiSearch = async () => {
    if (!aiInput.trim()) return;
    setIsAiLoading(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are an AI for ALLTAP.KG, a car marketplace in Kyrgyzstan and Kazakhstan. 
        The user typed: "${aiInput}". 
        Translate any car-related slang (like "tachka", "unaa", "koolik", "shrot") into a specific standard car search query. 
        If it's a general request like "хочу тачку до 5к", suggest a specific model like "Toyota Camry".
        Return ONLY the suggested car make and model name in 2-3 words. No other text.`,
      });
      
      const suggestion = response.text?.trim() || aiInput;
      setAiSuggestion(suggestion);
      if (onSearch) onSearch(suggestion);
    } catch (error) {
      console.error('AI Error:', error);
      // Fallback
      if (onSearch) onSearch(aiInput);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleUseLocation = () => {
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        setNearbyCount(Math.floor(Math.random() * 50) + 10);
      },
      (error) => {
        setIsLocating(false);
        alert('Пожалуйста, разрешите доступ к геолокации для поиска ближайших авто');
      }
    );
  };

  const handleSearch = () => {
    if (onSearch) {
      onSearch(selectedMake === 'Все марки' ? 'Toyota Camry' : `${selectedMake} Model`);
    }
  };

  return (
    <div className="glass-xl rounded-2xl overflow-hidden mb-4 mt-2 mx-auto w-full border-red-500/20 shadow-red-900/10 shadow-2xl">
      {/* AI Neural Bar */}
      <div className="p-4 bg-gradient-to-r from-red-600/20 via-black to-slate-900/20 border-b border-white/5">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center shadow-lg shadow-red-900/40">
              <Sparkles size={14} className="text-white animate-pulse" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white italic">Neural Intelligence Search</span>
          </div>
          <div className="relative group">
            <input 
              type="text" 
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
              placeholder="Введите запрос (например: 'хочу тачку для города' или 'тез арада уунаа')..."
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-xs lg:text-sm font-medium text-white placeholder:text-slate-500 outline-none focus:border-red-500/50 transition-all focus:bg-white/10"
            />
            <BrainCircuit className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500 group-hover:scale-110 transition-transform" size={20} />
            <button 
              onClick={handleAiSearch}
              disabled={isAiLoading}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-all shadow-lg shadow-red-900/40"
            >
              {isAiLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <Send size={16} />
              )}
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest self-center">AI понимает:</span>
            {['тачка', 'уунаа', 'көлік', 'бартер', 'шрот'].map(tag => (
              <button 
                key={tag}
                onClick={() => setAiInput(tag)}
                className="px-2 py-1 bg-white/5 rounded text-[8px] font-black text-slate-400 border border-white/5 hover:border-red-500/30 hover:text-red-400 transition-all uppercase tracking-widest"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex border-b border-white/10 overflow-x-auto no-scrollbar scroll-smooth">
        <button className="flex-1 min-w-[120px] py-4 text-[10px] font-black uppercase tracking-widest text-red-500 border-b-2 border-red-500 bg-white/5 transition-all">Легковые</button>
        <button className="flex-1 min-w-[120px] py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all bg-transparent">Коммерческие</button>
        <button className="flex-1 min-w-[120px] py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all bg-transparent">Запчасти</button>
        <button className="flex-1 min-w-[120px] py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all bg-transparent">Услуги СТО</button>
      </div>
      
      <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="space-y-4">
          <div className="relative">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-1 mb-1 block">Марка</label>
            <div className="relative">
              <select 
                value={selectedMake}
                onChange={(e) => setSelectedMake(e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-lg py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none appearance-none cursor-pointer text-white"
              >
                <option className="bg-slate-800">Все марки</option>
                <option className="bg-slate-800">Toyota</option>
                <option className="bg-slate-800">BMW</option>
                <option className="bg-slate-800">Mercedes-Benz</option>
                <option className="bg-slate-800">Lexus</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
          </div>
          
          <div className="relative">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-1 mb-1 block">Модель</label>
            <div className="relative flex gap-2">
              <select className="w-full bg-white/10 border border-white/10 rounded-lg py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none appearance-none cursor-pointer text-white">
                <option className="bg-slate-800">Все модели</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-1 mb-1 block">Цена, $</label>
            <div className="flex gap-2">
              <input type="text" placeholder="От" className="w-full bg-white/10 border border-white/10 rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-red-500 outline-none text-white placeholder:text-slate-500" />
              <input type="text" placeholder="До" className="w-full bg-white/10 border border-white/10 rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-red-500 outline-none text-white placeholder:text-slate-500" />
            </div>
          </div>
          
          <div className="relative">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-1 mb-1 block">Местоположение</label>
            <div className="flex flex-col gap-2">
              <button 
                onClick={handleUseLocation}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg border text-[10px] font-black uppercase tracking-widest transition-all ${isLocating ? 'bg-red-600/20 text-red-500 border-red-500/50' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'}`}
              >
                <Navigation size={12} className={isLocating ? 'animate-pulse' : ''} />
                {isLocating ? 'Определяем...' : 'Найти рядом со мной'}
              </button>
              {nearbyCount && (
                <div className="text-[9px] font-black text-green-500 text-center uppercase tracking-widest">
                  Найдено {nearbyCount} авто в радиусе 10км
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-1 mb-1 block">Регион</label>
            <div className="relative">
              <select className="w-full bg-white/10 border border-white/10 rounded-lg py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none appearance-none cursor-pointer text-white">
                <option className="bg-slate-800">Весь Кыргызстан</option>
                <option className="bg-slate-800">Бишкек</option>
                <option className="bg-slate-800">Ош</option>
                <option className="bg-slate-800">Чуйская обл.</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
          </div>
          
          <div className="relative">
            <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-1 mb-1 block">Тип кузова</label>
            <div className="relative">
              <select className="w-full bg-white/10 border border-white/10 rounded-lg py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none appearance-none cursor-pointer text-white">
                <option className="bg-slate-800">Все кузова</option>
                <option className="bg-slate-800">Седан</option>
                <option className="bg-slate-800">Внедорожник</option>
                <option className="bg-slate-800">Универсал</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-end gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 bg-white/5 p-2 rounded-lg border border-white/5">
              <input type="checkbox" id="custom" className="w-4 h-4 rounded bg-white/10 border-white/10 text-red-500 focus:ring-red-500 cursor-pointer" defaultChecked />
              <label htmlFor="custom" className="text-[10px] uppercase tracking-[0.1em] font-black text-slate-300 cursor-pointer">Растаможен в КР</label>
            </div>
            <div className="flex items-center gap-3 bg-white/5 p-2 rounded-lg border border-white/5">
              <input type="checkbox" id="exchange" className="w-4 h-4 rounded bg-white/10 border-white/10 text-red-500 focus:ring-red-500 cursor-pointer" />
              <label htmlFor="exchange" className="text-[10px] uppercase tracking-[0.1em] font-black text-slate-300 cursor-pointer">Обмен (Бартер)</label>
            </div>
          </div>
          <button 
            onClick={handleSearch}
            className="w-full bg-red-600 text-white py-3.5 rounded-xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-900/40 group active:scale-[0.98]"
          >
            <Search size={18} className="group-hover:scale-110 transition-transform" />
            <span>Найти (12,450)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
