
import React, { useState, useMemo, useEffect } from 'react';
import { ChemicalSubstance } from '../types';
import { SUBSTANCES } from '../data/substances';
import { SubstanceDetail } from '../components/UI';

export const ExplorationModule = ({ onBack, onNext }: { onBack: () => void, onNext: () => void }) => {
  const [showIntro, setShowIntro] = useState(true);
  const [activeTab, setActiveTab] = useState<'Scale' | 'Indicators'>('Scale');
  const [selectedSubstance, setSelectedSubstance] = useState<ChemicalSubstance | null>(null);
  const [selectedIndicator, setSelectedIndicator] = useState<string>('Universal');

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [activeTab, showIntro]);

  const indicators = {
    'Universal': {
      name: 'Indikator Universal',
      getColor: (ph: number) => {
        if (ph <= 3) return '#ef4444'; // Red
        if (ph <= 5) return '#f97316'; // Orange
        if (ph <= 6) return '#eab308'; // Yellow
        if (ph <= 7.5) return '#22c55e'; // Green
        if (ph <= 9) return '#06b6d4'; // Cyan
        if (ph <= 11) return '#3b82f6'; // Blue
        return '#a855f7'; // Purple
      }
    },
    'Lakmus': {
      name: 'Kertas Lakmus',
      getColor: (ph: number) => {
        return ph < 7 ? '#ef4444' : '#3b82f6';
      }
    },
    'PP': {
      name: 'Fenolftalein (PP)',
      getColor: (ph: number) => {
        return ph >= 8.3 ? '#f472b6' : '#f1f5f9'; // Pink if base, colorless otherwise
      }
    },
    'BTB': {
      name: 'Bromtimol Biru (BTB)',
      getColor: (ph: number) => {
        if (ph < 6.0) return '#eab308'; // Yellow
        if (ph <= 7.6) return '#22c55e'; // Green
        return '#3b82f6'; // Blue
      }
    },
    'MO': {
      name: 'Metil Jingga (MO)',
      getColor: (ph: number) => {
        if (ph < 3.1) return '#ef4444'; // Red
        if (ph <= 4.4) return '#f97316'; // Orange
        return '#eab308'; // Yellow
      }
    }
  };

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

  if (showIntro) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-red-900 flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-1000">
        <div className="max-w-4xl text-center">
          <div className="mb-8 inline-block p-6 bg-white/10 backdrop-blur-3xl rounded-3xl border border-white/20 shadow-2xl animate-float">
            <span className="text-5xl md:text-6xl">🌈</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter text-white">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-red-400">Eksplorasi</span>
            Skala pH
          </h1>
          <p className="text-base md:text-xl font-bold text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto px-4">
            Visualisasikan derajat keasaman berbagai zat di sekitar kita dan pelajari bagaimana indikator mendeteksi perubahan pH.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center px-4">
            <button onClick={onBack} className="w-full md:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full font-black text-base text-white transition-all backdrop-blur-lg">← Kembali ke Teori</button>
            <button onClick={() => setShowIntro(false)} className="w-full md:w-auto px-8 py-4 bg-white text-blue-900 rounded-full font-black text-base shadow-xl hover:-translate-y-1 transition-all">Mulai Eksplorasi ▶</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20 px-4 md:px-6 animate-in fade-in duration-700">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-10 relative">
        
        {/* Header Navigation */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-10 gap-6 border-b-2 border-slate-50 pb-8 text-center lg:text-left">
            <div className="flex flex-col lg:flex-row items-center gap-4">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-blue-200 text-white font-black">03</div>
                <div>
                   <h2 className="text-2xl md:text-4xl font-black text-slate-800 tracking-tighter">Eksplorasi pH & Indikator</h2>
                   <p className="text-slate-400 font-bold text-sm mt-1">Visualisasi Derajat Keasaman dan Perubahan Warna</p>
                </div>
            </div>
            
            <div className="flex flex-col sm:flex-row bg-slate-100 p-2 rounded-2xl border border-slate-200 shadow-inner w-full lg:w-auto">
                <button 
                  onClick={() => setActiveTab('Scale')}
                  className={`flex-1 flex justify-center items-center gap-2 px-6 py-3 rounded-xl font-black text-sm transition-all ${activeTab === 'Scale' ? 'bg-blue-600 text-white shadow-md -translate-y-0.5' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  <span className="text-lg">📏</span> Skala pH
                </button>
                <button 
                  onClick={() => setActiveTab('Indicators')}
                  className={`flex-1 flex justify-center items-center gap-2 px-6 py-3 rounded-xl font-black text-sm transition-all ${activeTab === 'Indicators' ? 'bg-blue-600 text-white shadow-md -translate-y-0.5' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  <span className="text-lg">🧪</span> Indikator
                </button>
            </div>
        </div>

        {activeTab === 'Scale' ? (
          <div className="animate-in fade-in slide-in-from-bottom-4">
            <div className="mb-12 text-center">
              <h3 className="text-3xl font-black text-slate-800 mb-2">The pH Scale</h3>
              <p className="text-slate-500 font-bold">Klik pada ikon zat untuk melihat detail informasi.</p>
            </div>

            <div className="relative pt-10 pb-10 px-2 md:px-4 max-w-5xl mx-auto overflow-x-auto custom-scrollbar">
              <div className="min-w-[800px] flex flex-col">
                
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
                        onClick={() => setSelectedSubstance(sub)}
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

            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="p-8 bg-red-50 rounded-[40px] border-2 border-red-100">
                  <h4 className="text-red-900 font-black mb-2 flex items-center gap-2">
                    <span className="w-8 h-8 bg-red-500 text-white rounded-lg flex items-center justify-center text-xs">A</span>
                    Asam (pH &lt; 7)
                  </h4>
                  <p className="text-sm font-bold text-slate-600 italic">Semakin ke kiri (mendekati 0), sifat asam semakin kuat karena konsentrasi H+ semakin tinggi.</p>
               </div>
               <div className="p-8 bg-green-50 rounded-[40px] border-2 border-green-100">
                  <h4 className="text-green-900 font-black mb-2 flex items-center gap-2">
                    <span className="w-8 h-8 bg-green-500 text-white rounded-lg flex items-center justify-center text-xs">N</span>
                    Netral (pH = 7)
                  </h4>
                  <p className="text-sm font-bold text-slate-600 italic">Kondisi seimbang di mana konsentrasi ion H+ sama dengan ion OH-.</p>
               </div>
               <div className="p-8 bg-blue-50 rounded-[40px] border-2 border-blue-100">
                  <h4 className="text-blue-900 font-black mb-2 flex items-center gap-2">
                    <span className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center text-xs">B</span>
                    Basa (pH &gt; 7)
                  </h4>
                  <p className="text-sm font-bold text-slate-600 italic">Semakin ke kanan (mendekati 14), sifat basa semakin kuat karena konsentrasi OH- semakin tinggi.</p>
               </div>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-right-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-800 mb-4">Laboratorium Indikator</h3>
                  <p className="text-slate-500 font-bold leading-relaxed">Pilih indikator dan lihat bagaimana warnanya berubah pada berbagai tingkat pH.</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {Object.entries(indicators).map(([key, data]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedIndicator(key)}
                      className={`p-4 rounded-2xl font-black text-xs transition-all border-2 flex flex-col items-center gap-3
                        ${selectedIndicator === key 
                          ? 'bg-blue-600 border-blue-600 text-white shadow-lg' 
                          : 'bg-white border-slate-100 text-slate-500 hover:border-blue-200'}`}
                    >
                      <div className="w-10 h-10 rounded-full border-2 border-white/20" style={{ backgroundColor: indicators[key as keyof typeof indicators].getColor(7) }}></div>
                      {data.name}
                    </button>
                  ))}
                </div>

                <div className="bg-slate-900 rounded-[40px] p-8 text-white shadow-2xl">
                   <h4 className="text-lg font-black mb-4 flex items-center gap-3">
                      <span className="text-2xl">💡</span> Info Indikator
                   </h4>
                   <p className="text-slate-300 font-bold leading-relaxed italic">
                      {selectedIndicator === 'Universal' && "Indikator universal memberikan spektrum warna yang luas, memungkinkan kita memperkirakan nilai pH secara visual dari 0 hingga 14."}
                      {selectedIndicator === 'Lakmus' && "Lakmus adalah indikator klasik. Berwarna merah di lingkungan asam dan biru di lingkungan basa. Sangat praktis untuk tes cepat."}
                      {selectedIndicator === 'PP' && "Fenolftalein sangat populer untuk titrasi. Ia tetap tak berwarna hingga pH mencapai sekitar 8.3, lalu berubah menjadi merah muda intens."}
                      {selectedIndicator === 'BTB' && "Bromtimol Biru memiliki rentang transisi di sekitar pH netral (6.0 - 7.6), berubah dari kuning ke biru melalui warna hijau."}
                      {selectedIndicator === 'MO' && "Metil Jingga bekerja pada rentang pH rendah (asam), berubah warna dari merah ke kuning pada pH 3.1 - 4.4."}
                   </p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-[48px] p-8 border-4 border-white shadow-inner flex flex-col items-center">
                 <h4 className="text-xl font-black text-slate-800 mb-8">Spektrum Warna: {indicators[selectedIndicator as keyof typeof indicators].name}</h4>
                 
                 <div className="w-full space-y-4">
                    {Array.from({length: 15}).map((_, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <span className="w-8 font-black text-slate-400 text-xs text-right">pH {i}</span>
                        <div className="flex-1 h-8 rounded-xl shadow-sm border border-white transition-colors duration-500" style={{ backgroundColor: indicators[selectedIndicator as keyof typeof indicators].getColor(i) }}></div>
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                          {i < 7 ? 'Asam' : i > 7 ? 'Basa' : 'Netral'}
                        </span>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-10 border-t-2 border-slate-50 mt-10">
            <button onClick={onBack} className="w-full md:w-auto px-8 py-4 bg-slate-50 text-slate-400 rounded-full font-black text-base hover:bg-slate-100 transition-all shadow-sm border border-slate-200">← Kembali ke Teori</button>
            <button onClick={onNext} className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-red-600 text-white rounded-full font-black text-base shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group">
                Uji Pemahaman (Quiz) <span className="text-xl group-hover:translate-x-2 transition-transform">▶</span>
            </button>
        </div>
      </div>
      {selectedSubstance && <SubstanceDetail substance={selectedSubstance} onClose={() => setSelectedSubstance(null)} />}
    </div>
  );
};
