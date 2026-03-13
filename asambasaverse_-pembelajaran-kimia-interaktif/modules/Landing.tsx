
import React, { useState } from 'react';

export const LandingModule = ({ onStart }: { onStart: () => void }) => {
  const [view, setView] = useState<'hero' | 'guide'>('hero');

  const guides = [
    { icon: '🧪', title: 'Eksplorasi pH', desc: 'Lihat berbagai zat di sekitar kita dan ukur tingkat keasaman atau kebasaannya.' },
    { icon: '📚', title: 'Teori Asam-Basa', desc: 'Pelajari konsep Arrhenius, Bronsted-Lowry, hingga Lewis secara mendalam.' },
    { icon: '🌈', title: 'Indikator', desc: 'Visualisasikan perubahan warna lakmus dan indikator universal pada berbagai pH.' },
    { icon: '🤖', title: 'AI Lab', desc: 'Simulasikan titrasi dan reaksi netralisasi dengan bantuan asisten AI.' },
    { icon: '⚔️', title: 'Kuis Master', desc: 'Uji pemahamanmu tentang perhitungan pH dan konsep asam-basa.' },
    { icon: '🧠', title: 'Refleksi', desc: 'Tuliskan jurnal pembelajaranmu dan lihat ringkasan pencapaian.' }
  ];

  if (view === 'guide') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 animate-in fade-in slide-in-from-bottom-12 duration-1000 bg-gradient-to-br from-[#e0e7ff] via-[#f3e8ff] to-[#fce7f3]">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black mb-3 tracking-tighter text-indigo-900">Petunjuk Penggunaan</h2>
            <p className="font-black text-xs uppercase tracking-[0.2em] text-purple-600">6 Langkah Menguasai KimiaVerse</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {guides.map((g, i) => (
              <div 
                key={i} 
                className="p-6 rounded-3xl border-2 transition-all hover:-translate-y-1 group shadow-lg bg-white/70 backdrop-blur-md border-white hover:border-indigo-200"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform bg-indigo-50 shadow-inner border border-white">{g.icon}</div>
                <h4 className="text-lg font-black mb-2 text-slate-900">{g.title}</h4>
                <p className="font-bold leading-relaxed text-slate-600 text-xs">{g.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button 
              onClick={() => setView('hero')} 
              className="px-8 py-4 rounded-full font-black text-base border-2 transition-all bg-white/40 text-indigo-400 border-white hover:bg-white w-full md:w-auto"
            >
              ← Kembali
            </button>
            <button 
              onClick={onStart} 
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-black text-base shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 w-full md:w-auto"
            >
              Mulai Petualangan <span className="text-xl">🚀</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-6 bg-gradient-to-br from-[#eef2ff] via-[#f5f3ff] to-[#fdf2f8] text-slate-900">
      
      {/* Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div key={i} className="absolute rounded-full animate-float bg-gradient-to-br from-blue-200/20 to-red-200/20 shadow-inner" style={{
            width: Math.random() * 100 + 40 + 'px', height: Math.random() * 100 + 40 + 'px',
            left: Math.random() * 100 + '%', top: Math.random() * 100 + '%',
            animationDuration: (Math.random() * 15 + 10) + 's',
            animationDelay: (Math.random() * 5) + 's',
          }} />
        ))}
        {/* Floating Chemical Symbols */}
        <div className="absolute top-1/4 right-[10%] text-9xl font-black pointer-events-none select-none animate-pulse text-blue-400/5 rotate-12">H+</div>
        <div className="absolute bottom-1/4 left-[10%] text-8xl font-black -rotate-12 pointer-events-none select-none animate-pulse delay-1000 text-red-400/5">OH-</div>
      </div>

      <div className="relative z-10 text-center max-w-4xl animate-in fade-in duration-1000">
        
        {/* Modern Illustration Container */}
        <div className="relative w-full max-w-xs mx-auto h-[200px] md:h-[250px] mb-6 flex items-center justify-center">
            <div className="absolute w-40 h-40 md:w-56 md:h-56 rounded-full border-4 animate-spin-slow opacity-20 border-indigo-400"></div>
            <div className="absolute w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-dashed animate-spin-slow delay-500 opacity-10 border-fuchsia-400" style={{ animationDirection: 'reverse' }}></div>
            
            <div className="relative w-28 h-28 md:w-40 md:h-40 backdrop-blur-3xl rounded-3xl flex items-center justify-center text-5xl md:text-6xl shadow-2xl border-4 animate-float bg-white/70 border-white">
                👨‍🔬
                <div className="absolute -top-4 -right-3 md:-top-6 md:-right-4 text-2xl md:text-3xl animate-bounce">🧪</div>
                <div className="absolute -bottom-3 -left-4 md:-bottom-3 md:-left-6 text-xl md:text-2xl animate-float">🔬</div>
                <div className="absolute top-1/2 -right-6 md:-right-10 text-lg md:text-xl opacity-60">🫧</div>
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0">
                <div className="absolute top-10 left-10 w-4 h-4 bg-indigo-300 rounded-full blur-sm animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-3 h-3 bg-fuchsia-300 rounded-full blur-sm animate-pulse delay-700"></div>
            </div>
        </div>

        <div className="space-y-4 mb-8">
            <span className="px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.2em] bg-white/50 border border-indigo-100 text-indigo-600 shadow-sm backdrop-blur-sm">
                Platform Pendidikan Interaktif
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-tight transition-all duration-700">
              <span className="block transition-colors duration-500 text-indigo-900">Menjelajah Dunia</span>
              <span className="block italic transition-colors duration-500 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-red-600">Asam & Basa</span>
            </h1>
        </div>

        <p className="text-base md:text-lg mb-10 font-bold max-w-2xl mx-auto leading-relaxed text-slate-600/80 px-4">
          Pahami keseimbangan pH di sekitar kita. Dari asam lambung yang kuat hingga sabun yang lembut, pelajari sifat kimia zat melalui visualisasi interaktif.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center px-4">
           <button 
             onClick={() => setView('guide')} 
             className="w-full md:w-auto px-8 py-4 rounded-full font-black text-base md:text-lg shadow-xl hover:-translate-y-1 transition-all active:scale-95 group flex items-center justify-center gap-3 bg-indigo-600 text-white hover:bg-indigo-700"
           >
             Lihat Petunjuk <span className="text-xl transition-transform group-hover:scale-125">📖</span>
           </button>
           <button 
             onClick={onStart}
             className="w-full md:w-auto px-8 py-4 rounded-full font-black text-base md:text-lg border-2 transition-all hover:-translate-y-1 bg-white/60 text-indigo-600 border-indigo-100 hover:bg-white hover:border-indigo-200 shadow-lg shadow-indigo-100/50"
           >
             Langsung Mulai
           </button>
        </div>
        
        <div className="mt-16 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse text-indigo-300">
           Gunakan Mouse atau Sentuhan untuk Berinteraksi
        </div>
      </div>
    </div>
  );
};
