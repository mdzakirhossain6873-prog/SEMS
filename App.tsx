
import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { UserProfile } from './types';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Registration from './pages/Registration';
import PublicSearch from './pages/PublicSearch';
import ForgotPassword from './pages/ForgotPassword';
import { SLOGAN, SLOGAN_EN } from './constants';
import { Wifi, WifiOff } from 'lucide-react';

const Main: React.FC = () => {
  const { language, t } = useLanguage();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [view, setView] = useState<'LOGIN' | 'REGISTER' | 'DASHBOARD' | 'PUBLIC' | 'FORGOT_PASSWORD'>('LOGIN');
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const savedUser = localStorage.getItem('sems_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setView('DASHBOARD');
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('sems_user');
    setUser(null);
    setView('LOGIN');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-start sm:items-center">
      {/* Network Status Indicator */}
      {!isOnline && (
        <div className="bg-amber-600 text-white text-[10px] font-black py-1 px-4 flex items-center justify-center gap-2 fixed top-0 w-full z-[200] animate-pulse">
          <WifiOff size={12} /> {language === 'bn' ? 'অফলাইন মোড' : 'Offline Mode'}
        </div>
      )}
      
      {/* App Container - Responsive Shell */}
      <div className="w-full max-w-md bg-white min-h-screen sm:min-h-[850px] sm:max-h-[90vh] sm:rounded-[3rem] sm:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden relative flex flex-col">
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          {view === 'LOGIN' && (
            <Login 
              onLogin={(u) => { setUser(u); setView('DASHBOARD'); }} 
              onGoToRegister={() => setView('REGISTER')} 
              onGoToPublic={() => setView('PUBLIC')}
              onForgotPassword={() => setView('FORGOT_PASSWORD')}
            />
          )}
          {view === 'REGISTER' && (
            <Registration onBack={() => setView('LOGIN')} onRegistered={() => setView('LOGIN')} />
          )}
          {view === 'PUBLIC' && (
            <PublicSearch onBack={() => setView('LOGIN')} />
          )}
          {view === 'FORGOT_PASSWORD' && (
            <ForgotPassword onBack={() => setView('LOGIN')} onSuccess={() => setView('LOGIN')} />
          )}
          {view === 'DASHBOARD' && user && (
            <Dashboard user={user} onLogout={handleLogout} />
          )}
        </main>

        <footer className="bg-white text-gray-400 py-4 text-center text-xs border-t border-gray-100 sticky bottom-0 z-[5] sm:relative">
          <p className="font-bold text-gray-500 opacity-60">
            {language === 'bn' ? SLOGAN : SLOGAN_EN}
          </p>
        </footer>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Main />
    </LanguageProvider>
  );
};

export default App;
