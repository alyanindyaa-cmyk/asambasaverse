import React from 'react';

export const ArrheniusAnimation = () => {
  return (
    <div className="my-6 p-6 flex flex-col items-center justify-center overflow-hidden">
      <p className="font-bold text-slate-700 mb-8 text-center">Teori Arrhenius: Pelepasan Ion dalam Air</p>
      <div className="relative w-64 h-40 flex items-center justify-center">
        {/* Water background */}
        <div className="absolute inset-0 bg-blue-50/50 rounded-2xl border-b-4 border-blue-200"></div>
        <div className="absolute bottom-2 text-blue-300 font-mono text-xs">H₂O</div>
        
        {/* HCl Molecule */}
        <div className="absolute flex items-center gap-1 animate-[arrhenius_4s_infinite]">
          <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-700 shadow-sm border border-slate-300">H</div>
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center font-bold text-green-700 shadow-sm border border-green-300">Cl</div>
        </div>

        {/* H+ Ion */}
        <div className="absolute w-8 h-8 bg-red-100 rounded-full flex items-center justify-center font-bold text-red-700 shadow-sm border border-red-300 opacity-0 animate-[arrheniusH_4s_infinite]">H⁺</div>
        
        {/* Cl- Ion */}
        <div className="absolute w-10 h-10 bg-green-100 rounded-full flex items-center justify-center font-bold text-green-700 shadow-sm border border-green-300 opacity-0 animate-[arrheniusCl_4s_infinite]">Cl⁻</div>
      </div>
      <style>{`
        @keyframes arrhenius {
          0%, 20% { transform: translateY(-20px); opacity: 1; }
          30%, 100% { transform: translateY(10px); opacity: 0; }
        }
        @keyframes arrheniusH {
          0%, 25% { transform: translate(-10px, 10px); opacity: 0; }
          35% { transform: translate(-20px, 10px); opacity: 1; }
          80% { transform: translate(-30px, -10px); opacity: 1; }
          100% { transform: translate(-30px, -10px); opacity: 0; }
        }
        @keyframes arrheniusCl {
          0%, 25% { transform: translate(10px, 10px); opacity: 0; }
          35% { transform: translate(20px, 10px); opacity: 1; }
          80% { transform: translate(30px, 20px); opacity: 1; }
          100% { transform: translate(30px, 20px); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export const BronstedAnimation = () => {
  return (
    <div className="my-6 p-6 flex flex-col items-center justify-center overflow-hidden">
      <p className="font-bold text-slate-700 mb-12 text-center">Teori Brønsted-Lowry: Transfer Proton (H⁺)</p>
      <div className="relative w-full max-w-md h-24 flex items-center justify-center gap-20 font-mono text-xl">
        
        {/* NH3 / NH4+ Container */}
        <div className="relative flex items-center justify-center w-16 h-16 z-10">
          <div className="absolute inset-0 bg-blue-50 rounded-full border border-blue-200 flex items-center justify-center animate-[fadeWait_4s_infinite_reverse]">NH₃</div>
          <div className="absolute inset-0 bg-blue-100 rounded-full border border-blue-300 flex items-center justify-center opacity-0 animate-[fadeWait_4s_infinite]">NH₄⁺</div>
          <div className="absolute -bottom-8 text-xs font-sans text-slate-500 w-32 text-center">Basa<br/>(Akseptor H⁺)</div>
        </div>

        {/* H2O / OH- Container */}
        <div className="relative flex items-center justify-center w-16 h-16 z-10">
          <div className="absolute inset-0 bg-red-50 rounded-full border border-red-200 flex items-center justify-center animate-[fadeWait_4s_infinite_reverse]">H₂O</div>
          <div className="absolute inset-0 bg-red-100 rounded-full border border-red-300 flex items-center justify-center opacity-0 animate-[fadeWait_4s_infinite]">OH⁻</div>
          <div className="absolute -bottom-8 text-xs font-sans text-slate-500 w-32 text-center">Asam<br/>(Donor H⁺)</div>
        </div>

        {/* Proton H+ */}
        <div className="absolute w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-xs font-bold text-emerald-700 border border-emerald-300 z-20 animate-[bronstedProton_4s_infinite]">
          H⁺
        </div>
      </div>
      <style>{`
        @keyframes bronstedProton {
          0%, 20% { transform: translate(40px, -20px); opacity: 0; }
          30% { transform: translate(40px, -20px); opacity: 1; }
          60% { transform: translate(-40px, -20px); opacity: 1; }
          70%, 100% { transform: translate(-40px, -20px); opacity: 0; }
        }
        @keyframes fadeWait {
          0%, 60% { opacity: 0; }
          65%, 90% { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export const LewisAnimation = () => {
  return (
    <div className="my-6 p-2 flex flex-col items-center justify-center overflow-hidden">
      <p className="font-bold text-slate-700 mb-12 text-center">Teori Lewis: Transfer Pasangan Elektron</p>
      <div className="relative w-full max-w-md h-24 flex items-center justify-center font-mono text-xl">
        
        {/* NH3 */}
        <div className="absolute flex flex-col items-center z-10 animate-[lewisLeft_4s_infinite]">
          <span className="font-bold">H₃N</span>
          <span className="text-xs text-slate-500 mt-2 text-center font-sans absolute top-8 w-32">Basa Lewis<br/>(Donor)</span>
        </div>
        
        {/* BF3 */}
        <div className="absolute flex flex-col items-center z-10 animate-[lewisRight_4s_infinite]">
          <span className="font-bold">BF₃</span>
          <span className="text-xs text-slate-500 mt-2 text-center font-sans absolute top-8 w-32">Asam Lewis<br/>(Akseptor)</span>
        </div>

        {/* Electron Pair / Bond */}
        <div className="absolute flex items-center justify-center z-20">
          {/* Electrons */}
          <div className="flex gap-1 animate-[lewisElectrons_4s_infinite]">
            <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
            <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
          </div>
          {/* Bond Line */}
          <div className="absolute w-8 h-1 bg-indigo-500 rounded-full opacity-0 animate-[lewisBond_4s_infinite]"></div>
        </div>

      </div>
      <style>{`
        @keyframes lewisLeft {
          0%, 20% { transform: translateX(-60px); }
          50%, 80% { transform: translateX(-30px); }
          100% { transform: translateX(-60px); }
        }
        @keyframes lewisRight {
          0%, 20% { transform: translateX(60px); }
          50%, 80% { transform: translateX(30px); }
          100% { transform: translateX(60px); }
        }
        @keyframes lewisElectrons {
          0%, 20% { transform: translateX(-30px); opacity: 1; }
          50% { transform: translateX(0px); opacity: 1; }
          55%, 100% { opacity: 0; }
        }
        @keyframes lewisBond {
          0%, 50% { opacity: 0; }
          55%, 80% { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
};
