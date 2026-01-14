
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { UserProfile } from '../types';
import { 
  Users, BookOpen, Calendar, ClipboardList, Settings, Bell, Award, 
  ChevronRight, Home, Sparkles, ArrowRight, Wifi, WifiOff, MessageSquare, 
  Briefcase, GraduationCap, Layout
} from 'lucide-react';
import AiTutorView from './features/AiTutorView';
import AttendanceView from './features/AttendanceView';
import ResultsView from './features/ResultsView';
import StudentInfoView from './features/StudentInfoView';
import NoticeBoard from './features/NoticeBoard';
import EBookLibrary from './features/EBookLibrary';
import ProfileUpdateView from './features/ProfileUpdateView';
import SettingsView from './features/SettingsView';

interface DashboardProps {
  user: UserProfile;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'MAIN' | 'ATTENDANCE' | 'RESULTS' | 'STUDENTS' | 'AI' | 'LIBRARY' | 'NOTICES' | 'SETTINGS' | 'PROFILE_EDIT'>('MAIN');
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
    };
  }, []);

  const menuItems = [
    { id: 'ATTENDANCE', label: t('attendance'), icon: <Calendar />, color: 'bg-emerald-50 text-emerald-700', roles: ['HEADMASTER', 'TEACHER'] },
    { id: 'RESULTS', label: t('results'), icon: <ClipboardList />, color: 'bg-amber-50 text-amber-700', roles: ['HEADMASTER', 'TEACHER', 'STUDENT'] },
    { id: 'STUDENTS', label: language === 'bn' ? 'শিক্ষার্থী ও স্টাফ' : 'Directory', icon: <Users />, color: 'bg-blue-50 text-blue-700', roles: ['HEADMASTER', 'TEACHER', 'OFFICE_STAFF', 'STUDENT'] },
    { id: 'AI', label: 'এআই টিউটর', icon: <Sparkles />, color: 'bg-purple-50 text-purple-700', roles: ['TEACHER', 'STUDENT'] },
    { id: 'LIBRARY', label: 'ই-লাইব্রেরি', icon: <BookOpen />, color: 'bg-indigo-50 text-indigo-700', roles: ['HEADMASTER', 'TEACHER', 'STUDENT'] },
    { id: 'NOTICES', label: 'নোটিশ বোর্ড', icon: <Bell />, color: 'bg-rose-50 text-rose-700', roles: ['HEADMASTER', 'TEACHER', 'STUDENT', 'OFFICE_STAFF'] },
  ].filter(item => item.roles.includes(user.role));

  const renderContent = () => {
    switch (activeTab) {
      case 'ATTENDANCE': return <AttendanceView user={user} onBack={() => setActiveTab('MAIN')} />;
      case 'RESULTS': return <ResultsView user={user} onBack={() => setActiveTab('MAIN')} />;
      case 'STUDENTS': return <StudentInfoView user={user} onBack={() => setActiveTab('MAIN')} />;
      case 'AI': return <AiTutorView user={user} onBack={() => setActiveTab('MAIN')} />;
      case 'LIBRARY': return <EBookLibrary user={user} onBack={() => setActiveTab('MAIN')} />;
      case 'NOTICES': return <NoticeBoard user={user} onBack={() => setActiveTab('MAIN')} />;
      case 'PROFILE_EDIT': return <ProfileUpdateView user={user} onBack={() => setActiveTab('SETTINGS')} />;
      case 'SETTINGS': return (
        <SettingsView 
          user={user} 
          onLogout={onLogout} 
          onEditProfile={() => setActiveTab('PROFILE_EDIT')}
          onBack={() => setActiveTab('MAIN')} 
        />
      );
      default: return (
        <div className="animate-in fade-in h-full bg-gray-50 pb-24">
          <div className="nagad-gradient px-6 pt-12 pb-24 relative overflow-hidden rounded-b-[3.5rem] shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
            
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img src={user.photo} alt="Profile" className="w-14 h-14 object-cover rounded-2xl border-2 border-white/20 shadow-lg" />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-emerald-900 rounded-full"></div>
                </div>
                <div>
                  <h2 className="text-white text-xl font-black leading-tight">{language === 'bn' ? user.nameBn : user.nameEn}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-emerald-100 text-[9px] font-black bg-white/10 px-2.5 py-1 rounded-full backdrop-blur-md uppercase tracking-widest">
                      {t(user.role.toLowerCase() as any)}
                    </span>
                    {user.class && <span className="text-white/60 text-[9px] font-bold">শ্রেণি: {user.class}</span>}
                  </div>
                </div>
              </div>
              <button onClick={() => setActiveTab('NOTICES')} className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white backdrop-blur-md border border-white/10 active:scale-90 transition-all">
                <Bell size={22} />
              </button>
            </div>

            <div className="bg-white rounded-[2.5rem] p-6 mt-8 shadow-2xl relative z-10 nagad-card border border-emerald-50">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-[10px] font-black text-emerald-900/40 uppercase tracking-[0.2em] mb-1">{t('masterCode')}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-emerald-950">{user.schoolId}</span>
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-black text-[8px] uppercase tracking-tighter border ${isOnline ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-amber-50 text-amber-700 border-amber-100'}`}>
                      {isOnline ? <><Wifi size={10} /> {t('online')}</> : <><WifiOff size={10} /> {t('offline')}</>}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-1">সেশন</p>
                  <span className="text-sm font-black text-gray-400">২০২৫-২৬</span>
                </div>
              </div>

              <div className="flex items-end justify-between border-t border-gray-50 pt-5">
                <div className="flex gap-8">
                  <div>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">{t('todayAttendance')}</p>
                    <span className="text-4xl font-black text-emerald-950 tracking-tighter">৯৪%</span>
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">মোট শিক্ষার্থী</p>
                    <span className="text-4xl font-black text-emerald-900 tracking-tighter">৫১২</span>
                  </div>
                </div>
                <button onClick={() => setActiveTab('STUDENTS')} className="w-12 h-12 nagad-gradient text-white rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-100 active:scale-90 transition-all">
                  <ArrowRight size={24} />
                </button>
              </div>
            </div>
          </div>

          <div className="px-6 -mt-8 relative z-20">
            <div className="grid grid-cols-3 gap-3">
              {menuItems.map(item => (
                <button 
                  key={item.id} 
                  onClick={() => setActiveTab(item.id as any)} 
                  className="flex flex-col items-center justify-center p-5 rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-all duration-300"
                >
                  <div className={`${item.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-3 shadow-inner`}>
                    {React.cloneElement(item.icon as React.ReactElement, { size: 28 })}
                  </div>
                  <span className="font-black text-emerald-950 text-[11px] text-center leading-tight">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-8 bg-white rounded-[2.5rem] p-6 border border-gray-100 shadow-sm relative overflow-hidden group">
              <div className="absolute -right-8 -bottom-8 text-emerald-50 opacity-10 group-hover:scale-110 transition-transform duration-700"><Layout size={120} /></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[11px] font-black text-emerald-900 uppercase tracking-widest flex items-center gap-2">
                    <Award size={14} className="text-amber-500" /> আজকের রুটিন
                  </h3>
                  <button className="text-[10px] font-black text-emerald-600 underline">সব দেখুন</button>
                </div>
                <div className="space-y-3">
                   <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-[10px] text-emerald-900 shadow-sm">০৯:০০</div>
                      <div>
                        <p className="text-[11px] font-black text-emerald-950">বাংলা ১ম পত্র</p>
                        <p className="text-[9px] font-bold text-gray-400">ক-শাখা | শিক্ষক: আব্দুর রাজ্জাক</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-4 p-3 bg-emerald-900 text-white rounded-2xl shadow-lg">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-black text-[10px] shadow-sm">১০:০০</div>
                      <div>
                        <p className="text-[11px] font-black">গণিত (চলমান)</p>
                        <p className="text-[9px] font-bold opacity-60">খ-শাখা | শিক্ষক: আপনি</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="flex-1 overflow-y-auto scrollbar-hide bg-gray-50">
        {renderContent()}
      </div>
      
      <nav className="bg-white/95 backdrop-blur-2xl border-t border-gray-100 flex justify-around py-4 px-8 sticky bottom-0 z-50 rounded-t-[3rem] shadow-[0_-15px_40px_rgba(0,0,0,0.04)] pb-safe">
        <button onClick={() => setActiveTab('MAIN')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${activeTab === 'MAIN' ? 'text-emerald-800 scale-110' : 'text-gray-300 hover:text-emerald-600'}`}>
          <Home size={24} strokeWidth={activeTab === 'MAIN' ? 2.5 : 2} />
          <span className="text-[9px] font-black uppercase tracking-widest">{t('home')}</span>
        </button>
        <button onClick={() => setActiveTab('AI')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${activeTab === 'AI' ? 'text-emerald-800 scale-110' : 'text-gray-300 hover:text-emerald-600'}`}>
          <MessageSquare size={24} strokeWidth={activeTab === 'AI' ? 2.5 : 2} />
          <span className="text-[9px] font-black uppercase tracking-widest">জিজ্ঞাসা</span>
        </button>
        <button onClick={() => setActiveTab('SETTINGS')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${activeTab === 'SETTINGS' ? 'text-emerald-800 scale-110' : 'text-gray-300 hover:text-emerald-600'}`}>
          <Settings size={24} strokeWidth={activeTab === 'SETTINGS' ? 2.5 : 2} />
          <span className="text-[9px] font-black uppercase tracking-widest">{t('settings')}</span>
        </button>
      </nav>
    </div>
  );
};

export default Dashboard;
