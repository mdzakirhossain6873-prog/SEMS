
import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { UserProfile } from '../../types';
import { 
  Settings, UserCircle, Globe, Moon, Sun, LogOut, 
  ChevronRight, ShieldCheck, Bell, Info, ArrowLeft 
} from 'lucide-react';

interface SettingsViewProps {
  user: UserProfile;
  onLogout: () => void;
  onEditProfile: () => void;
  onBack: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ user, onLogout, onEditProfile, onBack }) => {
  const { t, language, setLanguage } = useLanguage();
  const [darkMode, setDarkMode] = useState(false);

  const SettingItem = ({ 
    icon: Icon, 
    label, 
    value, 
    onClick, 
    color = "text-emerald-900",
    bgColor = "bg-emerald-50",
    showArrow = true 
  }: { 
    icon: any, 
    label: string, 
    value?: string, 
    onClick?: () => void,
    color?: string,
    bgColor?: string,
    showArrow?: boolean
  }) => (
    <button 
      onClick={onClick}
      className="w-full bg-white p-5 rounded-3xl border border-gray-100 flex justify-between items-center shadow-sm active:scale-[0.98] transition-all mb-3"
    >
      <div className="flex items-center gap-4">
        <div className={`p-3 ${bgColor} ${color} rounded-2xl`}>
          <Icon size={20} />
        </div>
        <div className="text-left">
          <span className="font-black text-emerald-950 text-sm block">{label}</span>
          {value && <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{value}</span>}
        </div>
      </div>
      {showArrow && <ChevronRight size={18} className="text-gray-300" />}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50/50 pb-32">
      {/* Header */}
      <div className="bg-white p-6 flex items-center gap-4 border-b border-gray-100 sticky top-0 z-50">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
          <ArrowLeft className="text-emerald-900" />
        </button>
        <h2 className="text-xl font-black text-emerald-950">{t('settings')}</h2>
      </div>

      <div className="p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* User Brief */}
        <div className="bg-white p-6 rounded-[2.5rem] border border-emerald-50 shadow-xl mb-8 flex items-center gap-4">
          <img src={user.photo} alt="Profile" className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-50 shadow-sm" />
          <div>
            <h3 className="font-black text-emerald-950 text-lg leading-tight">{language === 'bn' ? user.nameBn : user.nameEn}</h3>
            <p className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mt-1 inline-block uppercase tracking-widest">
              {t(user.role.toLowerCase() as any)}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2 mb-3">সাধারণ সেটিংস (General)</p>
          
          <SettingItem 
            icon={UserCircle} 
            label={t('updateProfile')} 
            value={language === 'bn' ? "ব্যক্তিগত ও পেশাগত তথ্য" : "Personal & Professional Info"}
            onClick={onEditProfile}
            color="text-amber-600"
            bgColor="bg-amber-50"
          />

          <SettingItem 
            icon={Globe} 
            label={t('language')} 
            value={language === 'bn' ? "বাংলা ভাষা সচল" : "English Active"}
            onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
            color="text-blue-600"
            bgColor="bg-blue-50"
          />

          <SettingItem 
            icon={darkMode ? Sun : Moon} 
            label={darkMode ? (language === 'bn' ? "লাইট মোড" : "Light Mode") : (language === 'bn' ? "ডার্ক মোড" : "Dark Mode")}
            value={darkMode ? (language === 'bn' ? "উজ্জ্বল স্ক্রিন" : "Bright Screen") : (language === 'bn' ? "রাতের জন্য আরামদায়ক" : "Comfortable for night")}
            onClick={() => setDarkMode(!darkMode)}
            color="text-indigo-600"
            bgColor="bg-indigo-50"
            showArrow={false}
          />
        </div>

        <div className="space-y-2 mt-8">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2 mb-3">অ্যাপ্লিকেশন (App Info)</p>
          
          <SettingItem 
            icon={Bell} 
            label={language === 'bn' ? "নোটিফিকেশন সেটিংস" : "Notifications"} 
            color="text-rose-600"
            bgColor="bg-rose-50"
          />

          <SettingItem 
            icon={ShieldCheck} 
            label={language === 'bn' ? "নিরাপত্তা ও গোপনীয়তা" : "Security & Privacy"} 
            color="text-emerald-600"
            bgColor="bg-emerald-50"
          />

          <SettingItem 
            icon={Info} 
            label={language === 'bn' ? "আমাদের সম্পর্কে" : "About Us"} 
            color="text-gray-600"
            bgColor="bg-gray-50"
          />
        </div>

        {/* Logout Section */}
        <div className="mt-12">
          <button 
            onClick={onLogout}
            className="w-full bg-rose-50 border border-rose-100 p-6 rounded-[2.5rem] flex items-center justify-center gap-3 text-rose-600 font-black shadow-sm active:scale-95 transition-all group"
          >
            <div className="p-2 bg-rose-600 text-white rounded-xl group-hover:rotate-12 transition-transform">
              <LogOut size={20} />
            </div>
            <span className="text-lg">{t('logout')}</span>
          </button>
          <p className="text-center text-[10px] font-bold text-gray-300 mt-6 tracking-widest uppercase">
            SEMS Version 1.0.4 (Beta)
          </p>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
