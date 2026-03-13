
import React, { useState, useMemo, useEffect } from 'react';

const TitrationVisual = ({ 
  ph, 
  indicator, 
  isAdding, 
  volume 
}: { 
  ph: number, 
  indicator: string, 
  isAdding: boolean, 
  volume: number 
}) => {
  const getIndicatorColor = (currentPh: number) => {
    if (indicator === 'PP') {
      return currentPh >= 8.3 ? 'rgba(244, 114, 182, 0.6)' : 'rgba(241, 245, 249, 0.4)';
    }
    if (indicator === 'BTB') {
      if (currentPh < 6.0) return 'rgba(234, 179, 8, 0.6)';
      if (currentPh <= 7.6) return 'rgba(34, 197, 94, 0.6)';
      return 'rgba(59, 130, 246, 0.6)';
    }
    if (indicator === 'MO') {
      if (currentPh < 3.1) return 'rgba(239, 68, 68, 0.6)';
      if (currentPh <= 4.4) return 'rgba(249, 115, 22, 0.6)';
      return 'rgba(234, 179, 8, 0.6)';
    }
    return 'rgba(241, 245, 249, 0.4)';
  };

  const liquidColor = getIndicatorColor(ph);

  return (
    <div className="relative w-full h-[500px] flex flex-col items-center justify-center">
      {/* Burette */}
      <div className="absolute top-0 w-8 h-64 border-x-2 border-slate-400 bg-white/10 rounded-b-lg flex flex-col justify-end p-1">
        <div 
          className="w-full bg-blue-400/30 transition-all duration-300" 
          style={{ height: `${Math.max(0, 100 - volume * 2)}%` }}
        ></div>
        {/* Burette Tip */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-2 h-4 bg-slate-400"></div>
        {/* Stopcock */}
        <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-2 bg-slate-600 rounded-full transition-transform ${isAdding ? 'rotate-90' : 'rotate-0'}`}></div>
      </div>

      {/* Droplet */}
      {isAdding && (
        <div className="absolute top-64 left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
      )}

      {/* Erlenmeyer Flask */}
      <div className="absolute bottom-0 w-48 h-56 flex flex-col items-center">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
          <path 
            d="M 35 10 L 65 10 L 65 30 L 95 90 L 5 90 L 35 30 Z" 
            fill="none" 
            stroke="#94a3b8" 
            strokeWidth="2" 
          />
          {/* Liquid */}
          <path 
            d="M 35 40 L 65 40 L 95 90 L 5 90 Z" 
            fill={liquidColor} 
            className="transition-colors duration-500"
          />
        </svg>
      </div>

      {/* pH Display */}
      <div className="absolute top-10 right-10 bg-slate-900 text-white p-4 rounded-2xl border border-white/20 shadow-2xl">
        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">pH Meter</div>
        <div className="text-3xl font-black font-mono text-blue-400">{ph.toFixed(2)}</div>
      </div>
    </div>
  );
};

export const ReactivityModule = ({ onBack, onNext }: { onBack: () => void, onNext: () => void }) => {
  const [phase, setPhase] = useState<'intro' | 'lab'>('intro');
  const [acidType, setAcidType] = useState<'HCl' | 'CH3COOH'>('HCl');
  const [baseType, setBaseType] = useState<'NaOH' | 'NH3'>('NaOH');
  const [indicator, setIndicator] = useState<'PP' | 'BTB' | 'MO'>('PP');
  const [volumeAdded, setVolumeAdded] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  // Simple titration calculation logic
  const currentPh = useMemo(() => {
    const vAcid = 25; // 25ml acid
    const cAcid = 0.1; // 0.1M acid
    const cBase = 0.1; // 0.1M base
    
    const molesAcid = (vAcid * cAcid) / 1000;
    const molesBase = (volumeAdded * cBase) / 1000;

    if (molesBase < molesAcid) {
      // Acidic region
      const remainingMolesAcid = molesAcid - molesBase;
      const totalVolume = (vAcid + volumeAdded) / 1000;
      const hPlus = remainingMolesAcid / totalVolume;
      return -Math.log10(hPlus);
    } else if (Math.abs(molesBase - molesAcid) < 0.000001) {
      // Equivalence point
      if (acidType === 'HCl' && baseType === 'NaOH') return 7;
      if (acidType === 'CH3COOH' && baseType === 'NaOH') return 8.8; // Weak acid + Strong base
      if (acidType === 'HCl' && baseType === 'NH3') return 5.2; // Strong acid + Weak base
      return 7;
    } else {
      // Basic region
      const excessMolesBase = molesBase - molesAcid;
      const totalVolume = (vAcid + volumeAdded) / 1000;
      const ohMinus = excessMolesBase / totalVolume;
      const pOh = -Math.log10(ohMinus);
      return 14 - pOh;
    }
  }, [volumeAdded, acidType, baseType]);

  useEffect(() => {
    let interval: any;
    if (isAdding && volumeAdded < 50) {
      interval = setInterval(() => {
        setVolumeAdded(prev => Math.min(50, prev + 0.5));
      }, 100);
    } else {
      setIsAdding(false);
    }
    return () => clearInterval(interval);
  }, [isAdding, volumeAdded]);

  if (phase === 'intro') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-1000 bg-gradient-to-br from-slate-900 to-blue-900">
        <div className="max-w-4xl text-center px-4">
          <div className="mb-8 inline-flex items-center justify-center w-24 h-24 bg-white/10 backdrop-blur-3xl rounded-3xl border border-white/20 shadow-2xl animate-float">
            <span className="text-5xl">🧪</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter text-white">
            Lab <span className="text-blue-400">Netralisasi</span>
          </h1>
          <p className="text-lg md:text-xl font-bold mb-10 leading-relaxed max-w-2xl mx-auto text-slate-300">
            Simulasikan proses titrasi asam-basa untuk menentukan titik ekuivalen dan amati perubahan warna indikator secara real-time.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button onClick={onBack} className="w-full md:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full font-black text-base text-white transition-all">← Kembali</button>
            <button onClick={() => setPhase('lab')} className="w-full md:w-auto px-8 py-4 bg-blue-600 text-white rounded-full font-black text-base shadow-xl hover:-translate-y-1 transition-all">Mulai Simulasi ▶</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 md:px-6 animate-in fade-in duration-700 bg-slate-50">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-10">
        <div className="flex flex-col lg:flex-row items-center justify-between mb-10 gap-6 border-b-2 pb-8 border-slate-50">
            <div className="flex flex-col lg:flex-row items-center gap-4">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg text-white font-black">04</div>
                <div>
                   <h2 className="text-2xl md:text-4xl font-black text-slate-800 tracking-tighter">Simulasi Titrasi</h2>
                   <p className="text-slate-400 font-bold text-sm mt-1">Eksperimen Netralisasi Asam dan Basa</p>
                </div>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setVolumeAdded(0)} 
                className="px-6 py-3 bg-slate-100 text-slate-500 rounded-full font-black text-sm hover:bg-slate-200 transition-all"
              >
                Reset
              </button>
              <button 
                onMouseDown={() => setIsAdding(true)}
                onMouseUp={() => setIsAdding(false)}
                onMouseLeave={() => setIsAdding(false)}
                className={`px-8 py-3 rounded-full font-black text-sm text-white transition-all shadow-md ${isAdding ? 'bg-red-500 scale-95' : 'bg-blue-600 hover:bg-blue-700'}`}
              >
                {isAdding ? 'Meneteskan...' : 'Tahan untuk Menetes'}
              </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-slate-100 rounded-[48px] p-8 shadow-inner border-4 border-white overflow-hidden">
            <TitrationVisual 
              ph={currentPh} 
              indicator={indicator} 
              isAdding={isAdding} 
              volume={volumeAdded} 
            />
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-white rounded-3xl border-2 border-slate-100 shadow-sm">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">Asam (Dalam Erlenmeyer)</label>
                <select 
                  value={acidType} 
                  onChange={(e) => { setAcidType(e.target.value as any); setVolumeAdded(0); }}
                  className="w-full p-3 rounded-xl border-2 border-slate-100 font-black text-slate-700 outline-none focus:border-blue-400"
                >
                  <option value="HCl">HCl (Asam Kuat)</option>
                  <option value="CH3COOH">CH3COOH (Asam Lemah)</option>
                </select>
              </div>
              <div className="p-6 bg-white rounded-3xl border-2 border-slate-100 shadow-sm">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">Basa (Dalam Burette)</label>
                <select 
                  value={baseType} 
                  onChange={(e) => { setBaseType(e.target.value as any); setVolumeAdded(0); }}
                  className="w-full p-3 rounded-xl border-2 border-slate-100 font-black text-slate-700 outline-none focus:border-blue-400"
                >
                  <option value="NaOH">NaOH (Basa Kuat)</option>
                  <option value="NH3">NH3 (Basa Lemah)</option>
                </select>
              </div>
            </div>

            <div className="p-6 bg-white rounded-3xl border-2 border-slate-100 shadow-sm">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Pilih Indikator</label>
              <div className="flex gap-4">
                {['PP', 'BTB', 'MO'].map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setIndicator(ind as any)}
                    className={`flex-1 py-3 rounded-xl font-black text-xs transition-all border-2
                      ${indicator === ind ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-slate-100 text-slate-400 hover:border-blue-200'}`}
                  >
                    {ind === 'PP' ? 'Fenolftalein' : ind === 'BTB' ? 'Bromtimol Biru' : 'Metil Jingga'}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 rounded-[40px] p-8 text-white shadow-2xl">
              <h4 className="text-xl font-black mb-6 flex items-center gap-3">
                <span className="text-2xl">📊</span> Data Eksperimen
              </h4>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Volume Basa Terpakai</div>
                  <div className="text-3xl font-black text-blue-400">{volumeAdded.toFixed(1)} <span className="text-sm text-white/40">ml</span></div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Status Larutan</div>
                  <div className="text-xl font-black text-white">
                    {currentPh < 6.5 ? 'Asam' : currentPh > 7.5 ? 'Basa' : 'Netral/Ekuivalen'}
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-sm font-bold text-slate-400 italic leading-relaxed">
                  "Titik ekuivalen tercapai saat jumlah mol H+ dari asam sama dengan jumlah mol OH- dari basa. Gunakan indikator yang tepat untuk mendeteksi perubahan ini."
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-10 mt-10 border-t-2 border-slate-50">
            <button onClick={() => setPhase('intro')} className="w-full md:w-auto px-8 py-4 bg-slate-50 text-slate-400 rounded-full font-black text-base hover:bg-slate-100 transition-all shadow-sm border border-slate-200">← Kembali</button>
            <button onClick={onNext} className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-black text-base shadow-xl hover:-translate-y-1 transition-all group flex items-center justify-center gap-3">
                Uji Pemahaman (Quiz) <span className="text-xl group-hover:translate-x-2 transition-transform inline-block">▶</span>
            </button>
        </div>
      </div>
    </div>
  );
};
