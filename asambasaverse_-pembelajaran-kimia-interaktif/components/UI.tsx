
import React from 'react';
import { AppRoute, ChemicalSubstance } from '../types';

export const Header = ({ onNavigate }: { onNavigate: (r: AppRoute) => void }) => (
  <header className="fixed top-0 left-0 right-0 h-[60px] md:h-[64px] flex items-center justify-between px-4 md:px-8 shadow-lg z-50 bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 border-b border-white/20">
    <div className="flex items-center gap-3 md:gap-4 cursor-pointer group shrink-0" onClick={() => onNavigate(AppRoute.LANDING)}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xl border-2 shadow-lg group-hover:scale-110 transition-transform bg-white text-blue-600 border-blue-100">AB</div>
      <div className="flex flex-col">
        <span className="font-black text-base md:text-lg leading-none tracking-tight text-white">AsamBasaVerse</span>
        <span className="text-[9px] md:text-[10px] mt-1 uppercase tracking-[0.1em] font-bold text-white/80 hidden sm:block">Eksplorasi pH & Keseimbangan Kimia</span>
      </div>
    </div>
    
    <div className="absolute left-1/2 -translate-x-1/2 hidden lg:block">
      <div className="font-black text-[10px] uppercase tracking-[0.4em] text-white/80 hover:text-white hover:scale-110 transition-all duration-300 cursor-default select-none drop-shadow-sm">
        Pusat Eksplorasi Sains Digital
      </div>
    </div>
    
    <div className="flex items-center gap-4 shrink-0">
      <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl overflow-hidden border-2 shadow-xl border-white/40 bg-white/20 backdrop-blur-sm">
         <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi3M3tDIWmBpZN9cLgdFbLBWxIV4y3U7wC167ntFhaBtk12wwdP8HQSaMcLj2JOCvi1JH4NDQ_ZAS06W7ORJ7C0y6zdFHUIsUf7xSfoLv3Y7YgLcswtsTfN2_iPjXagTK9oeYDp9y68iLulz1MeBg6Zi9_eRyzZ6Kut5Tez9GtgXAipsJGt5-hJxv27MQh7/w100-h100/profile.jpeg" alt="Profile" className="w-full h-full object-cover" />
      </div>
    </div>
  </header>
);

export const FloatingSidebar = ({ onNavigate, currentRoute }: { onNavigate: (r: AppRoute) => void, currentRoute: AppRoute }) => {
  const menuItems = [
    { icon: '🏠', label: 'Beranda', route: AppRoute.LANDING, color: 'text-orange-500' },
    { icon: '🔎', label: 'Eksplorasi pH', route: AppRoute.MODULE1, color: 'text-blue-500' },
    { icon: '📚', label: 'Teori', route: AppRoute.THEORY, color: 'text-green-500' },
    { icon: '🌈', label: 'Indikator', route: AppRoute.EXPLORATION, color: 'text-purple-500' },
    { icon: '🧪', label: 'Titrasi', route: AppRoute.REACTIVITY, color: 'text-rose-500' },
    { icon: '🏆', label: 'Quiz', route: AppRoute.QUIZ, color: 'text-amber-500' },
    { icon: '🧠', label: 'Refleksi', route: AppRoute.REFLEKSI, color: 'text-emerald-500' },
    { icon: '🤖', label: 'AI Lab', route: AppRoute.AILAB, color: 'text-indigo-500' },
  ];

  return (
    <div className="fixed right-2 md:right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-[60]">
      {menuItems.map((item, i) => (
        <div key={i} className="group relative flex items-center justify-end">
          <div className="absolute right-10 md:right-12 px-3 py-1.5 text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap shadow-xl transform translate-x-2 group-hover:translate-x-0 border bg-white/90 backdrop-blur-md text-slate-900 border-indigo-100">
            {item.label}
            <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 rotate-45 bg-white/90 border-r border-t border-indigo-100"></div>
          </div>
          <button 
            onClick={() => onNavigate(item.route)}
            className={`w-9 h-9 md:w-11 md:h-11 rounded-xl shadow-lg flex items-center justify-center text-base md:text-lg transition-all border backdrop-blur-sm
              ${currentRoute === item.route 
                ? 'bg-white border-indigo-400 ring-2 ring-white ring-offset-1 ring-offset-purple-200 scale-110' 
                : 'bg-white/80 border-white hover:bg-white hover:scale-110 hover:shadow-2xl'}`}
          >
            <span className={item.color}>{item.icon}</span>
          </button>
        </div>
      ))}
    </div>
  );
};

export const SubstanceDetail = ({ substance, onClose }: { substance: ChemicalSubstance, onClose: () => void }) => (
  <div className="fixed inset-0 bg-blue-900/40 backdrop-blur-xl z-[100] flex items-center justify-center p-4 md:p-6 animate-in fade-in" onClick={onClose}>
    <div className="bg-white/95 text-slate-900 border-blue-100 w-full max-w-[90%] md:max-w-[450px] rounded-3xl shadow-[0_32px_120px_rgba(59,130,246,0.2)] border-2 overflow-hidden relative animate-in zoom-in-95 max-h-[90vh] overflow-y-auto custom-scrollbar" onClick={e => e.stopPropagation()}>
       <div className="p-6 md:p-8 pb-0 flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-black text-blue-900">Detail Zat</h2>
          <button onClick={onClose} className="w-10 h-10 rounded-xl flex items-center justify-center transition-all bg-blue-50 text-blue-400 hover:bg-blue-100">
            <i className="fas fa-times text-base"></i>
          </button>
       </div>
       <div className="p-6 md:p-8">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-white rounded-3xl p-6 md:p-8 flex flex-col sm:flex-row gap-6 items-center mb-6 md:mb-8 border-2 shadow-inner">
             <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl shadow-xl flex items-center justify-center text-4xl md:text-5xl font-black shrink-0 border-4 bg-white border-white" style={{ color: substance.color }}>
                {substance.ph}
             </div>
             <div className="flex flex-col text-center sm:text-left">
                <h3 className="text-2xl md:text-3xl font-black mb-1 text-slate-900">{substance.name}</h3>
                <p className="font-black uppercase tracking-[0.2em] text-[10px] mb-3" style={{ color: substance.color }}>
                  {substance.type.replace('-', ' ')}
                </p>
                <p className="text-xs md:text-sm leading-relaxed font-bold italic opacity-80 text-slate-500">
                  {substance.desc}
                </p>
             </div>
          </div>
          <div className="px-2 md:px-4 space-y-4 mb-8">
             <div className="flex items-center justify-between sm:justify-start gap-4">
                <span className="font-black text-lg md:text-xl text-slate-700">Rumus Kimia:</span>
                <span className="text-blue-600 font-black text-2xl md:text-3xl">
                  {substance.formula === 'Buffer' ? substance.formula : substance.formula.split(/(\d+)/).map((part, i) => 
                    /^\d+$/.test(part) ? <sub key={i}>{part}</sub> : part
                  )}
                </span>
             </div>
             <div className="flex flex-col gap-3 font-bold text-xs text-slate-400">
                <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full border border-slate-100 w-full">
                   <span className="w-2 h-2 rounded-full" style={{ backgroundColor: substance.color }}></span>
                   <span>Kegunaan: {substance.usage}</span>
                </div>
             </div>
          </div>
          <button 
            onClick={onClose} 
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-black text-lg md:text-xl shadow-xl hover:-translate-y-1 hover:shadow-blue-200 transition-all active:scale-95"
          >
            Tutup
          </button>
       </div>
    </div>
  </div>
);
