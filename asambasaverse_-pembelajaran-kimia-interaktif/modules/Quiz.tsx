
import React, { useState, useEffect, useMemo } from 'react';

interface GameQuestion {
  id: number;
  category: string;
  text: string;
  options: string[];
  answer: string;
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
}

const GAME_QUESTIONS: GameQuestion[] = [
  { id: 1, category: "TEORI", text: "Siapakah ilmuwan yang mendefinisikan asam sebagai donor proton (H+)?", options: ["Arrhenius", "Bronsted-Lowry", "Lewis", "Dalton"], answer: "Bronsted-Lowry", difficulty: "Mudah" },
  { id: 2, category: "SKALA pH", text: "Berapakah nilai pH untuk larutan yang bersifat netral pada suhu 25°C?", options: ["0", "7", "14", "1"], answer: "7", difficulty: "Mudah" },
  { id: 3, category: "INDIKATOR", text: "Indikator fenolftalein (PP) akan berubah menjadi warna apa jika diteteskan ke dalam larutan basa?", options: ["Kuning", "Merah Muda", "Biru", "Tak Berwarna"], answer: "Merah Muda", difficulty: "Sedang" },
  { id: 4, category: "TEORI", text: "Menurut Arrhenius, basa adalah zat yang menghasilkan ion apa dalam air?", options: ["H+", "OH-", "Cl-", "Na+"], answer: "OH-", difficulty: "Mudah" },
  { id: 5, category: "SKALA pH", text: "Jika suatu larutan memiliki pH = 3, maka larutan tersebut bersifat...", options: ["Asam Kuat", "Basa Kuat", "Netral", "Asam Lemah"], answer: "Asam Kuat", difficulty: "Sedang" },
  { id: 6, category: "INDIKATOR", text: "Manakah di bawah ini yang merupakan contoh indikator alami?", options: ["Metil Jingga", "Bromtimol Biru", "Ekstrak Kunyit", "Lakmus"], answer: "Ekstrak Kunyit", difficulty: "Mudah" },
  { id: 7, category: "TEORI", text: "Asam Lewis didefinisikan sebagai spesi yang bertindak sebagai...", options: ["Donor Proton", "Akseptor Proton", "Donor Pasangan Elektron", "Akseptor Pasangan Elektron"], answer: "Akseptor Pasangan Elektron", difficulty: "Sedang" },
  { id: 8, category: "SKALA pH", text: "Berapakah jumlah pH dan pOH dalam suatu larutan?", options: ["7", "10", "14", "0"], answer: "14", difficulty: "Sedang" },
  { id: 9, category: "CONTOH", text: "Manakah di bawah ini yang merupakan contoh asam kuat?", options: ["CH3COOH", "HCl", "NH3", "H2CO3"], answer: "HCl", difficulty: "Sedang" },
  { id: 10, category: "CONTOH", text: "Zat yang sering digunakan sebagai obat maag karena bersifat basa adalah...", options: ["Asam Klorida", "Magnesium Hidroksida", "Asam Sulfat", "Natrium Klorida"], answer: "Magnesium Hidroksida", difficulty: "Mudah" },
  { id: 11, category: "TEORI", text: "Spesi yang terbentuk setelah asam melepaskan satu proton disebut...", options: ["Asam Konjugasi", "Basa Konjugasi", "Ion Hidronium", "Garam"], answer: "Basa Konjugasi", difficulty: "Sedang" },
  { id: 12, category: "SKALA pH", text: "Jika konsentrasi ion [H+] adalah 10⁻⁵ M, berapakah pH larutan tersebut?", options: ["5", "9", "14", "10"], answer: "5", difficulty: "Sedang" },
  { id: 13, category: "INDIKATOR", text: "Kertas lakmus merah akan berubah menjadi warna biru jika dicelupkan ke dalam...", options: ["Air Jeruk", "Larutan Sabun", "Cuka Makan", "Air Murni"], answer: "Larutan Sabun", difficulty: "Mudah" },
  { id: 14, category: "TEORI", text: "Konsep pH pertama kali diperkenalkan oleh ilmuwan bernama...", options: ["Sorensen", "Lavoisier", "Boyle", "Curie"], answer: "Sorensen", difficulty: "Sulit" },
  { id: 15, category: "SKALA pH", text: "Larutan dengan pH 12 memiliki pOH sebesar...", options: ["2", "7", "14", "12"], answer: "2", difficulty: "Sedang" },
  { id: 16, category: "CONTOH", text: "Asam yang terdapat dalam cuka dapur adalah...", options: ["Asam Klorida", "Asam Asetat", "Asam Sitrat", "Asam Nitrat"], answer: "Asam Asetat", difficulty: "Mudah" },
  { id: 17, category: "TEORI", text: "Air (H2O) dapat bersifat sebagai asam maupun basa. Sifat ini disebut...", options: ["Isotop", "Amfoter", "Poliatom", "Hibrida"], answer: "Amfoter", difficulty: "Sulit" },
  { id: 18, category: "SKALA pH", text: "Semakin besar konsentrasi ion H+, maka nilai pH akan...", options: ["Semakin Besar", "Semakin Kecil", "Tetap", "Menjadi Nol"], answer: "Semakin Kecil", difficulty: "Sedang" },
  { id: 19, category: "INDIKATOR", text: "Warna indikator Metil Merah pada larutan dengan pH < 4,2 adalah...", options: ["Kuning", "Biru", "Merah", "Hijau"], answer: "Merah", difficulty: "Sulit" },
  { id: 20, category: "CONTOH", text: "Manakah spesi berikut yang merupakan basa Lewis?", options: ["BF3", "NH3", "AlCl3", "H+"], answer: "NH3", difficulty: "Sulit" },
  { id: 21, category: "TEORI", text: "Pasangan asam-basa konjugasi dari reaksi NH3 + H2O ⇌ NH4+ + OH- adalah...", options: ["NH3 dan H2O", "NH3 dan NH4+", "H2O dan NH4+", "NH4+ dan OH-"], answer: "NH3 dan NH4+", difficulty: "Sulit" },
  { id: 22, category: "SKALA pH", text: "Berapakah pH larutan NaOH 0,01 M?", options: ["2", "12", "10", "14"], answer: "12", difficulty: "Sulit" },
  { id: 23, category: "CONTOH", text: "Asam yang diproduksi di lambung manusia untuk membantu pencernaan adalah...", options: ["H2SO4", "HCl", "HNO3", "H3PO4"], answer: "HCl", difficulty: "Mudah" },
  { id: 24, category: "INDIKATOR", text: "Ekstrak kol ungu akan berwarna hijau/kuning jika berada dalam lingkungan...", options: ["Asam Kuat", "Asam Lemah", "Netral", "Basa Kuat"], answer: "Basa Kuat", difficulty: "Sedang" },
  { id: 25, category: "TEORI", text: "Kelemahan teori Arrhenius adalah tidak dapat menjelaskan sifat basa pada zat...", options: ["NaOH", "KOH", "NH3", "Ca(OH)2"], answer: "NH3", difficulty: "Sedang" }
];

