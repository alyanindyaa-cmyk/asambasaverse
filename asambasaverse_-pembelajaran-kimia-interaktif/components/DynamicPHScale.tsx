import React, { useState } from 'react';

const PH_ITEMS = [
  { name: 'Asam Lambung', ph: 1, icon: '🤢' },
  { name: 'Lemon', ph: 2, icon: '🍋' },
  { name: 'Cuka', ph: 3, icon: '🥗' },
  { name: 'Tomat', ph: 4, icon: '🍅' },
  { name: 'Kopi', ph: 5, icon: '☕' },
  { name: 'Susu', ph: 6, icon: '🥛' },
  { name: 'Air Murni', ph: 7, icon: '💧' },
  { name: 'Darah', ph: 8, icon: '🩸' },
  { name: 'Baking Soda', ph: 9, icon: '🧁' },
  { name: 'Sabun', ph: 10, icon: '🧼' },
  { name: 'Amonia', ph: 11, icon: '🧴' },
  { name: 'Pemutih', ph: 12, icon: '👕' },
  { name: 'Pembersih Pipa', ph: 14, icon: '🪠' },
];

export const DynamicPHScale: React.FC = () => {
  const [phValue, setPhValue] = useState<number>(7);

  const getPHColor = (ph: number) => {
    if (ph < 3) return '#e6261f'; // Asam Sangat Kuat
    if (ph < 5) return '#eb7532'; // Asam Kuat
    if (ph < 7) return '#f7d038'; // Asam Lemah
    if (ph === 7) return '#a3e048'; // Netral
    if (ph < 10) return '#49da9a'; // Basa Lemah
    if (ph < 13) return '#34bbe6'; // Basa Kuat
    return '#4355db'; // Basa Sangat Kuat
  };

  const getPHLabel = (ph: number) => {
    if (ph < 3) return 'Asam Sangat Kuat';
    if (ph < 5) return 'Asam Kuat';
    if (ph < 7) return 'Asam Lemah';
    if (ph === 7) return 'Netral';
    if (ph < 10) return 'Basa Lemah';
    if (ph < 13) return 'Basa Kuat';
    return 'Basa Sangat Kuat';
  };

  return (
    <div className="my-8 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
      <p className="font-bold text-slate-700 mb-2 text-center text-xl">Eksplorasi Skala pH</p>
      <p className="text-slate-500 text-sm text-center mb-8">Geser slider atau klik benda di bawah untuk melihat nilai pH-nya!</p>
      
      <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
        <div className="flex-1 w-full">
          <div className="relative w-full px-2 mb-8">
            <input 
              type="range" 
              min="0" 
              max="14" 
              step="1"
              value={phValue}
              onChange={(e) => setPhValue(parseInt(e.target.value))}
              className="w-full h-4 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            
            <div className="flex justify-between text-xs font-black text-slate-400 mt-3 px-1">
              <span className="text-red-500">0</span>
              <span>7</span>
              <span className="text-blue-500">14</span>
            </div>
            
            {/* Color Gradient Bar for reference */}
            <div className="flex h-4 rounded-full overflow-hidden mt-4 opacity-80 shadow-inner">
              <div className="flex-1 bg-[#e6261f]"></div>
              <div className="flex-1 bg-[#eb7532]"></div>
              <div className="flex-1 bg-[#f7d038]"></div>
              <div className="flex-1 bg-[#a3e048]"></div>
              <div className="flex-1 bg-[#49da9a]"></div>
              <div className="flex-1 bg-[#34bbe6]"></div>
              <div className="flex-1 bg-[#4355db]"></div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {PH_ITEMS.map((item) => (
              <button
                key={item.name}
                onClick={() => setPhValue(item.ph)}
                className={`px-3 py-2 rounded-xl text-sm transition-all duration-200 flex items-center gap-2 border ${
                  phValue === item.ph 
                    ? 'bg-indigo-50 border-indigo-300 shadow-md scale-105' 
                    : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className={`font-medium ${phValue === item.ph ? 'text-indigo-700' : 'text-slate-600'}`}>
                  {item.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-slate-100 min-w-[200px]">
          <div 
            className="w-32 h-32 rounded-full flex items-center justify-center text-5xl font-black text-white shadow-lg transition-colors duration-500 mb-4"
            style={{ backgroundColor: getPHColor(phValue) }}
          >
            {phValue}
          </div>
          <div className="font-bold text-slate-700 text-lg text-center">
            {getPHLabel(phValue)}
          </div>
          <div className="text-4xl mt-4 animate-bounce">
            {PH_ITEMS.find(i => i.ph === phValue)?.icon || '🧪'}
          </div>
        </div>
      </div>
    </div>
  );
};
