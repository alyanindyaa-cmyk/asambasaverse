import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import 'katex/dist/katex.min.css';
import { geminiService } from '../services/geminiService';
import { Bot, Sparkles, X, Send, CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import { DynamicPHScale } from '../components/DynamicPHScale';
import { ArrheniusAnimation, BronstedAnimation, LewisAnimation } from '../components/TheoryAnimations';

const TOPICS = [
  {
    id: 'konsep',
    title: 'Konsep & Teori Asam Basa',
    icon: '🧪',
    content: `
# Konsep & Teori Asam Basa

Asam dan basa adalah dua golongan zat kimia yang sangat penting dalam kehidupan sehari-hari. Mulai dari cuka dapur (asam asetat) hingga sabun mandi (basa), sifat-sifat zat ini telah lama dipelajari oleh para ilmuwan.

<div class="my-6 aspect-video rounded-xl overflow-hidden shadow-lg border-4 border-white/50 bg-slate-100 flex items-center justify-center">
  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/ANi709MYnWg" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

## 1. Teori Arrhenius (1884)
Svante Arrhenius mendefinisikan asam dan basa berdasarkan ion yang dihasilkan saat dilarutkan dalam air.

<arrhenius-animation></arrhenius-animation>

*   **Asam Arrhenius:** Zat yang jika dilarutkan dalam air akan melepaskan ion hidrogen ($H^+$).
    
$$HCl_{(aq)} \\rightarrow H^+_{(aq)} + Cl^-_{(aq)}$$

*   **Basa Arrhenius:** Zat yang jika dilarutkan dalam air akan melepaskan ion hidroksida ($OH^-$).
    
$$NaOH_{(aq)} \\rightarrow Na^+_{(aq)} + OH^-_{(aq)}$$

> **Keterbatasan:** Teori ini hanya berlaku untuk pelarut air dan tidak bisa menjelaskan sifat basa dari zat seperti amonia ($NH_3$) yang tidak memiliki gugus $OH^-$ dalam rumusnya.

## 2. Teori Brønsted-Lowry (1923)
J.N. Brønsted dan T.M. Lowry mendefinisikan asam dan basa berdasarkan transfer proton ($H^+$).

<bronsted-animation></bronsted-animation>

*   **Asam Brønsted-Lowry:** Donor (pemberi) proton.
*   **Basa Brønsted-Lowry:** Akseptor (penerima) proton.

Teori ini memperkenalkan konsep **pasangan asam-basa konjugasi**. Perhatikan contoh reaksi berikut:

$$NH_3 + H_2O \\rightleftharpoons NH_4^+ + OH^-$$

*   **$NH_3$** menerima proton menjadi **$NH_4^+$** 
    ($NH_3$ = basa, $NH_4^+$ = asam konjugasi).
*   **$H_2O$** mendonorkan proton menjadi **$OH^-$** 
    ($H_2O$ = asam, $OH^-$ = basa konjugasi).

## 3. Teori Lewis (1923)
G.N. Lewis mendefinisikan asam dan basa berdasarkan transfer pasangan elektron.

*   **Asam Lewis:** Akseptor (penerima) pasangan elektron bebas.
*   **Basa Lewis:** Donor (pemberi) pasangan elektron bebas.

Teori ini adalah yang paling luas karena dapat menjelaskan reaksi yang tidak melibatkan transfer proton sama sekali, seperti pembentukan senyawa kompleks.

<lewis-animation></lewis-animation>
    `
  },
  {
    id: 'kekuatan',
    title: 'Kekuatan & Kesetimbangan Ion',
    icon: '⚖️',
    content: `
# Kekuatan Asam-Basa & Kesetimbangan Ion

Kekuatan suatu asam atau basa ditentukan oleh kemampuannya untuk terionisasi (terurai menjadi ion-ion) di dalam air.

<div class="flex flex-col md:flex-row gap-4 my-8">
<div class="flex-1 bg-red-50 p-6 rounded-xl border border-red-100 text-center shadow-sm relative overflow-hidden">
<div class="absolute -right-4 -top-4 text-6xl opacity-10">🔥</div>
<div class="text-4xl mb-3 animate-bounce">🔥</div>
<h4 class="font-black text-red-800 text-lg">Asam/Basa Kuat</h4>
<p class="text-sm text-red-600 mt-2 font-medium">Terionisasi 100% (α ≈ 1)<br/>Menghasilkan sangat banyak ion.</p>
<div class="mt-3 text-xs bg-white/60 p-2 rounded text-red-800 font-mono">Reaksi satu arah (→)</div>
</div>
<div class="flex-1 bg-orange-50 p-6 rounded-xl border border-orange-100 text-center shadow-sm relative overflow-hidden">
<div class="absolute -right-4 -top-4 text-6xl opacity-10">🕯️</div>
<div class="text-4xl mb-3">🕯️</div>
<h4 class="font-black text-orange-800 text-lg">Asam/Basa Lemah</h4>
<p class="text-sm text-orange-600 mt-2 font-medium">Terionisasi sebagian (0 &lt; α &lt; 1)<br/>Menghasilkan sedikit ion.</p>
<div class="mt-3 text-xs bg-white/60 p-2 rounded text-orange-800 font-mono">Reaksi kesetimbangan (⇌)</div>
</div>
</div>

## Derajat Ionisasi ($\\alpha$)
Derajat ionisasi adalah perbandingan antara jumlah zat yang mengion dengan jumlah zat mula-mula.

$$ \\alpha = \\frac{\\text{mol zat yang terionisasi}}{\\text{mol zat mula-mula}} $$

## Tetapan Kesetimbangan Air ($K_w$)
Air murni dapat mengalami autoionisasi dalam jumlah yang sangat kecil:

$$ H_2O_{(l)} \\rightleftharpoons H^+_{(aq)} + OH^-_{(aq)} $$

Tetapan kesetimbangan air ($K_w$) pada suhu $25^\\circ C$ adalah konstan:

$$ K_w = [H^+][OH^-] = 10^{-14} $$

## Tetapan Ionisasi Asam ($K_a$) dan Basa ($K_b$)
Untuk asam lemah ($HA$) dan basa lemah ($BOH$), kekuatan ionisasinya dinyatakan dengan tetapan $K_a$ dan $K_b$.

**Asam Lemah:**
$$ HA \\rightleftharpoons H^+ + A^- $$
$$ K_a = \\frac{[H^+][A^-]}{[HA]} $$

**Basa Lemah:**
$$ BOH \\rightleftharpoons B^+ + OH^- $$
$$ K_b = \\frac{[B^+][OH^-]}{[BOH]} $$

> **Catatan Penting:** Semakin besar nilai $K_a$ atau $K_b$, semakin banyak ion yang dihasilkan, sehingga semakin kuat sifat asam atau basa tersebut.
    `
  },
  {
    id: 'perhitungan',
    title: 'Perhitungan pH',
    icon: '🧮',
    content: `
# Perhitungan Derajat Keasaman (pH)

pH adalah singkatan dari *power of Hydrogen*. Konsep ini digunakan untuk menyatakan tingkat keasaman atau kebasaan suatu larutan dengan angka yang lebih sederhana.

<div class="my-6 aspect-video rounded-xl overflow-hidden shadow-lg border-4 border-white/50 bg-slate-100 flex items-center justify-center">
  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/LS67vS10O5Y" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<dynamic-ph-scale></dynamic-ph-scale>

## Rumus Dasar
Hubungan antara pH, pOH, dan konsentrasi ion:

$$ pH = -\\log [H^+] $$

$$ pOH = -\\log [OH^-] $$

$$ pH + pOH = 14 \\quad (\\text{pada } 25^\\circ C) $$

## 1. Asam Kuat dan Basa Kuat
Karena terionisasi sempurna, konsentrasi ion dapat dihitung langsung dari Molaritas awal dan valensi (jumlah ion $H^+$/$OH^-$).

*   **Asam Kuat:** 
$$ [H^+] = a \\times M_a $$
*(a = valensi asam, $M_a$ = molaritas asam)*

*   **Basa Kuat:** 
$$ [OH^-] = b \\times M_b $$
*(b = valensi basa, $M_b$ = molaritas basa)*

## 2. Asam Lemah dan Basa Lemah
Karena hanya terionisasi sebagian, kita menggunakan tetapan ionisasi ($K_a$ / $K_b$) atau derajat ionisasi ($\\alpha$).

*   **Asam Lemah:**
$$ [H^+] = \\sqrt{K_a \\times M_a} \\quad \\text{atau} \\quad [H^+] = \\alpha \\times M_a $$

*   **Basa Lemah:**
$$ [OH^-] = \\sqrt{K_b \\times M_b} \\quad \\text{atau} \\quad [OH^-] = \\alpha \\times M_b $$

---

### Contoh Soal:

Hitunglah pH larutan $CH_3COOH$ 0.1 M jika diketahui $K_a = 10^{-5}$!

**Jawab:**

Langkah 1: Hitung konsentrasi ion $H^+$ untuk asam lemah.

$$ [H^+] = \\sqrt{K_a \\times M_a} $$

$$ [H^+] = \\sqrt{10^{-5} \\times 10^{-1}} $$

$$ [H^+] = \\sqrt{10^{-6}} = 10^{-3} \\text{ M} $$

Langkah 2: Hitung pH dari konsentrasi ion $H^+$.

$$ pH = -\\log[H^+] $$

$$ pH = -\\log(10^{-3}) $$

$$ pH = 3 $$
    `
  },
  {
    id: 'netralisasi',
    title: 'Reaksi Netralisasi',
    icon: '💧',
    content: `
# Reaksi Netralisasi (Penggaraman)

Reaksi netralisasi adalah reaksi antara asam dan basa yang menghasilkan garam dan air. Reaksi ini disebut netralisasi karena sifat asam dan sifat basa saling menetralkan.

<div class="bg-slate-50 p-8 rounded-2xl my-8 border border-slate-200 flex flex-col items-center shadow-inner relative overflow-hidden">
<div class="relative w-64 h-64 flex flex-col items-center">
<!-- Buret (Titran) -->
<div class="absolute top-0 flex flex-col items-center z-20">
<div class="w-8 h-32 border-x-2 border-t-2 border-slate-400 rounded-t-md bg-white relative overflow-hidden">
<div class="absolute bottom-0 w-full h-24 bg-blue-200/80" style="animation: drainLiquid 4s infinite linear;"></div>
</div>
<!-- Keran Buret -->
<div class="w-12 h-3 bg-slate-400 rounded-sm z-10 flex items-center justify-end pr-1">
<div class="w-4 h-4 bg-slate-600 rounded-full"></div>
</div>
<div class="w-2 h-4 border-x-2 border-slate-400 bg-white"></div>
<!-- Tetesan Animasi -->
<div class="w-2 h-3 bg-blue-400 rounded-full absolute -bottom-6" style="animation: dropLiquid 1s infinite ease-in;"></div>
</div>
<!-- Label Titran -->
<div class="absolute top-10 left-0 text-right z-30">
<div class="text-sm font-bold text-blue-700">Titran</div>
<div class="text-[10px] text-slate-500 leading-tight">Larutan Standar<br/>(Misal: NaOH)</div>
</div>
<!-- Erlenmeyer (Titrat/Titer) -->
<div class="absolute bottom-0 flex flex-col items-center z-10">
<div class="w-6 h-8 border-x-2 border-slate-400 bg-white/50 z-10"></div>
<div class="w-24 h-20 border-2 border-slate-400 rounded-b-2xl border-t-0 relative overflow-hidden flex items-end justify-center" style="clip-path: polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%);">
<div class="w-full h-12 bg-pink-100/80" style="animation: colorChange 4s infinite alternate;"></div>
</div>
</div>
<!-- Label Titrat -->
<div class="absolute bottom-6 right-0 text-left z-30">
<div class="text-sm font-bold text-pink-700">Titrat (Titer)</div>
<div class="text-[10px] text-slate-500 leading-tight">Larutan Sampel<br/>(Misal: HCl)</div>
</div>
</div>
<p class="text-sm text-slate-600 mt-6 font-bold text-center">Ilustrasi Proses Titrasi Asam-Basa<br/><span class="font-normal text-xs">Perubahan warna pada Erlenmeyer menandakan Titik Akhir Titrasi</span></p>
<style>
@keyframes drainLiquid {
0% { height: 6rem; }
100% { height: 2rem; }
}
@keyframes dropLiquid {
0% { transform: translateY(0) scale(0.8); opacity: 0; }
50% { opacity: 1; }
100% { transform: translateY(60px) scale(1); opacity: 0; }
}
@keyframes colorChange {
0%, 70% { background-color: rgba(244, 244, 245, 0.8); }
80%, 100% { background-color: rgba(252, 165, 165, 0.8); }
}
</style>
</div>

## Persamaan Reaksi Umum

$$ \\text{Asam} + \\text{Basa} \\rightarrow \\text{Garam} + \\text{Air} $$

**Contoh Reaksi:**
Reaksi antara asam klorida ($HCl$) dan natrium hidroksida ($NaOH$):

$$ HCl_{(aq)} + NaOH_{(aq)} \\rightarrow NaCl_{(aq)} + H_2O_{(l)} $$

*(Asam Kuat + Basa Kuat $\\rightarrow$ Garam Netral + Air)*

## Titrasi Asam-Basa
Titrasi adalah metode analisis kuantitatif di laboratorium untuk menentukan konsentrasi suatu larutan asam atau basa dengan menggunakan larutan standar yang sudah diketahui konsentrasinya.

*   **Titrat:** Larutan yang ingin diketahui konsentrasinya (berada di dalam labu erlenmeyer di bawah).
*   **Titran:** Larutan standar yang menetes dari buret (di atas).
*   **Titik Ekuivalen:** Titik di mana mol asam tepat habis bereaksi dengan mol basa secara stoikiometri.
*   **Titik Akhir Titrasi:** Titik di mana indikator berubah warna, menandakan proses titrasi harus segera dihentikan.

Rumus dasar titrasi pada titik ekuivalen:

$$ V_a \\times M_a \\times a = V_b \\times M_b \\times b $$

*(V = Volume, M = Molaritas, a/b = Valensi asam/basa)*
    `
  },
  {
    id: 'hidrolisis',
    title: 'Hidrolisis Garam',
    icon: '🧂',
    content: `
# Hidrolisis Garam

Hidrolisis garam adalah reaksi penguraian garam oleh air. Ion-ion dari garam akan bereaksi dengan air membentuk asam lemah atau basa lemah asalnya.

> **Aturan Emas Hidrolisis:** Hanya ion yang berasal dari **asam lemah** atau **basa lemah** yang dapat terhidrolisis oleh air. Ion dari asam/basa kuat **TIDAK** terhidrolisis.

<div class="overflow-x-auto my-8 shadow-sm rounded-xl border border-slate-200">
<table class="min-w-full bg-white text-sm md:text-base">
<thead class="bg-slate-100 border-b border-slate-200">
<tr>
<th class="py-4 px-4 text-left font-black text-slate-700">Asam Pembentuk</th>
<th class="py-4 px-4 text-left font-black text-slate-700">Basa Pembentuk</th>
<th class="py-4 px-4 text-left font-black text-slate-700">Sifat Garam</th>
<th class="py-4 px-4 text-left font-black text-slate-700">pH</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-100">
<tr class="hover:bg-slate-50 transition-colors">
<td class="py-3 px-4 font-medium">Kuat</td>
<td class="py-3 px-4 font-medium">Kuat</td>
<td class="py-3 px-4 text-green-600 font-bold">Netral</td>
<td class="py-3 px-4 font-mono bg-slate-50">pH = 7</td>
</tr>
<tr class="hover:bg-slate-50 transition-colors">
<td class="py-3 px-4 font-medium">Kuat</td>
<td class="py-3 px-4 font-medium italic text-slate-500">Lemah</td>
<td class="py-3 px-4 text-red-600 font-bold">Asam</td>
<td class="py-3 px-4 font-mono bg-slate-50">pH < 7</td>
</tr>
<tr class="hover:bg-slate-50 transition-colors">
<td class="py-3 px-4 font-medium italic text-slate-500">Lemah</td>
<td class="py-3 px-4 font-medium">Kuat</td>
<td class="py-3 px-4 text-blue-600 font-bold">Basa</td>
<td class="py-3 px-4 font-mono bg-slate-50">pH > 7</td>
</tr>
<tr class="hover:bg-slate-50 transition-colors">
<td class="py-3 px-4 font-medium italic text-slate-500">Lemah</td>
<td class="py-3 px-4 font-medium italic text-slate-500">Lemah</td>
<td class="py-3 px-4 text-purple-600 font-bold">Tergantung Ka & Kb</td>
<td class="py-3 px-4 font-mono bg-slate-50">-</td>
</tr>
</tbody>
</table>
</div>

## 1. Garam dari Asam Kuat & Basa Kuat
*   **Contoh:** $NaCl$ (dari $HCl$ dan $NaOH$).
*   **Sifat:** Netral ($pH = 7$).
*   **Hidrolisis:** Tidak terhidrolisis.

## 2. Garam dari Asam Kuat & Basa Lemah
*   **Contoh:** $NH_4Cl$ (dari $HCl$ dan $NH_3$).
*   **Sifat:** Asam ($pH < 7$).
*   **Hidrolisis:** Hidrolisis parsial (kation $NH_4^+$ terhidrolisis menghasilkan $H^+$).

$$ [H^+] = \\sqrt{\\frac{K_w}{K_b} \\times [G] \\times x} $$
*(x = jumlah kation yang terhidrolisis)*

## 3. Garam dari Asam Lemah & Basa Kuat
*   **Contoh:** $CH_3COONa$ (dari $CH_3COOH$ dan $NaOH$).
*   **Sifat:** Basa ($pH > 7$).
*   **Hidrolisis:** Hidrolisis parsial (anion $CH_3COO^-$ terhidrolisis menghasilkan $OH^-$).

$$ [OH^-] = \\sqrt{\\frac{K_w}{K_a} \\times [G] \\times x} $$
*(x = jumlah anion yang terhidrolisis)*

## 4. Garam dari Asam Lemah & Basa Lemah
*   **Contoh:** $NH_4CN$ (dari $HCN$ dan $NH_3$).
*   **Sifat:** Bergantung pada nilai $K_a$ dan $K_b$.
    *   Jika $K_a > K_b$, sifat asam.
    *   Jika $K_a < K_b$, sifat basa.
    *   Jika $K_a = K_b$, sifat netral.
*   **Hidrolisis:** Hidrolisis total.

$$ [H^+] = \\sqrt{\\frac{K_w \\times K_a}{K_b}} $$
    `
  },
  {
    id: 'penyangga',
    title: 'Larutan Penyangga (Buffer)',
    icon: '🛡️',
    content: `
# Larutan Penyangga (Buffer)

Larutan penyangga adalah larutan yang dapat mempertahankan nilai pH-nya meskipun ditambahkan sedikit asam, sedikit basa, atau diencerkan.

<div class="flex flex-col md:flex-row gap-6 my-8">
<div class="flex-1 bg-emerald-50 p-6 rounded-xl border border-emerald-200 text-center shadow-sm">
<div class="w-12 h-12 bg-emerald-200 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">+ H⁺</div>
<h4 class="font-black text-emerald-800 mb-2">Ditambah Asam</h4>
<p class="text-sm text-emerald-700">Ion H⁺ tambahan akan langsung dinetralkan oleh komponen <strong>basa konjugasi</strong> dari larutan penyangga.</p>
<div class="mt-4 font-mono text-sm bg-white p-3 rounded-lg border border-emerald-100 shadow-inner">
H⁺ + A⁻ → HA
</div>
</div>
<div class="flex-1 bg-blue-50 p-6 rounded-xl border border-blue-200 text-center shadow-sm">
<div class="w-12 h-12 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">+ OH⁻</div>
<h4 class="font-black text-blue-800 mb-2">Ditambah Basa</h4>
<p class="text-sm text-blue-700">Ion OH⁻ tambahan akan langsung dinetralkan oleh komponen <strong>asam lemah</strong> dari larutan penyangga.</p>
<div class="mt-4 font-mono text-sm bg-white p-3 rounded-lg border border-blue-100 shadow-inner">
OH⁻ + HA → H₂O + A⁻
</div>
</div>
</div>

## 1. Penyangga Asam
Mempertahankan pH pada daerah asam ($pH < 7$).
*   **Komposisi:** Campuran Asam Lemah dan Basa Konjugasinya (atau garamnya).
*   **Contoh:** $CH_3COOH$ dan $CH_3COONa$.
*   **Rumus:**

$$ [H^+] = K_a \\times \\frac{\\text{mol Asam Lemah}}{\\text{mol Basa Konjugasi}} $$

## 2. Penyangga Basa
Mempertahankan pH pada daerah basa ($pH > 7$).
*   **Komposisi:** Campuran Basa Lemah dan Asam Konjugasinya (atau garamnya).
*   **Contoh:** $NH_3$ dan $NH_4Cl$.
*   **Rumus:**

$$ [OH^-] = K_b \\times \\frac{\\text{mol Basa Lemah}}{\\text{mol Asam Konjugasi}} $$

## Aplikasi dalam Kehidupan
Sistem penyangga sangat krusial dalam sistem biologis dan industri:
1.  **Darah Manusia:** Darah memiliki pH yang sangat stabil di kisaran 7.35 - 7.45. Hal ini dipertahankan oleh sistem penyangga Karbonat ($H_2CO_3 / HCO_3^-$) dan Fosfat ($H_2PO_4^- / HPO_4^{2-}$).
2.  **Obat-obatan:** Banyak obat tetes mata atau obat suntik yang menggunakan larutan penyangga agar sesuai dengan pH cairan tubuh dan tidak menimbulkan iritasi.
3.  **Industri:** Digunakan dalam proses fermentasi, pewarnaan kain, dan pengolahan limbah.
    `
  }
];

export const TheoryModule = ({ onComplete, onBack }: { onComplete: () => void, onBack: () => void }) => {
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState(TOPICS[0].id);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // AI Tutor State
  const [isTutorOpen, setIsTutorOpen] = useState(false);
  const [tutorMessage, setTutorMessage] = useState('');
  const [tutorHistory, setTutorHistory] = useState<{role: string, parts: {text: string}[]}[]>([]);
  const [isTutorLoading, setIsTutorLoading] = useState(false);

  // AI Quiz State
  const [quizData, setQuizData] = useState<any[] | null>(null);
  const [isQuizLoading, setIsQuizLoading] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [showQuizResults, setShowQuizResults] = useState(false);



  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // Reset quiz when topic changes
    setQuizData(null);
    setUserAnswers({});
    setShowQuizResults(false);
  }, [activeTopicId]);



  const handleTutorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tutorMessage.trim()) return;

    const newUserMsg = { role: 'user', parts: [{ text: tutorMessage }] };
    setTutorHistory(prev => [...prev, newUserMsg]);
    setTutorMessage('');
    setIsTutorLoading(true);

    try {
      const response = await geminiService.chatWithTutor(tutorMessage, tutorHistory);
      setTutorHistory(prev => [...prev, { role: 'model', parts: [{ text: response }] }]);
    } catch (error) {
      setTutorHistory(prev => [...prev, { role: 'model', parts: [{ text: "Maaf, saya sedang mengalami gangguan." }] }]);
    } finally {
      setIsTutorLoading(false);
    }
  };

  const handleGenerateQuiz = async () => {
    setIsQuizLoading(true);
    setQuizData(null);
    setUserAnswers({});
    setShowQuizResults(false);
    try {
      const activeTopic = TOPICS.find(t => t.id === activeTopicId);
      if (activeTopic) {
        const quiz = await geminiService.generateQuiz(activeTopic.content);
        setQuizData(quiz);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsQuizLoading(false);
    }
  };

  const activeTopic = TOPICS.find(t => t.id === activeTopicId) || TOPICS[0];
  const activeIndex = TOPICS.findIndex(t => t.id === activeTopicId);

  if (!isBookOpen) {
    return (
      <div className="min-h-screen pt-20 pb-10 px-4 md:px-8 bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center animate-in fade-in duration-1000">
        <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-100">
          <div className="md:w-1/2 p-12 flex flex-col justify-center bg-indigo-600 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
            <h1 className="text-4xl md:text-5xl font-serif font-black mb-4 relative z-10 leading-tight">Buku Digital<br/>Asam Basa</h1>
            <p className="text-indigo-100 text-lg mb-8 relative z-10">Pelajari konsep, teori, dan perhitungan asam basa secara interaktif dengan bantuan AI Tutor.</p>
            <div className="flex flex-col sm:flex-row gap-4 relative z-10">
              <button 
                onClick={() => setIsBookOpen(true)}
                className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                Buka Buku <span>📖</span>
              </button>
              <button 
                onClick={onBack}
                className="bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-800 transition-colors border border-indigo-500 text-center"
              >
                Kembali
              </button>
            </div>
          </div>
          <div className="md:w-1/2 bg-slate-50 p-12 flex flex-col justify-center">
            <h3 className="font-bold text-slate-800 mb-6 text-xl border-b border-slate-200 pb-2">Daftar Isi</h3>
            <div className="space-y-4">
              {TOPICS.map((topic, idx) => (
                <div key={topic.id} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-xl border border-slate-100">{topic.icon}</div>
                  <div>
                    <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Bab {idx + 1}</div>
                    <div className="font-medium text-slate-700">{topic.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 md:px-8 bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center animate-in fade-in duration-1000">
      
      {/* Header Section */}
      <div className="w-full max-w-5xl mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-serif font-black text-slate-800 tracking-tight drop-shadow-sm">Buku Digital Asam Basa</h1>
          <p className="text-slate-600 font-serif italic mt-2">Materi Lengkap Kimia Fase F</p>
        </div>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden w-full py-3 px-4 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 flex justify-between items-center shadow-sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span>Daftar Isi</span>
          <span>{isMobileMenuOpen ? '▲' : '▼'}</span>
        </button>
      </div>

      {/* Book Container */}
      <div className="w-full max-w-5xl flex flex-col md:flex-row h-[75vh] min-h-[600px] bg-[#fdfbf7] rounded-xl md:rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] relative overflow-hidden border border-slate-200">
        
        {/* Left Page: Table of Contents */}
        <div className={`
          ${isMobileMenuOpen ? 'flex' : 'hidden'} 
          md:flex flex-col w-full md:w-1/3 h-full bg-[#f4f1ea] border-r-2 border-slate-200 shadow-[inset_-10px_0_20px_rgba(0,0,0,0.03)] z-10
        `}>
          <div className="p-8 border-b border-slate-200/50">
            <h3 className="font-serif font-black text-slate-800 uppercase tracking-widest text-sm text-center">Daftar Isi</h3>
          </div>
          
          <div className="overflow-y-auto custom-scrollbar p-6 flex flex-col gap-3 flex-1">
            {TOPICS.map((topic, idx) => (
              <button
                key={topic.id}
                onClick={() => {
                  setActiveTopicId(topic.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`
                  w-full text-left px-5 py-4 rounded-xl font-serif transition-all flex items-center gap-4 border-b-2
                  ${activeTopicId === topic.id 
                    ? 'bg-indigo-600 text-white border-indigo-700 shadow-md scale-[1.02]' 
                    : 'bg-transparent text-slate-700 border-transparent hover:bg-slate-200/50'}
                `}
              >
                <span className="text-2xl opacity-90">{topic.icon}</span>
                <div className="flex flex-col">
                  <span className={`text-xs uppercase tracking-widest font-bold mb-1 ${activeTopicId === topic.id ? 'text-indigo-200' : 'text-slate-400'}`}>Bab {idx + 1}</span>
                  <span className="leading-tight font-bold">{topic.title}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="p-6 border-t border-slate-200/50 mt-auto">
            <button 
              onClick={() => setIsBookOpen(false)}
              className="w-full py-4 rounded-xl font-serif font-bold text-slate-600 hover:bg-slate-200 transition-colors border-2 border-slate-300 border-dashed"
            >
              ← Tutup Buku
            </button>
          </div>
        </div>

        {/* Book Spine (Desktop Only) */}
        <div className="hidden md:block absolute left-1/3 top-0 bottom-0 w-12 -ml-6 bg-gradient-to-r from-transparent via-black/5 to-transparent pointer-events-none z-20"></div>

        {/* Right Page: Content Area */}
        <div className="flex-1 h-full flex flex-col bg-[#faf8f5] shadow-[inset_10px_0_20px_rgba(0,0,0,0.01)] relative">
          
          {/* Page Content */}
          <div ref={contentRef} className="overflow-y-auto custom-scrollbar p-8 md:p-12 lg:p-16 flex-1 relative">
            


            <div className="prose prose-slate prose-lg max-w-none font-serif 
              prose-headings:font-black prose-h1:text-4xl prose-h1:text-indigo-900 prose-h1:mb-8 prose-h1:border-b-2 prose-h1:border-indigo-100 prose-h1:pb-4
              prose-h2:text-2xl prose-h2:text-slate-800 prose-h2:mt-12 prose-h2:border-b prose-h2:border-slate-200 prose-h2:pb-2
              prose-a:text-indigo-600 prose-strong:text-slate-900 
              prose-blockquote:border-l-4 prose-blockquote:border-indigo-400 prose-blockquote:bg-indigo-50/50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:italic prose-blockquote:text-slate-700
              prose-img:rounded-xl prose-img:shadow-md
              marker:text-slate-500
              [&_.katex-display]:overflow-x-auto [&_.katex-display]:overflow-y-hidden [&_.katex-display]:py-2
              [&_.katex]:whitespace-nowrap
              ">
              <ReactMarkdown 
                remarkPlugins={[remarkMath]}
                rehypePlugins={[rehypeKatex, rehypeRaw]}
                components={{
                  'dynamic-ph-scale': () => <DynamicPHScale />,
                  'arrhenius-animation': () => <ArrheniusAnimation />,
                  'bronsted-animation': () => <BronstedAnimation />,
                  'lewis-animation': () => <LewisAnimation />
                } as any}
              >
                {activeTopic.content}
              </ReactMarkdown>
            </div>

            {/* AI Quiz Section */}
            <div className="mt-16 pt-8 border-t-2 border-dashed border-indigo-200">
              <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="bg-indigo-600 text-white p-3 rounded-xl shadow-sm">
                    <HelpCircle size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-indigo-900 font-serif">Uji Pemahaman</h3>
                    <p className="text-sm text-indigo-700">Uji pemahamanmu tentang materi ini dengan menjawab beberapa pertanyaan.</p>
                  </div>
                </div>
                
                <button 
                  onClick={handleGenerateQuiz}
                  className="bg-white text-indigo-600 border border-indigo-200 font-bold py-3 px-6 rounded-xl shadow-sm hover:bg-indigo-50 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <Sparkles size={18} /> Mulai Uji Pemahaman
                </button>
              </div>
            </div>
          </div>
          
          {/* Bottom Navigation (Page Footer) */}
          <div className="p-6 border-t border-slate-200/50 flex justify-between items-center bg-[#faf8f5]">
            {activeIndex > 0 ? (
              <button 
                onClick={() => setActiveTopicId(TOPICS[activeIndex - 1].id)}
                className="px-6 py-3 rounded-full font-serif font-bold text-slate-600 hover:bg-slate-200 transition-colors flex items-center gap-2"
              >
                <span>←</span> Halaman Sebelumnya
              </button>
            ) : (
              <div></div>
            )}

            <div className="font-serif font-bold text-slate-400">
              Hal. {activeIndex + 1}
            </div>

            {activeIndex < TOPICS.length - 1 ? (
              <button 
                onClick={() => setActiveTopicId(TOPICS[activeIndex + 1].id)}
                className="px-6 py-3 rounded-full font-serif font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md transition-colors flex items-center gap-2"
              >
                Halaman Berikutnya <span>→</span>
              </button>
            ) : (
              <button 
                onClick={onComplete}
                className="px-6 py-3 rounded-full font-serif font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md transition-colors flex items-center gap-2"
              >
                Selesai Membaca <span>✓</span>
              </button>
            )}
          </div>
        </div>

      </div>

      {/* AI Quiz Modal */}
      {(isQuizLoading || quizData) && (
        <div className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-indigo-600 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <HelpCircle size={24} />
                <span className="font-bold font-serif text-lg">Uji Pemahaman</span>
              </div>
              <button 
                onClick={() => { setQuizData(null); setIsQuizLoading(false); }} 
                className="text-indigo-200 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar flex-1 bg-slate-50">
              {isQuizLoading && (
                <div className="flex flex-col items-center justify-center py-12 text-indigo-600 gap-4">
                  <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                </div>
              )}

              {quizData && quizData.length > 0 && (
                <div className="space-y-6">
                  {quizData.map((q, qIdx) => (
                    <div key={qIdx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                      <p className="font-bold text-slate-800 mb-4 font-serif text-lg">{qIdx + 1}. {q.question}</p>
                      <div className="space-y-3">
                        {q.options.map((opt: string, oIdx: number) => {
                          const isSelected = userAnswers[qIdx] === oIdx;
                          const isCorrect = q.correctAnswerIndex === oIdx;
                          const showResult = showQuizResults;
                          
                          let btnClass = "w-full text-left px-5 py-4 rounded-xl border-2 transition-all ";
                          if (showResult) {
                            if (isCorrect) btnClass += "bg-emerald-50 border-emerald-500 text-emerald-900 font-medium";
                            else if (isSelected && !isCorrect) btnClass += "bg-red-50 border-red-500 text-red-900 font-medium";
                            else btnClass += "bg-slate-50 border-slate-200 text-slate-500 opacity-50";
                          } else {
                            btnClass += isSelected ? "bg-indigo-50 border-indigo-500 text-indigo-900 font-medium" : "bg-white border-slate-200 hover:border-indigo-300 hover:bg-slate-50";
                          }

                          return (
                            <button 
                              key={oIdx}
                              disabled={showQuizResults}
                              onClick={() => setUserAnswers(prev => ({...prev, [qIdx]: oIdx}))}
                              className={btnClass}
                            >
                              <div className="flex items-center justify-between">
                                <span>{opt}</span>
                                {showResult && isCorrect && <CheckCircle2 size={20} className="text-emerald-500" />}
                                {showResult && isSelected && !isCorrect && <XCircle size={20} className="text-red-500" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      {showQuizResults && (
                        <div className="mt-5 p-4 bg-indigo-50 rounded-xl text-sm text-indigo-800 border border-indigo-100 leading-relaxed">
                          <strong className="block mb-1 text-indigo-900">Penjelasan:</strong> {q.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {quizData && quizData.length > 0 && (
              <div className="p-4 bg-white border-t border-slate-200">
                {!showQuizResults ? (
                  <button 
                    onClick={() => setShowQuizResults(true)}
                    disabled={Object.keys(userAnswers).length !== quizData.length}
                    className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-lg"
                  >
                    Cek Jawaban
                  </button>
                ) : (
                  <button 
                    onClick={handleGenerateQuiz}
                    className="w-full py-4 bg-white text-indigo-600 border-2 border-indigo-200 font-bold rounded-xl shadow-sm hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2 text-lg"
                  >
                    <Sparkles size={20} /> Buat Kuis Baru
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* AI Tutor FAB */}
      <div className="fixed bottom-6 right-6 z-50">
        {isTutorOpen ? (
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-80 sm:w-96 h-[500px] flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
            <div className="bg-indigo-600 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bot size={24} />
                <span className="font-bold font-serif">KimiaBot Tutor</span>
              </div>
              <button onClick={() => setIsTutorOpen(false)} className="text-indigo-200 hover:text-white">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 bg-slate-50 flex flex-col gap-3 custom-scrollbar">
              {tutorHistory.length === 0 && (
                <div className="bg-indigo-100 text-indigo-800 p-3 rounded-xl rounded-tl-sm text-sm self-start max-w-[85%]">
                  Halo! Saya KimiaBot. Ada bagian dari materi <strong>{activeTopic.title}</strong> yang kurang jelas? Tanyakan saja padaku!
                </div>
              )}
              {tutorHistory.map((msg, idx) => (
                <div key={idx} className={`p-3 rounded-xl text-sm max-w-[85%] ${msg.role === 'user' ? 'bg-indigo-600 text-white self-end rounded-tr-sm' : 'bg-white border border-slate-200 text-slate-700 self-start rounded-tl-sm shadow-sm'}`}>
                  <ReactMarkdown>{msg.parts[0].text}</ReactMarkdown>
                </div>
              ))}
              {isTutorLoading && (
                <div className="bg-white border border-slate-200 text-slate-500 p-3 rounded-xl rounded-tl-sm text-sm self-start flex items-center gap-2 shadow-sm">
                  <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                  Mengetik...
                </div>
              )}
            </div>

            <form onSubmit={handleTutorSubmit} className="p-3 bg-white border-t border-slate-200 flex gap-2">
              <input 
                type="text" 
                value={tutorMessage}
                onChange={(e) => setTutorMessage(e.target.value)}
                placeholder="Tanya sesuatu..." 
                className="flex-1 bg-slate-100 border-transparent focus:bg-white focus:border-indigo-400 focus:ring-0 rounded-xl px-4 py-2 text-sm"
              />
              <button 
                type="submit" 
                disabled={isTutorLoading || !tutorMessage.trim()}
                className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-colors"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        ) : (
          <div className="relative flex items-center">
            {/* Chat Bubble Hint */}
            <div className="absolute right-full mr-4 bg-white text-slate-800 text-sm font-bold py-3 px-5 rounded-2xl rounded-br-sm shadow-xl border border-slate-100 whitespace-nowrap animate-in fade-in slide-in-from-right-4 duration-500">
              Kamu bisa gunakan aku<br/>untuk memahami materi!
              <div className="absolute bottom-2 -right-2 border-4 border-transparent border-l-white"></div>
            </div>
            
            <button 
              onClick={() => setIsTutorOpen(true)}
              className="bg-indigo-600 text-white p-4 rounded-full shadow-2xl hover:bg-indigo-700 hover:scale-105 transition-all flex items-center justify-center group relative z-10"
            >
              <Bot size={28} />
              <span className="absolute -top-2 -right-2 bg-red-500 w-3 h-3 rounded-full animate-ping"></span>
              <span className="absolute -top-2 -right-2 bg-red-500 w-3 h-3 rounded-full border-2 border-white"></span>
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