export const QuizModule = ({ onBack, onComplete }: { onBack: () => void, onComplete: (score: number) => void }) => {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'gameover' | 'victory'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<{ show: boolean; correct: boolean } | null>(null);
  const [isClaiming, setIsClaiming] = useState(false);

  const activeQuestions = useMemo(() => {
    return [...GAME_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 15);
  }, []);

  const currentQuestion = useMemo(() => activeQuestions[currentIdx], [activeQuestions, currentIdx]);

  const handleAnswer = (option: string) => {
    if (feedback?.show) return;

    const isCorrect = option === currentQuestion.answer;
    
    if (isCorrect) {
      const points = 10 + (combo * 5);
      setScore(s => s + points);
      setCombo(c => c + 1);
      setFeedback({ show: true, correct: true });
    } else {
      setLives(l => l - 1);
      setCombo(0);
      setFeedback({ show: true, correct: false });
    }

    setTimeout(() => {
      setFeedback(null);
      if (!isCorrect && lives <= 1) {
        setGameState('gameover');
      } else if (currentIdx < activeQuestions.length - 1) {
        setCurrentIdx(i => i + 1);
      } else {
        setGameState('victory');
      }
    }, 1500);
  };

  const handleClaimPrize = () => {
    setIsClaiming(true);
    setTimeout(() => {
      onComplete(score);
    }, 3800);
  };

  if (gameState === 'intro') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-1000 overflow-hidden relative bg-slate-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-transparent to-transparent"></div>
        <div className="max-w-4xl text-center relative z-10 px-4">
          <div className="mb-8 inline-block p-8 backdrop-blur-2xl rounded-3xl border shadow-[0_0_100px_rgba(99,102,241,0.2)] animate-pulse bg-white border-indigo-100">
            <span className="text-6xl md:text-7xl">⚡</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter text-[#0f172a]">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">BATTLE</span>
            ARENA
          </h1>
          <p className="text-lg md:text-xl font-bold mb-10 max-w-2xl mx-auto text-slate-600">Gunakan pengetahuan kimiamu untuk bertahan hidup. 15 soal acak, 3 nyawa. Bisakah kamu menjadi Master KimiaVerse?</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button onClick={onBack} className="w-full md:w-auto px-8 py-4 border rounded-full font-black text-base transition-all backdrop-blur-lg bg-white text-slate-400 border-slate-200 hover:bg-slate-50">← Mundur</button>
            <button onClick={() => setGameState('playing')} className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-full font-black text-base shadow-[0_20px_60px_rgba(245,158,11,0.4)] hover:-translate-y-1 transition-all active:scale-95">Mulai Pertarungan ▶</button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'gameover') {
    return (
      <div className="min-h-screen bg-rose-950 flex items-center justify-center p-4 md:p-6 animate-in zoom-in-95">
        <div className="text-center px-4">
          <div className="text-[80px] md:text-[100px] mb-6">💀</div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter">GAME OVER</h2>
          <p className="text-rose-200 text-base md:text-xl font-bold mb-10">Eksperimenmu gagal. Nyawa habis.</p>
          <div className="bg-black/20 p-6 md:p-8 rounded-3xl border-2 border-rose-800/50 mb-10">
             <div className="text-xs font-black text-rose-400 uppercase tracking-widest mb-2">Skor Terakhir</div>
             <div className="text-5xl md:text-7xl font-black text-white">{score}</div>
          </div>
          <button onClick={() => {
            setLives(3);
            setScore(0);
            setCurrentIdx(0);
            setGameState('playing');
          }} className="w-full md:w-auto px-8 py-4 bg-white text-rose-950 rounded-full font-black text-lg shadow-2xl hover:-translate-y-1 transition-all">Coba Lagi ↺</button>
        </div>
      </div>
    );
  }

  if (gameState === 'victory') {
    return (
      <div className="min-h-screen bg-emerald-950 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Global Gift Shower Overlay */}
        {isClaiming && (
          <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden">
             {[...Array(60)].map((_, i) => (
               <div 
                 key={i} 
                 className="absolute text-5xl md:text-7xl animate-gift-drop"
                 style={{ 
                   left: `${Math.random() * 100}%`,
                   top: `-10%`,
                   animationDuration: `${1.5 + Math.random() * 3}s`,
                   animationDelay: `${Math.random() * 1.5}s`
                 }}
               >
                 {['🎁', '🏆', '💎', '🧪', '✨', '🥇', '🌠'][Math.floor(Math.random() * 7)]}
               </div>
             ))}
             {/* Center Burst Particles */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                {[...Array(20)].map((_, i) => (
                   <div 
                    key={`burst-${i}`}
                    className="absolute text-4xl animate-gift-burst"
                    style={{
                      transform: `rotate(${i * 18}deg) translateY(0)`,
                      animationDelay: `${Math.random() * 0.5}s`
                    }}
                   >
                     🌟
                   </div>
                ))}
             </div>
          </div>
        )}

        <div className={`text-center max-w-2xl px-4 transition-all duration-1000 ${isClaiming ? 'opacity-0 scale-150 blur-2xl pointer-events-none' : 'opacity-100 scale-100'}`}>
          <div className="text-[80px] md:text-[100px] mb-6 animate-bounce">👑</div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter uppercase">Kemenangan!</h2>
          <p className="text-emerald-200 text-base md:text-xl font-bold mb-10">Selamat, Master Kimia! Kamu berhasil menaklukkan tantangan Battle Arena.</p>
          <div className="bg-black/20 p-6 md:p-8 rounded-3xl border-2 border-emerald-400/30 mb-10 flex flex-col sm:flex-row justify-around gap-6 sm:gap-0">
             <div>
                <div className="text-[10px] md:text-xs font-black text-emerald-400 uppercase tracking-widest mb-1">Skor Akhir</div>
                <div className="text-4xl md:text-6xl font-black text-white">{score}</div>
             </div>
             <div>
                <div className="text-[10px] md:text-xs font-black text-emerald-400 uppercase tracking-widest mb-1">Sisa Nyawa</div>
                <div className="text-4xl md:text-6xl font-black text-white">{lives}</div>
             </div>
          </div>
          <button 
            onClick={handleClaimPrize} 
            className="w-full md:w-auto px-8 py-4 bg-white text-emerald-950 rounded-full font-black text-base shadow-2xl hover:-translate-y-1 transition-all group relative overflow-hidden"
          >
             <span className="relative z-10">Klaim Hadiah & Lanjut 🎁</span>
             <div className="absolute inset-0 bg-emerald-100 translate-y-full group-hover:translate-y-0 transition-transform"></div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-20 px-4 md:px-12 flex flex-col items-center transition-colors duration-500 bg-slate-50">
      <div className="w-full max-w-5xl">
        
        {/* HUD (Heads Up Display) */}
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end mb-8 md:mb-12 px-2 md:px-4 gap-6 sm:gap-0">
           <div className="flex flex-row sm:flex-col gap-4 items-center sm:items-start w-full sm:w-auto justify-between sm:justify-start">
              <div className="flex gap-2 md:gap-3">
                 {[...Array(3)].map((_, i) => (
                    <div key={i} className={`text-2xl md:text-4xl transition-all duration-500 ${i < lives ? 'filter-none grayscale-0 opacity-100 scale-100' : 'grayscale opacity-20 scale-75'}`}>❤️</div>
                 ))}
              </div>
              <div className="px-4 py-1.5 md:px-6 md:py-2 rounded-xl md:rounded-2xl border bg-white border-slate-200 shadow-sm flex items-center">
                 <span className="text-[10px] md:text-xs font-black text-slate-500 uppercase tracking-widest mr-2 md:mr-4">Combo</span>
                 <span className="text-lg md:text-2xl font-black text-yellow-400">x{combo}</span>
              </div>
           </div>
           
           <div className="text-center flex-1 sm:flex-none flex sm:block flex-col items-center">
              <div className="text-slate-500 font-black text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.4em] mb-1 md:mb-2">Pertanyaan</div>
              <div className="text-3xl md:text-5xl font-black tabular-nums text-slate-800">{currentIdx + 1}<span className="text-lg md:text-2xl text-slate-700">/{activeQuestions.length}</span></div>
           </div>

           <div className="text-center sm:text-right w-full sm:w-auto flex sm:block flex-col items-center sm:items-end">
              <div className="text-slate-500 font-black text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.4em] mb-1 md:mb-2">Skor</div>
              <div className="text-3xl md:text-5xl font-black text-indigo-400 tabular-nums">{score}</div>
           </div>
        </div>

        {/* Progress Bar */}
        <div className="h-3 md:h-4 rounded-full mb-10 md:mb-16 overflow-hidden border bg-slate-200 border-white">
           <div className="h-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 transition-all duration-1000" style={{ width: `${((currentIdx + 1) / activeQuestions.length) * 100}%` }}></div>
        </div>

        {/* Question Card */}
        <div className={`relative transition-all duration-300 ${feedback ? (feedback.correct ? 'scale-105' : 'animate-[shake_0.5s_ease-in-out]') : ''}`}>
           <div className="backdrop-blur-xl rounded-3xl border p-6 md:p-10 shadow-2xl relative overflow-hidden bg-white border-white">
              <div className="absolute top-4 right-4 md:top-6 md:right-6 text-4xl md:text-6xl font-black pointer-events-none select-none opacity-5 text-indigo-600">
                 {currentQuestion.category}
              </div>

              <div className="relative z-10">
                 <div className="flex flex-wrap items-center gap-2 mb-6">
                    <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-500/30">
                       {currentQuestion.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border 
                       ${currentQuestion.difficulty === 'Mudah' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 
                         currentQuestion.difficulty === 'Sedang' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' : 
                         'bg-rose-500/20 text-rose-400 border-rose-500/30'}`}>
                       {currentQuestion.difficulty}
                    </span>
                 </div>

                 <h3 className="text-xl md:text-3xl font-black leading-tight mb-8 min-h-[80px] text-[#1e293b]">
                    {currentQuestion.text}
                 </h3>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentQuestion.options.map((opt, i) => (
                       <button
                          key={i}
                          disabled={!!feedback}
                          onClick={() => handleAnswer(opt)}
                          className={`group relative p-4 rounded-2xl text-left font-black text-sm md:text-base transition-all border-2 overflow-hidden
                             ${feedback 
                                ? (opt === currentQuestion.answer 
                                   ? 'bg-emerald-500 border-emerald-400 text-white shadow-emerald-200 shadow-xl scale-105 z-10' 
                                   : opt === (feedback.correct ? '' : opt) ? 'bg-rose-500 border-rose-400 text-white' : 'bg-slate-50 border-transparent text-slate-200 opacity-20')
                                : 'bg-slate-50 border-slate-50 text-slate-600 hover:bg-white hover:border-indigo-100 hover:shadow-xl hover:text-indigo-600 hover:-translate-y-0.5 active:scale-95'}`}
                       >
                          <span className="relative z-10 flex items-center gap-4">
                             <span className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black transition-colors bg-indigo-50 group-hover:bg-indigo-600 group-hover:text-white shrink-0">
                                {String.fromCharCode(65 + i)}
                             </span>
                             {opt}
                          </span>
                       </button>
                    ))}
                 </div>
              </div>

              {/* Feedback Overlay */}
              {feedback && (
                 <div className={`absolute inset-0 flex flex-col items-center justify-center z-50 animate-in fade-in zoom-in-95 backdrop-blur-sm ${feedback.correct ? 'bg-emerald-600/10' : 'bg-rose-600/10'}`}>
                    <div className="text-[60px] md:text-[80px] mb-4">{feedback.correct ? '✨' : '💥'}</div>
                    <div className="text-2xl md:text-4xl font-black text-white tracking-widest uppercase bg-slate-900/40 px-6 py-3 rounded-full backdrop-blur-md border border-white/20">
                       {feedback.correct ? 'Tepat!' : 'Salah!'}
                    </div>
                 </div>
              )}
           </div>
        </div>

        <button onClick={onBack} className="mt-8 md:mt-12 font-black uppercase tracking-widest text-[10px] md:text-xs transition-colors text-slate-400 hover:text-slate-600 w-full text-center">
           🏳️ Menyerah dan Kembali ke Reaktivitas
        </button>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-15px); }
          75% { transform: translateX(15px); }
        }
        @keyframes gift-drop {
          0% { transform: translateY(-100px) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(115vh) rotate(720deg); opacity: 0; }
        }
        @keyframes gift-burst {
          0% { transform: rotate(var(--rot)) translateY(0); opacity: 1; scale: 0; }
          100% { transform: rotate(var(--rot)) translateY(-500px); opacity: 0; scale: 2; }
        }
        .animate-gift-drop {
          animation: gift-drop linear infinite;
        }
        .animate-gift-burst {
          animation: gift-burst 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
};
