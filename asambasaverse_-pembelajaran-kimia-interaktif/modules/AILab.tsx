import React, { useState, useRef } from 'react';
import { geminiService } from '../services/geminiService';
import { Loader2, Video, Search, Zap, Upload } from 'lucide-react';
import Markdown from 'react-markdown';

export const AILabModule = ({ onBack }: { onBack: () => void }) => {
  const [activeTab, setActiveTab] = useState<'video' | 'search'>('video');

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 md:px-8 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="p-2 bg-white rounded-full shadow hover:bg-slate-100 transition-colors">
            ←
          </button>
          <h1 className="text-2xl md:text-4xl font-black text-slate-800">AI Lab <span className="text-blue-600">AsamBasaVerse</span></h1>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button 
            onClick={() => setActiveTab('video')}
            className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 transition-all ${activeTab === 'video' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
          >
            <Video size={20} /> Analisis Video
          </button>
          <button 
            onClick={() => setActiveTab('search')}
            className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 transition-all ${activeTab === 'search' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
          >
            <Search size={20} /> Pencarian Fakta
          </button>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-slate-100 min-h-[500px]">
          {activeTab === 'video' && <VideoAnalysisLab />}
          {activeTab === 'search' && <SearchLab />}
        </div>
      </div>
    </div>
  );
};

const VideoAnalysisLab = () => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('Jelaskan reaksi asam-basa, perubahan warna indikator, atau fenomena pH yang terjadi dalam video ini secara detail.');
  const [analysis, setAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 20 * 1024 * 1024) {
        setError('Ukuran video terlalu besar. Maksimal 20MB untuk demo ini.');
        return;
      }
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
      setError('');
      setAnalysis('');
    }
  };

  const handleAnalyze = async () => {
    if (!videoFile) return;
    setIsAnalyzing(true);
    setError('');
    
    try {
      // Convert file to base64
      const reader = new FileReader();
      reader.readAsDataURL(videoFile);
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        try {
          const result = await geminiService.analyzeVideo(base64, videoFile.type, prompt);
          setAnalysis(result);
        } catch (err: any) {
          setError(err.message || 'Gagal menganalisis video.');
        } finally {
          setIsAnalyzing(false);
        }
      };
    } catch (err: any) {
      setError('Gagal memproses file video.');
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-black text-slate-800 mb-2">Analisis Video Eksperimen</h3>
          <p className="text-sm text-slate-500 font-medium">Unggah video eksperimen kimia dan biarkan Gemini Pro menganalisisnya.</p>
        </div>

        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-indigo-300 bg-indigo-50/50 rounded-2xl p-6 text-center cursor-pointer hover:bg-indigo-50 transition-colors"
        >
          <input 
            type="file" 
            accept="video/mp4,video/webm,video/quicktime" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleFileChange}
          />
          <Upload size={40} className="mx-auto text-indigo-400 mb-4" />
          <p className="font-bold text-indigo-900 mb-1">Klik untuk mengunggah video</p>
          <p className="text-sm text-indigo-500">MP4, WebM, MOV (Maks 20MB)</p>
        </div>

        {videoPreview && (
          <div className="relative rounded-2xl overflow-hidden bg-black flex items-center justify-center h-48 md:h-64">
            <video src={videoPreview} controls className="max-w-full max-h-full object-contain" />
          </div>
        )}

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Instruksi Analisis</label>
          <textarea 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none h-24"
          />
        </div>

        <button 
          onClick={handleAnalyze}
          disabled={!videoFile || isAnalyzing}
          className="w-full py-3 bg-indigo-600 text-white rounded-xl font-black text-base hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
        >
          {isAnalyzing ? <Loader2 className="animate-spin" /> : <Search />}
          {isAnalyzing ? 'Menganalisis...' : 'Mulai Analisis'}
        </button>

        {error && (
          <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold border border-red-100">
            {error}
          </div>
        )}
      </div>

      <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 h-full">
        <h4 className="text-base font-black text-slate-800 mb-4 flex items-center gap-2">
          <span className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><Search size={16} /></span>
          Hasil Analisis
        </h4>
        
        {isAnalyzing ? (
          <div className="flex flex-col items-center justify-center h-64 text-indigo-500">
            <Loader2 size={40} className="animate-spin mb-4" />
            <p className="font-bold animate-pulse">Gemini Pro sedang mengamati video...</p>
          </div>
        ) : analysis ? (
          <div className="prose prose-indigo max-w-none">
            <Markdown>{analysis}</Markdown>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400">
            <p className="font-medium text-center">Hasil analisis akan muncul di sini setelah video diproses.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const SearchLab = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<{text: string, sources: any[]} | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isQuick, setIsQuick] = useState(false);

  const handleSearch = async (quick: boolean) => {
    if (!query) return;
    setIsSearching(true);
    setIsQuick(quick);
    setResult(null);
    
    try {
      if (quick) {
        const answer = await geminiService.quickAnswer(query);
        setResult({ text: answer, sources: [] });
      } else {
        const res = await geminiService.searchFact(query);
        setResult(res);
      }
    } catch (err) {
      setResult({ text: 'Terjadi kesalahan saat mencari informasi.', sources: [] });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-black text-slate-800 mb-2">Pencarian Fakta Kimia</h3>
        <p className="text-sm text-slate-500 font-medium">Cari informasi terbaru dengan Search Grounding atau dapatkan jawaban instan.</p>
      </div>

      <div className="relative">
          <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch(false)}
          placeholder="Tanyakan tentang pH, indikator alami, atau teori asam-basa (misal: Mengapa kol ungu bisa jadi indikator?)..."
          className="w-full p-4 pl-12 rounded-full bg-white border-2 border-blue-100 shadow-sm focus:ring-4 focus:ring-blue-500/20 focus:border-blue-400 outline-none text-base font-medium transition-all"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400" size={20} />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button 
          onClick={() => handleSearch(false)}
          disabled={!query || isSearching}
          className="px-6 py-3 bg-indigo-600 text-white rounded-full font-black text-sm hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2 shadow-md shadow-indigo-200"
        >
          {isSearching && !isQuick ? <Loader2 className="animate-spin" /> : <Search size={18} />}
          Penelusuran Mendalam (Grounded)
        </button>
        <button 
          onClick={() => handleSearch(true)}
          disabled={!query || isSearching}
          className="px-6 py-3 bg-amber-500 text-white rounded-full font-black text-sm hover:bg-amber-600 disabled:opacity-50 transition-colors flex items-center justify-center gap-2 shadow-md shadow-amber-200"
        >
          {isSearching && isQuick ? <Loader2 className="animate-spin" /> : <Zap size={18} />}
          Jawaban Cepat (Flash Lite)
        </button>
      </div>

      {result && (
        <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 mt-6 animate-in fade-in slide-in-from-bottom-4">
          <div className="prose prose-indigo max-w-none mb-4 text-sm">
            <Markdown>{result.text}</Markdown>
          </div>
          
          {result.sources && result.sources.length > 0 && (
            <div className="mt-6 pt-4 border-t border-slate-200">
              <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Sumber Referensi</h5>
              <div className="flex flex-wrap gap-2">
                {result.sources.map((source: any, idx: number) => {
                  const uri = source.web?.uri;
                  const title = source.web?.title;
                  if (!uri) return null;
                  return (
                    <a 
                      key={idx} 
                      href={uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 transition-colors max-w-xs truncate"
                    >
                      {title || uri}
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
