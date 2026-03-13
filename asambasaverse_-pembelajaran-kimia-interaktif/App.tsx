
import React, { useState, useEffect } from 'react';
import { AppRoute } from './types';
import { Header, FloatingSidebar } from './components/UI';
import { LandingModule } from './modules/Landing';
import { DashboardModule } from './modules/Dashboard';
import { TheoryModule } from './modules/Theory';
import { ExplorationModule } from './modules/Exploration';
import { ReactivityModule } from './modules/Reactivity';
import { QuizModule } from './modules/Quiz';
import { RefleksiModule } from './modules/Refleksi';
import { AILabModule } from './modules/AILab';
import { AITutor } from './components/AITutor';

const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(AppRoute.LANDING);
  const [lastQuizScore, setLastQuizScore] = useState(0);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [route]);

  const handleQuizComplete = (score: number) => {
    setLastQuizScore(score);
    setRoute(AppRoute.REFLEKSI);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-indigo-200 overflow-x-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-[#0f172a] flex flex-col">
      {/* 
        Design the interface using a fully responsive layout that automatically adapts to desktop, tablet, and mobile screen sizes while maintaining readability, proper spacing, and interactive usability.
        Ensure the learning interface maintains balanced proportions, readable text, and properly scaled interactive elements across all screen sizes.
      */}
      {route !== AppRoute.LANDING && (
        <Header 
          onNavigate={setRoute} 
        />
      )}
      {route !== AppRoute.LANDING && (
        <FloatingSidebar 
          onNavigate={setRoute} 
          currentRoute={route} 
        />
      )}
      
      <main className="flex-1 transition-all duration-500 w-full max-w-7xl mx-auto">
        {route === AppRoute.LANDING && (
          <LandingModule 
            onStart={() => setRoute(AppRoute.MODULE1)} 
          />
        )}
        {route === AppRoute.MODULE1 && (
          <DashboardModule 
            onNext={() => setRoute(AppRoute.THEORY)} 
            onAILab={() => setRoute(AppRoute.AILAB)}
          />
        )}
        {route === AppRoute.THEORY && (
          <TheoryModule 
            onComplete={() => setRoute(AppRoute.EXPLORATION)} 
            onBack={() => setRoute(AppRoute.MODULE1)} 
          />
        )}
        {route === AppRoute.EXPLORATION && (
          <ExplorationModule 
            onBack={() => setRoute(AppRoute.THEORY)} 
            onNext={() => setRoute(AppRoute.REACTIVITY)} 
          />
        )}
        {route === AppRoute.REACTIVITY && (
          <ReactivityModule 
            onBack={() => setRoute(AppRoute.EXPLORATION)} 
            onNext={() => setRoute(AppRoute.QUIZ)} 
          />
        )}
        {route === AppRoute.QUIZ && (
          <QuizModule 
            onBack={() => setRoute(AppRoute.REACTIVITY)} 
            onComplete={handleQuizComplete} 
          />
        )}
        {route === AppRoute.REFLEKSI && (
          <RefleksiModule 
            score={lastQuizScore} 
            onBack={() => setRoute(AppRoute.QUIZ)} 
            onFinish={() => setRoute(AppRoute.LANDING)} 
          />
        )}
        {route === AppRoute.AILAB && (
          <AILabModule 
            onBack={() => setRoute(AppRoute.MODULE1)} 
          />
        )}
      </main>

      {route !== AppRoute.LANDING && (
        <footer className="py-24 text-center text-[11px] font-black uppercase tracking-[0.2em] text-blue-400/60">
           © 2025 Aplikasi Kimia Asam Basa — by Alya N. Karina
        </footer>
      )}

      {route !== AppRoute.THEORY && <AITutor />}
    </div>
  );
};

export default App;
