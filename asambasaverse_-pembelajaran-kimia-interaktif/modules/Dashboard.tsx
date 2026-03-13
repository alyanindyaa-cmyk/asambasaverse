
import React, { useState, useEffect } from 'react';
import { ChemicalSubstance } from '../types';
import { SUBSTANCES } from '../data/substances';
import { SubstanceDetail } from '../components/UI';

export const DashboardModule = ({ onNext, onAILab }: { onNext: () => void, onAILab?: () => void }) => {
  const [view, setView] = useState<'intro' | 'main'>('intro');
  const [selectedSub, setSelectedSub] = useState<ChemicalSubstance | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (view === 'main') {
      const timer = setTimeout(() => setIsVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, [view]);
  
  const typeColors: Record<string, { color: string, label: string }> = {
    'strong-acid': { color: '#ef4444', label: 'Asam Kuat' },
    'weak-acid': { color: '#fb923c', label: 'Asam Lemah' },
    'neutral': { color: '#10b981', label: 'Netral' },
    'weak-base': { color: '#60a5fa', label: 'Basa Lemah' },
    'strong-base': { color: '#1e40af', label: 'Basa Kuat' }
  };

  const goals = [
    { icon: '🧪', title: 'Memahami Konsep pH', bg: 'bg-[#ffdfe4]', detail: 'Menjelaskan derajat keasaman dan kebasaan suatu zat.' },
    { icon: '📚', title: 'Teori Asam Basa', bg: 'bg-[#d2edff]', detail: 'Mempelajari teori Arrhenius, Bronsted-Lowry, dan Lewis.' },
    { icon: '🌈', title: 'Indikator Warna', bg: 'bg-[#d7f3e1]', detail: 'Mengenal berbagai indikator alami dan buatan.' },
    { icon: '⚖️', title: 'Keseimbangan Ion', bg: 'bg-[#fef9c3]', detail: 'Memahami ionisasi air dan tetapan kesetimbangan.' },
    { icon: '💧', title: 'Reaksi Netralisasi', bg: 'bg-[#f5f3ff]', detail: 'Mempelajari pembentukan garam dari asam dan basa.' },
    { icon: '📊', title: 'Titrasi Asam Basa', bg: 'bg-[#fff7ed]', detail: 'Teknik menentukan konsentrasi larutan.' }
  ];

  const getIconForSubstance = (name: string) => {
    switch (name) {
      case 'Baterai': return '🔋';
      case 'Asam Lambung': return '💊';
      case 'Lemon': return '🍋';
      case 'Cuka': return '🍶';
      case 'Tomat': return '🍅';
      case 'Kopi Hitam': return '☕';
      case 'Susu': return '🥛';
      case 'Air Murni': return '💧';
      case 'Darah Manusia': return '🩸';
      case 'Baking Soda': return '🧂';
      case 'Obat Maag': return '💊';
      case 'Amonia': return '🧪';
      case 'Air Sabun': return '🧼';
      case 'Pemutih Pakaian': return '🧴';
      case 'Pembersih Saluran': return '🪠';
      default: return '🧪';
    }
  };

  if (view === 'intro') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-50">
        <div className="absolute inset-0 opacity-20 overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] md:w-[1000px] md:h-[1000px] border-[10px] md:border-[20px] rounded-full animate-spin-slow border-blue-500/5" style={{ animationDuration: '30s' }}></div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] md:w-[800px] md:h-[800px] border-[8px] md:border-[15px] rounded-full animate-spin-slow border-red-500/5" style={{ animationDirection: 'reverse', animationDuration: '20s' }}></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl animate-in fade-in zoom-in-95 duration-1000 px-4">
           <div className="mb-8 inline-block relative">
              <div className="absolute inset-0 bg-blue-500 blur-[50px] opacity-40 animate-pulse"></div>
              <div className="relative w-24 h-24 backdrop-blur-3xl rounded-3xl border-2 flex items-center justify-center text-5xl shadow-2xl animate-float bg-white border-blue-100">
                 🧪
              </div>
           </div>
           <div className="space-y-4">
              <h4 className="text-blue-400 font-black uppercase tracking-[0.4em] text-[10px]">Laboratorium Virtual</h4>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-tight mb-6">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-red-400 italic">Eksplorasi Asam & Basa</span>
              </h1>
              <p className="text-base md:text-lg font-bold max-w-2xl mx-auto leading-relaxed mb-10 text-slate-600">
                Mulai perjalananmu memahami keseimbangan ionik dan kekuatan zat kimia melalui skala pH interaktif.
              </p>
              <div className="flex justify-center gap-4">
                 <button 
                   onClick={() => setView('main')}
                   className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-red-600 text-white rounded-full font-black text-lg shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all active:scale-95 group flex items-center justify-center gap-3"
                 >
                   Inisialisasi Materi
                   <span className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center group-hover:translate-x-2 transition-transform">
                      <i className="fas fa-flask text-sm"></i>
                   </span>
                 </button>
              </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pt-24 pb-16 px-4 md:px-6 transition-all duration-1000 bg-[#f1f5f9] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_2.2fr] gap-6 max-w-7xl mx-auto items-stretch">
        
        {/* Sidebar Info & Goals */}
        <div className="rounded-3xl p-6 shadow-xl flex flex-col border overflow-hidden relative bg-white border-slate-100">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-50 rounded-full blur-[60px] -mr-24 -mt-24 opacity-50"></div>
          
          <div className="relative z-10">
            <h1 className="text-2xl md:text-3xl font-black leading-tight mb-6 tracking-tighter text-[#0f172a]">Eksplorasi Skala pH & Zat</h1>
            
            <div className="mt-4 p-5 rounded-3xl border-2 shadow-lg mb-8 relative overflow-hidden group bg-blue-900 border-white">
               <div className="absolute top-0 right-0 p-4 text-white/5 text-5xl font-black select-none pointer-events-none group-hover:scale-110 transition-transform italic">pH</div>
               <div className="flex flex-col gap-3 relative z-10">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center text-lg shadow-inner animate-pulse">💡</div>
                     <span className="text-blue-300 font-black uppercase tracking-[0.2em] text-[9px]">Tahukah Kamu?</span>
                  </div>
                  <p className="text-blue-50 font-bold text-xs leading-relaxed italic">
                    "Istilah pH berasal dari kata 'potential of Hydrogen'. Skala ini bersifat logaritmik, artinya setiap perubahan satu unit pH mewakili perubahan sepuluh kali lipat dalam konsentrasi ion hidrogen."
                  </p>
                  <div className="h-1 w-24 bg-gradient-to-r from-blue-400 via-red-400 to-transparent rounded-full"></div>
               </div>
            </div>
            
            <div className="mb-6">
              <h2 className="text-lg font-black mb-6 flex items-center gap-3 text-slate-800">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-md shadow-blue-200">
                  <i className="fas fa-check text-xs"></i>
                </span>
                Misi Pembelajaranmu
              </h2>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {goals.map((goal, i) => (
                  <div 
                    key={i} 
                    style={{ transitionDelay: `${i * 100}ms` }}
                    className={`group relative ${goal.bg} p-4 rounded-2xl flex flex-col justify-center min-h-[100px] border border-white cursor-help transition-all hover:scale-105 hover:shadow-md ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  >
                    <div className="flex flex-col gap-2">
                      <span className="text-2xl">{goal.icon}</span>
                      <div className="font-black text-slate-800 text-[11px] leading-tight pr-1">{goal.title}</div>
                    </div>
                    <div className="absolute inset-0 bg-slate-900/95 text-white p-4 rounded-2xl flex items-center justify-center text-center text-[10px] font-bold leading-relaxed opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-10">
                      {goal.detail}
                    </div>
                  </div>
                ))}
              </div>

              <div className="w-full p-6 rounded-3xl border shadow-md text-center animate-in fade-in slide-in-from-bottom duration-1000 delay-500 bg-gradient-to-br from-blue-50 to-white border-white">
                <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] mb-4">Inspirasi Sains Hari Ini</p>
                <p className="font-black text-sm italic leading-relaxed text-blue-900/70 mb-6">
                  "Keseimbangan adalah kunci kehidupan, begitu pula dalam kimia. Asam dan basa yang saling menetralkan mengajarkan kita tentang harmoni dalam perbedaan."
                </p>
                {onAILab && (
                  <button 
                    onClick={onAILab}
                    className="w-full py-4 bg-gradient-to-r from-blue-500 to-red-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    <span className="text-lg">🤖</span> Buka AI Lab
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Area Utama: Skala pH */}
        <div className="rounded-3xl p-6 md:p-8 shadow-xl border flex flex-col items-center relative overflow-hidden bg-white border-slate-100">
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 rounded-full blur-[80px] -ml-32 -mb-32 opacity-40"></div>
          
          <div className="text-center mb-6 relative z-10">
            <h3 className="text-xl md:text-2xl font-black mb-3 tracking-tighter text-slate-800">Visualisasi Skala pH</h3>
            <div className="flex flex-wrap justify-center items-center gap-2">
               <span className="px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] rounded-full border shadow-sm bg-red-50 text-red-500 border-red-100">Asam (0-6)</span>
               <span className="px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] rounded-full border shadow-sm bg-emerald-50 text-emerald-500 border-emerald-100">Netral (7)</span>
               <span className="px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] rounded-full border shadow-sm bg-blue-50 text-blue-500 border-blue-100">Basa (8-14)</span>
            </div>
          </div>

          <div className="w-full p-4 rounded-3xl mb-6 relative z-10 bg-white shadow-sm border border-slate-100">
             <div className="w-full overflow-x-auto custom-scrollbar pb-6">
              <div className="min-w-[800px] flex flex-col px-2 pt-10">
                
                {/* Substances Markers Above */}
                <div className="relative h-48 w-full">
                  {SUBSTANCES.map((sub, index) => {
                    const isHigh = index % 2 === 0;
                    const lineLength = isHigh ? 'h-24' : 'h-10';
                    
                    return (
                      <div 
                        key={`marker-${sub.id}`}
                        className="absolute bottom-0 flex flex-col items-center cursor-pointer group hover:z-50"
                        style={{ 
                          left: `${(index / 15) * 100 + (100 / 15 / 2)}%`,
                          transform: 'translateX(-50%)'
                        }}
                        onClick={() => setSelectedSub(sub)}
                      >
                        {/* Label above circle */}
                        <div className="text-[11px] md:text-xs font-bold text-slate-700 mb-2 text-center leading-tight w-16 md:w-20">
                          {sub.name}
                        </div>

                        {/* Circle with Icon */}
                        <div 
                          className="w-12 h-12 md:w-14 md:h-14 rounded-full shadow-md flex items-center justify-center transition-transform group-hover:scale-110 relative z-10"
                          style={{ backgroundColor: sub.color }}
                        >
                          <span className="text-xl md:text-2xl drop-shadow-md">{getIconForSubstance(sub.name)}</span>
                        </div>
                        
                        {/* Connecting Line */}
                        <div 
                          className={`w-0.5 md:w-1 ${lineLength} transition-all`}
                          style={{ backgroundColor: sub.color }}
                        ></div>
                      </div>
                    );
                  })}
                </div>

                {/* The Scale Bar */}
                <div className="flex w-full h-14 md:h-16 rounded-md overflow-hidden shadow-sm border border-slate-200">
                  {SUBSTANCES.map((sub) => (
                    <div 
                      key={`scale-${sub.ph}`} 
                      className="flex-1 flex items-center justify-center text-white font-bold text-2xl md:text-3xl"
                      style={{ backgroundColor: sub.color }}
                    >
                      {sub.ph}
                    </div>
                  ))}
                </div>

                {/* Labels Below */}
                <div className="relative mt-4">
                  <div className="border-t-2 border-slate-800 relative">
                    <div className="absolute left-0 top-[-8px] w-0.5 h-4 bg-slate-800"></div>
                    <div className="absolute right-0 top-[-8px] w-0.5 h-4 bg-slate-800"></div>
                  </div>
                  <div className="flex justify-between text-slate-800 font-black uppercase tracking-widest text-sm md:text-base mt-3">
                    <div className="flex-1 text-left pl-2">Acidic</div>
                    <div className="flex-1 text-center">Neutral</div>
                    <div className="flex-1 text-right pr-2">Alkaline</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full p-6 rounded-3xl border shadow-sm relative z-10 bg-slate-50 border-white">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 text-center">Klasifikasi Zat</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-3 gap-x-4">
              {Object.entries(typeColors).map(([key, value]) => (
                <div key={key} className="flex items-center gap-2 group">
                  <div className="w-4 h-4 rounded shadow-sm border border-white transition-transform group-hover:scale-110" style={{ backgroundColor: value.color }}></div>
                  <span className="text-[9px] font-black uppercase tracking-tight text-slate-600">{value.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-8 flex flex-col items-center gap-6 relative z-10 w-full max-w-xl">
             <div className="flex items-center gap-3 px-6 py-3 rounded-2xl border bg-blue-50/50 border-blue-100/50">
                <span className="text-xl animate-bounce">🖱️</span>
                <p className="text-blue-600 font-black text-[10px] uppercase tracking-widest">Klik Zat untuk Detail</p>
             </div>
             
             <div className="w-full relative z-10">
                <button 
                  onClick={onNext} 
                  className="group w-full py-4 bg-gradient-to-r from-blue-600 to-red-600 text-white rounded-full font-black text-lg shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3"
                >
                  Lanjut ke Modul Teori
                  <span className="bg-white/20 w-8 h-8 rounded-xl flex items-center justify-center group-hover:translate-x-2 transition-transform">
                    <i className="fas fa-arrow-right text-xs"></i>
                  </span>
                </button>
             </div>
          </div>
        </div>
      </div>

      {selectedSub && <SubstanceDetail substance={selectedSub} onClose={() => setSelectedSub(null)} />}
    </div>
  );
};
