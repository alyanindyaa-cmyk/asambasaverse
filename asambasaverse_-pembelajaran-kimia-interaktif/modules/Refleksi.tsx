
import React, { useState } from 'react';

export const RefleksiModule = ({ score, onBack, onFinish }: { score: number, onBack: () => void, onFinish: () => void }) => {
  const [phase, setPhase] = useState<'intro' | 'form' | 'summary'>('intro');
  const [reflection, setReflection] = useState("");

  if (phase === 'intro') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-1000 overflow-hidden relative bg-gradient-to-br from-emerald-50 to-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/3 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-emerald-500 rounded-full blur-[80px] md:blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-indigo-500 rounded-full blur-[80px] md:blur-[120px] animate-pulse"></div>
        </div>
        <div className="max-w-4xl text-center relative z-10 px-4">
          <div className="mb-8 inline-flex items-center justify-center w-24 h-24 backdrop-blur-3xl rounded-3xl border shadow-2xl animate-float bg-white border-emerald-100">
            <span className="text-5xl md:text-6xl">🧠</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter text-[#1e293b]">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">Refleksi Diri</span>
          </h1>
          <p className="text-lg md:text-xl font-bold mb-10 leading-relaxed max-w-3xl mx-auto text-slate-600">Mari sejenak menengok apa yang telah kamu pelajari hari ini.</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button onClick={onBack} className="w-full md:w-auto px-8 py-4 border rounded-full font-black text-base transition-all backdrop-blur-lg bg-white text-slate-400 border-slate-200 hover:bg-slate-50">← Kembali ke Kuis</button>
            <button onClick={() => setPhase('form')} className="w-full md:w-auto px-8 py-4 bg-emerald-600 text-white rounded-full font-black text-base shadow-2xl hover:-translate-y-1 transition-all">Mulai Refleksi ▶</button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'form') {
    return (
      <div className="min-h-screen pt-24 pb-20 px-4 md:px-12 animate-in fade-in transition-colors duration-500 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-3xl shadow-2xl p-6 md:p-12 border-2 relative overflow-hidden bg-white border-slate-50">
             <div className="absolute top-0 right-0 w-40 h-40 md:w-64 md:h-64 bg-emerald-50 rounded-full -mt-20 -mr-20 md:-mt-32 md:-mr-32 blur-2xl md:blur-3xl opacity-40"></div>
             
             <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tighter text-[#1e293b]">Jurnal Pembelajaran</h2>
             <p className="text-base md:text-lg font-bold mb-10 text-slate-400">Bagikan pemikiranmu tentang eksplorasi di KimiaVerse.</p>
             
             <div className="space-y-8 mb-10">
                <div>
                   <h4 className="text-lg md:text-xl font-black mb-4 flex items-start md:items-center gap-3 text-slate-800">
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs bg-emerald-100 text-emerald-600 shrink-0 mt-1 md:mt-0">01</span>
                      <span>Apa satu hal paling menarik yang baru kamu ketahui?</span>
                   </h4>
                   <textarea 
                      value={reflection}
                      onChange={(e) => setReflection(e.target.value)}
                      placeholder="Tuliskan di sini..."
                      className="w-full p-6 rounded-2xl border-2 shadow-inner font-bold text-base md:text-lg outline-none transition-all h-48 md:h-64 resize-none bg-slate-50 border-white text-slate-800 focus:border-emerald-500"
                   />
                </div>
             </div>

             <button 
                onClick={() => setPhase('summary')}
                disabled={!reflection}
                className={`w-full py-4 rounded-full font-black text-lg transition-all shadow-xl 
                  ${!reflection ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'bg-emerald-600 text-white hover:-translate-y-1'}`}
             >
                Simpan & Lihat Ringkasan
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 flex flex-col items-center px-4 animate-in zoom-in-95 transition-colors duration-500 bg-[#f8fafc] pb-20">
      <div className="max-w-4xl w-full rounded-3xl shadow-2xl p-8 md:p-16 text-center border-2 relative overflow-hidden bg-white border-slate-50">
         <div className="absolute top-0 right-0 w-40 h-40 md:w-80 md:h-80 bg-emerald-50 rounded-full -mt-20 -mr-20 md:-mt-40 md:-mr-40 blur-[50px] md:blur-[100px] opacity-60"></div>
         <div className="absolute bottom-0 left-0 w-40 h-40 md:w-80 md:h-80 bg-indigo-50 rounded-full -mb-20 -ml-20 md:-mb-40 md:-ml-40 blur-[50px] md:blur-[100px] opacity-60"></div>

         <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-3xl md:text-4xl mx-auto mb-6 animate-bounce bg-emerald-100 relative z-10">🏆</div>
         <h2 className="text-4xl md:text-5xl font-black mb-2 tracking-tighter text-[#1e293b] relative z-10">Misi Berhasil!</h2>
         <p className="text-slate-400 font-bold text-xs md:text-base mb-10 uppercase tracking-[0.2em] relative z-10">Ringkasan Capaian Belajar</p>
         
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 relative z-10">
            <div className="p-8 rounded-3xl border-2 shadow-xl bg-indigo-50 border-white">
               <span className="text-[10px] md:text-xs font-black text-indigo-400 uppercase tracking-widest block mb-2">Skor Kuis</span>
               <div className="text-5xl md:text-6xl font-black tabular-nums text-indigo-600">{score}</div>
            </div>
            <div className="p-8 rounded-3xl border-2 shadow-xl bg-emerald-50 border-white">
               <span className="text-[10px] md:text-xs font-black text-emerald-400 uppercase tracking-widest block mb-2">Level Selesai</span>
               <div className="text-5xl md:text-6xl font-black text-emerald-600">06</div>
            </div>
         </div>
         
         <div className="p-8 rounded-3xl border-2 mb-10 text-left relative group bg-slate-50 border-slate-100 z-10">
            <div className="absolute -top-4 left-6 px-4 py-1.5 bg-slate-900 text-white text-[8px] md:text-[10px] font-black uppercase tracking-widest rounded-full">Catatan Refleksimu</div>
            <p className="text-lg md:text-xl font-bold italic leading-relaxed text-slate-700 mt-2 md:mt-0">"{reflection}"</p>
         </div>

         <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <button onClick={() => setPhase('form')} className="w-full sm:w-auto px-8 py-4 rounded-full font-black text-sm transition-all border bg-slate-100 text-slate-400 border-slate-200">Ubah Refleksi</button>
            <button onClick={onFinish} className="w-full sm:w-auto px-8 py-4 md:px-16 bg-indigo-600 text-white rounded-full font-black text-sm md:text-base shadow-xl hover:-translate-y-1 transition-all">Selesai Belajar</button>
         </div>
      </div>
    </div>
  );
};
