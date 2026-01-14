
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { UserProfile, UserRole } from '../types';
import { Eye, EyeOff, Search, School as SchoolIcon, Lock, Smartphone, CheckCircle2, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLogin: (user: UserProfile) => void;
  onGoToRegister: () => void;
  onGoToPublic: () => void;
  onForgotPassword: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onGoToRegister, onGoToPublic, onForgotPassword }) => {
  const { t, language } = useLanguage();
  const [selectedRole, setSelectedRole] = useState<UserRole>('STUDENT');
  const [masterCode, setMasterCode] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Load remembered number
  useEffect(() => {
    const savedMobile = localStorage.getItem('sems_remember_mobile');
    if (savedMobile) {
      setMobile(savedMobile);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Remember logic
    if (rememberMe) {
      localStorage.setItem('sems_remember_mobile', mobile);
    } else {
      localStorage.removeItem('sems_remember_mobile');
    }

    // Checking against a mock registration if it exists locally
    const localReg = localStorage.getItem(`reg_${mobile}`);
    if (localReg) {
      const regInfo = JSON.parse(localReg);
      if (regInfo.password === password) {
        // Mocking a full profile for successful login
        const mockUser: UserProfile = {
          id: Math.random().toString(), role: regInfo.role, schoolId: regInfo.schoolId,
          nameBn: 'ব্যবহারকারী', nameEn: 'User', fatherName: '---', motherName: '---',
          mobile: mobile, dob: '2000-01-01', gender: 'MALE', photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop',
          address: { division: 'Dhaka', district: 'Dhaka', upazila: '---', union: '---', village: '---' }
        };
        localStorage.setItem('sems_user', JSON.stringify(mockUser));
        onLogin(mockUser);
        return;
      }
    }

    // Fallback Mock Logins
    if (selectedRole === 'HEADMASTER' && mobile === '01700000000' && password === 'admin') {
      const mockUser: UserProfile = {
        id: '1', role: 'HEADMASTER', schoolId: masterCode || 'GSB-2026',
        nameBn: 'আব্দুর রহমান', nameEn: 'Abdur Rahman', fatherName: 'করিম শেখ', motherName: 'রহিমা খাতুন',
        mobile: '01700000000', dob: '1975-01-01', gender: 'MALE', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
        address: { division: 'Dhaka', district: 'Dhaka', upazila: 'Mirpur', union: 'Pallabi', village: 'Section 10' }
      };
      localStorage.setItem('sems_user', JSON.stringify(mockUser));
      onLogin(mockUser);
    } else if (selectedRole === 'STUDENT' && mobile === '01711111111' && password === '1234') {
        const mockUser: UserProfile = {
            id: '2', role: 'STUDENT', schoolId: masterCode || 'GSB-2026',
            nameBn: 'মাহমুদুল হাসান', nameEn: 'Mahmudul Hasan', fatherName: 'Ali Ahmed', motherName: 'Sufia Begum',
            mobile: '01711111111', dob: '2010-05-15', gender: 'MALE', photo: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=200&h=200&fit=crop',
            address: { division: 'Dhaka', district: 'Gazipur', upazila: 'Sreepur', union: 'Telihati', village: 'Achla' },
            class: '৮ম', rollNo: '০১'
          };
          localStorage.setItem('sems_user', JSON.stringify(mockUser));
          onLogin(mockUser);
    } else {
      alert(language === 'bn' ? 'ভুল তথ্য! সঠিক মোবাইল ও পাসওয়ার্ড দিন।' : 'Invalid credentials! Please enter correct mobile and password.');
    }
  };

  return (
    <div className="h-full bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-40 nagad-gradient -skew-y-6 -translate-y-20 opacity-10"></div>
      
      <div className="mb-6 text-center z-10">
        <div className="w-16 h-16 nagad-gradient rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-xl">
          <SchoolIcon size={30} className="text-white" />
        </div>
        <h1 className="text-2xl font-black text-emerald-900 tracking-tight">SEMS</h1>
        <p className="text-[13px] font-black text-emerald-800 -mt-1.5 mb-1 px-4">স্মার্ট এডুকেশন ম্যানেজমেন্ট সিস্টেম</p>
      </div>

      <div className="w-full max-w-sm z-10">
        <h2 className="text-lg font-black text-center mb-6 text-emerald-950">{t('login')}</h2>

        <div className="flex bg-gray-100 p-1 rounded-xl mb-6 gap-1">
          {(['HEADMASTER', 'TEACHER', 'STUDENT'] as UserRole[]).map((role) => (
            <button 
              key={role}
              type="button"
              onClick={() => setSelectedRole(role)}
              className={`flex-1 py-2.5 rounded-lg flex flex-col items-center gap-0.5 transition-all ${selectedRole === role ? 'bg-emerald-900 text-white shadow-lg' : 'text-gray-500 hover:bg-white/50'}`}
            >
              <span className="text-[9px] font-black uppercase">{t(role.toLowerCase() as any)}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-emerald-900 ml-1 uppercase">{t('masterCode')}</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500" size={14} />
              <input
                type="text"
                value={masterCode}
                onChange={(e) => setMasterCode(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 border-none outline-none font-bold text-sm"
                placeholder=" উদা: GSB-2026"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-emerald-900 ml-1 uppercase">{t('mobile')}</label>
            <div className="relative">
              <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600" size={14} />
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 border-none outline-none font-bold text-sm"
                placeholder="017********"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-emerald-900 ml-1 uppercase">{t('password')}</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none outline-none font-bold text-sm"
                placeholder="********"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 py-2">
            <button 
              type="button"
              onClick={() => setRememberMe(!rememberMe)}
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${rememberMe ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-gray-200 bg-white'}`}
            >
              {rememberMe && <CheckCircle2 size={12} />}
            </button>
            <span className="text-[11px] font-bold text-gray-500">{language === 'bn' ? 'লগইন তথ্য মনে রাখুন' : 'Remember my info'}</span>
          </div>

          <button
            type="submit"
            className="w-full nagad-gradient text-white font-black py-3.5 rounded-xl shadow-lg active:scale-95 transition-all mt-2 text-md"
          >
            {t('login')}
          </button>
          
          <button type="button" onClick={onForgotPassword} className="w-full text-[10px] font-bold text-amber-600 mt-1">
            {t('forgotPass')}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-between">
          <LanguageToggle />
          <button onClick={onGoToRegister} className="text-[11px] text-emerald-800 font-black flex items-center gap-1">
            {t('register')} <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-4 z-10">
        <button onClick={onGoToPublic} className="flex items-center gap-2 text-emerald-900 font-black bg-white px-6 py-2.5 rounded-full border border-emerald-50 shadow-md text-xs">
          <Search size={14} className="text-amber-500" />
          <span>{t('searchCode')}</span>
        </button>
      </div>
    </div>
  );
};

export default Login;
