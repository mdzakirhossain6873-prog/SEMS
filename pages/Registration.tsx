
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  ArrowLeft, Camera, School as SchoolIcon, User, GraduationCap, 
  UploadCloud, ChevronRight, MapPin, ShieldCheck, HeartPulse, 
  Info, Calendar, BookOpen, Lock, Smartphone, Mail, Search, CheckCircle2, AlertTriangle, Building2, UserCircle2, Briefcase,
  Users, Fingerprint, KeyRound, ChevronUp
} from 'lucide-react';
import { SLOGAN, SLOGAN_EN } from '../constants';

interface RegistrationProps {
  onBack: () => void;
  onRegistered: () => void;
}

const Registration: React.FC<RegistrationProps> = ({ onBack, onRegistered }) => {
  const { t, language } = useLanguage();
  const [type, setType] = useState<'SCHOOL' | 'TEACHER' | 'STUDENT' | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // School Search Logic
  const [masterCodeInput, setMasterCodeInput] = useState('');
  const [foundSchool, setFoundSchool] = useState<{name: string, logo: string} | null>(null);
  
  // Security States (Login ID and Password)
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Image Preview States
  const [previews, setPreviews] = useState<Record<string, string>>({});

  // Scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if ((type === 'TEACHER' || type === 'STUDENT') && masterCodeInput.length >= 4) {
      setFoundSchool({
        name: language === 'bn' ? "সোনরগাঁও মডেল হাই স্কুল" : "Sonargaon Model High School",
        logo: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=100&h=100&fit=crop"
      });
    } else {
      setFoundSchool(null);
    }
  }, [masterCodeInput, language, type]);

  const handleImageChange = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews(prev => ({ ...prev, [key]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const SectionHeader = ({ icon: Icon, title, color = "text-emerald-900" }: { icon: any, title: string, color?: string }) => (
    <div className="flex items-center gap-3 mt-10 mb-6">
      <div className={`p-2.5 rounded-xl bg-emerald-50 ${color} shadow-sm border border-emerald-100/50`}><Icon size={20} /></div>
      <h3 className={`font-black ${color} uppercase tracking-tight text-sm`}>{title}</h3>
      <div className="flex-1 h-[1px] bg-gradient-to-r from-emerald-100 to-transparent"></div>
    </div>
  );

  const FormField = ({ label, placeholder, type = "text", icon: Icon, required = false, value, onChange, options }: { label: string, placeholder: string, type?: string, icon?: any, required?: boolean, value?: string, onChange?: (e: any) => void, options?: string[] }) => (
    <div className="space-y-1.5 mb-4">
      <label className="block text-[11px] font-black text-emerald-900 ml-1 flex items-center gap-1 uppercase tracking-wider">
        {label} {required && <span className="text-rose-500 font-bold">*</span>}
      </label>
      {type === 'select' ? (
        <select 
          value={value}
          onChange={onChange}
          className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 outline-none focus:ring-4 focus:ring-emerald-100 focus:bg-white focus:border-emerald-500 transition-all text-sm font-bold text-gray-700 shadow-sm"
        >
          <option value="">{placeholder}</option>
          {options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
      ) : (
        <div className="relative">
          {Icon && <Icon size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />}
          <input 
            type={type} 
            value={value}
            onChange={onChange}
            placeholder={placeholder} 
            required={required}
            className={`w-full ${Icon ? 'pl-11' : 'px-5'} py-4 rounded-2xl border border-gray-100 bg-gray-50/50 outline-none focus:ring-4 focus:ring-emerald-100 focus:bg-white focus:border-emerald-500 transition-all text-sm font-bold shadow-sm`}
          />
        </div>
      )}
    </div>
  );

  const PhotoUpload = ({ label, id }: { label: string, id: string }) => (
    <div className="space-y-2 mb-6">
      <label className="block text-[11px] font-black text-emerald-900 ml-1 uppercase tracking-wider">{label}</label>
      <div className="flex items-center gap-4 bg-gray-50/50 p-5 rounded-[2.5rem] border border-dashed border-gray-200 hover:border-emerald-300 transition-colors">
        <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center border-2 border-emerald-50 overflow-hidden shadow-inner">
          {previews[id] ? <img src={previews[id]} className="w-full h-full object-cover" alt="Preview" /> : <Camera className="text-gray-300" size={24} />}
        </div>
        <label className="cursor-pointer bg-emerald-900 text-white px-6 py-3 rounded-2xl font-black text-xs flex items-center gap-2 hover:bg-emerald-800 transition-all shadow-xl shadow-emerald-100 active:scale-95">
          <UploadCloud size={16} /> {language === 'bn' ? 'ছবি আপলোড করুন' : 'Upload Photo'}
          <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageChange(id, e)} />
        </label>
      </div>
    </div>
  );

  const handleRegistration = () => {
    if (!mobile || mobile.length < 11) {
      alert(language === 'bn' ? 'লগইন করার জন্য সঠিক মোবাইল নম্বর দিন' : 'Please enter a valid mobile number for login');
      return;
    }
    if (!password || password.length < 4) {
      alert(language === 'bn' ? 'পাসওয়ার্ড অন্তত ৪ অক্ষরের হতে হবে' : 'Password must be at least 4 characters');
      return;
    }
    if (password !== confirmPassword) {
      alert(language === 'bn' ? 'পাসওয়ার্ড দুটি মিলছে না!' : 'Passwords do not match!');
      return;
    }
    
    // Save to local storage for mock login
    const newUser = { mobile, password, role: type, schoolId: masterCodeInput || 'GSB-2026' };
    localStorage.setItem(`reg_${mobile}`, JSON.stringify(newUser));
    
    alert(language === 'bn' ? 'রেজিস্ট্রেশন সফলভাবে সম্পন্ন হয়েছে!' : 'Registration completed successfully!');
    onRegistered();
  };

  return (
    <div className="min-h-screen bg-white relative">
      <div className="p-6 nagad-gradient text-white sticky top-0 z-50 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="bg-white/10 p-2.5 rounded-2xl backdrop-blur-md active:scale-90 transition-transform">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-black leading-tight">{t('register')}</h1>
            <p className="text-[9px] font-bold opacity-70 uppercase tracking-widest">Smart Education System</p>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-sm mx-auto pb-40">
        {!type ? (
          <div className="space-y-6 pt-10 animate-in fade-in">
            <div className="text-center mb-10">
              <div className="w-20 h-20 bg-emerald-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-sm">
                <Users size={36} className="text-emerald-900" />
              </div>
              <h2 className="text-2xl font-black text-emerald-950">{language === 'bn' ? 'কে রেজিস্ট্রেশন করবেন?' : 'Select Category'}</h2>
              <p className="text-xs font-medium text-gray-400 mt-2">সঠিক ক্যাটাগরি বেছে নিয়ে ফর্ম পূরণ করুন</p>
            </div>
            
            <button onClick={() => setType('SCHOOL')} className="w-full p-6 rounded-[2.5rem] bg-white border border-gray-100 flex items-center justify-between shadow-sm hover:shadow-xl transition-all group nagad-card active:scale-95">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-emerald-900 text-white rounded-3xl flex items-center justify-center group-hover:rotate-6 transition-transform shadow-lg shadow-emerald-200"><SchoolIcon size={32} /></div>
                <div className="text-left"><h3 className="font-black text-emerald-950 text-lg">{t('headmaster')}</h3><p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">School Registration</p></div>
              </div>
              <ChevronRight className="text-gray-300" />
            </button>
            <button onClick={() => setType('TEACHER')} className="w-full p-6 rounded-[2.5rem] bg-white border border-gray-100 flex items-center justify-between shadow-sm hover:shadow-xl transition-all group nagad-card active:scale-95">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-amber-500 text-white rounded-3xl flex items-center justify-center group-hover:rotate-6 transition-transform shadow-lg shadow-amber-200"><User size={32} /></div>
                <div className="text-left"><h3 className="font-black text-emerald-950 text-lg">{t('teacher')}</h3><p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Assistant Teacher</p></div>
              </div>
              <ChevronRight className="text-gray-300" />
            </button>
            <button onClick={() => setType('STUDENT')} className="w-full p-6 rounded-[2.5rem] bg-white border border-gray-100 flex items-center justify-between shadow-sm hover:shadow-xl transition-all group nagad-card active:scale-95">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-3xl flex items-center justify-center group-hover:rotate-6 transition-transform shadow-lg shadow-blue-200"><GraduationCap size={32} /></div>
                <div className="text-left"><h3 className="font-black text-emerald-950 text-lg">{t('student')}</h3><p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Student Profile</p></div>
              </div>
              <ChevronRight className="text-gray-300" />
            </button>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-emerald-50 px-6 py-4 rounded-3xl flex justify-between items-center border border-emerald-100 mb-8">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                 <h2 className="text-[10px] font-black text-emerald-900 uppercase tracking-widest">{type === 'SCHOOL' ? 'স্কুল ও প্রধান শিক্ষক' : type === 'TEACHER' ? 'সহকারী শিক্ষক' : 'ছাত্র-ছাত্রী'}</h2>
               </div>
               <button onClick={() => { setType(null); setPreviews({}); }} className="text-[10px] font-black text-emerald-700 underline">{language === 'bn' ? 'পরিবর্তন করুন' : 'Change Role'}</button>
            </div>

            {/* --- FORM SECTIONS --- */}
            {type === 'SCHOOL' && (
              <>
                <SectionHeader icon={Building2} title="১. প্রতিষ্ঠানের নাম ও লোগো" />
                <FormField label="প্রতিষ্ঠানের নাম (বাংলায়)" placeholder="সোনরগাঁও মডেল হাই স্কুল" required />
                <FormField label="প্রতিষ্ঠানের নাম (ইংরেজিতে)" placeholder="Sonargaon Model High School" required />
                <PhotoUpload label="স্কুল লোগো আপলোড" id="schoolLogo" />

                <SectionHeader icon={Info} title="২. প্রতিষ্ঠানের সাধারণ তথ্য" />
                <div className="grid grid-cols-2 gap-3">
                   <FormField label="প্রতিষ্টা সাল" placeholder="১৯৯০" required />
                   <FormField label="EIIN নম্বর" placeholder="১২২৩৪৪" required />
                </div>
                <FormField label="অফিসিয়াল মোবাইল নম্বর" placeholder="০১৭********" icon={Smartphone} required />
                <FormField label="প্রতিষ্ঠানের ধরণ" placeholder="সিলেক্ট করুন" type="select" options={['কেজি স্কুল', 'প্রাইমারি স্কুল', 'হাই স্কুল', 'মাদ্রাসা', 'কলেজ', 'স্কুল এন্ড কলেজ']} required />
                <FormField label="প্রশাসনিক ক্যাটাগরি" placeholder="সিলেক্ট করুন" type="select" options={['সরকারি', 'এমপিওভুক্ত', 'বেসরকারি']} required />

                <SectionHeader icon={MapPin} title="৩. প্রতিষ্ঠানের ঠিকানা" />
                <div className="grid grid-cols-2 gap-3">
                   <FormField label="বিভাগ" placeholder="বিভাগ" />
                   <FormField label="জেলা" placeholder="জেলা" />
                   <FormField label="থানা" placeholder="থানা" />
                   <FormField label="ইউনিয়ন" placeholder="ইউনিয়ন" />
                </div>
                <FormField label="গ্রাম" placeholder="গ্রামের নাম" />

                <SectionHeader icon={UserCircle2} title="৪. প্রধান শিক্ষকের ব্যক্তিগত তথ্য" />
                <FormField label="প্রধান শিক্ষকের নাম" placeholder="নাম লিখুন" required />
                <FormField label="এনআইডি (NID) নম্বর" placeholder="NID Number" icon={ShieldCheck} />
                <FormField label="জন্ম তারিখ" type="date" placeholder="" />
                <FormField label="রক্তে গ্রুপ (ঐচ্ছিক)" placeholder="O+" icon={HeartPulse} />
                <PhotoUpload label="ব্যক্তিগত প্রোফাইল ছবি" id="hmPhoto" />
              </>
            )}

            {type === 'TEACHER' && (
              <>
                <SectionHeader icon={SchoolIcon} title="১. স্কুল কানেকশন" />
                <FormField label="স্কুলের মাস্টার কোড দিন" placeholder="উদা: GSB-2026" value={masterCodeInput} onChange={e => setMasterCodeInput(e.target.value)} icon={Fingerprint} required />
                {foundSchool && (
                  <div className="p-5 bg-emerald-900 text-white rounded-[2rem] border border-emerald-800 flex items-center gap-4 mb-6">
                    <img src={foundSchool.logo} className="w-12 h-12 rounded-2xl border-2 border-white/20" alt="Logo" />
                    <div><p className="text-[10px] font-black text-emerald-400">কানেক্টেড স্কুল:</p><h4 className="text-sm font-black">{foundSchool.name}</h4></div>
                  </div>
                )}

                <SectionHeader icon={User} title="২. শিক্ষকের ব্যক্তিগত তথ্য" />
                <FormField label="শিক্ষকের পূর্ণ নাম" placeholder="নাম লিখুন" required />
                <FormField label="এনআইডি (NID) নম্বর" placeholder="NID Number" icon={ShieldCheck} />
                <div className="grid grid-cols-2 gap-3">
                   <FormField label="জন্ম তারিখ" type="date" placeholder="" />
                   <FormField label="লিঙ্গ" type="select" options={['পুরুষ', 'মহিলা', 'অন্যান্য']} placeholder="সিলেক্ট করুন" />
                </div>
                <FormField label="রক্তে গ্রুপ (ঐচ্ছিক)" placeholder="B+" icon={HeartPulse} />

                <SectionHeader icon={Briefcase} title="৩. প্রাতিষ্ঠানিক তথ্য" />
                <FormField label="পদবী" placeholder="সহকারী শিক্ষক" />
                <FormField label="প্রধান বিষয়" placeholder="গণিত / ইংরেজি" />
                <PhotoUpload label="প্রোফাইল ছবি আপলোড" id="teacherPhoto" />
              </>
            )}

            {type === 'STUDENT' && (
              <>
                <SectionHeader icon={SchoolIcon} title="১. স্কুল কানেকশন" />
                <FormField label="স্কুলের মাস্টার কোড দিন" placeholder="GSB-2026" value={masterCodeInput} onChange={e => setMasterCodeInput(e.target.value)} icon={Fingerprint} required />
                {foundSchool && (
                  <div className="p-5 bg-emerald-900 text-white rounded-[2rem] border border-emerald-800 flex items-center gap-4 mb-6">
                    <img src={foundSchool.logo} className="w-12 h-12 rounded-2xl border-2 border-white/20" alt="Logo" />
                    <div><p className="text-[10px] font-black text-emerald-400">কানেক্টেড স্কুল:</p><h4 className="text-sm font-black">{foundSchool.name}</h4></div>
                  </div>
                )}

                <SectionHeader icon={User} title="২. ছাত্র-ছাত্রীর ব্যক্তিগত তথ্য" />
                <FormField label="ছাত্র/ছাত্রীর নাম (বাংলায়)" placeholder="বাংলায় নাম" required />
                <FormField label="ছাত্র/ছাত্রীর নাম (ইংরেজিতে)" placeholder="Name in English" required />
                <div className="grid grid-cols-2 gap-3">
                   <FormField label="জন্ম তারিখ" type="date" placeholder="" required />
                   <FormField label="লিঙ্গ" type="select" options={['ছাত্র', 'ছাত্রী']} placeholder="সিলেক্ট করুন" required />
                </div>
                <FormField label="রক্তে গ্রুপ (ঐচ্ছিক)" placeholder="O+" icon={HeartPulse} />

                <SectionHeader icon={BookOpen} title="৩. একাডেমিক তথ্য" />
                <div className="grid grid-cols-2 gap-3">
                   <FormField label="শ্রেণি" type="select" options={['১ম', '২য়', '৩য়', '৪র্থ', '৫ম', '৬ষ্ঠ', '৭ম', '৮ম', '৯ম', '১০ম']} placeholder="শ্রেণি" required />
                   <FormField label="রোল নম্বর" placeholder="০১" required />
                </div>
                <FormField label="সেশন" placeholder="২০২৬" required />
                <PhotoUpload label="ছাত্র/ছাত্রীর ছবি আপলোড" id="studentPhoto" />
              </>
            )}

            {/* --- FINAL SECURITY SECTION --- */}
            <div className="mt-20 p-8 bg-emerald-950 text-white rounded-[3.5rem] shadow-2xl relative overflow-hidden space-y-8 border-4 border-emerald-900/50">
              <div className="absolute top-0 right-0 p-10 opacity-10 rotate-12"><KeyRound size={120} /></div>
              
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center text-emerald-950 shadow-xl shadow-amber-500/20">
                  <Lock size={28} />
                </div>
                <div>
                  <h3 className="font-black text-xl text-amber-400">নিরাপত্তা ও পাসওয়ার্ড সেটআপ</h3>
                  <p className="text-[10px] opacity-60 font-black uppercase tracking-widest">Login Security Configuration</p>
                </div>
              </div>
              
              <div className="bg-white/5 p-5 rounded-3xl border border-white/10 backdrop-blur-sm relative z-10">
                <p className="text-[11px] font-bold text-emerald-100 leading-relaxed mb-6">
                  পরবর্তীতে অ্যাপে লগইন করার জন্য আপনার <span className="text-amber-400">মোবাইল নম্বরটি হবে আপনার আইডি</span> এবং নিচে একটি <span className="text-amber-400">গোপন পাসওয়ার্ড</span> সেট করুন।
                </p>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                      <Smartphone size={12} /> লগইন মোবাইল নম্বর (ইউজার আইডি) *
                    </label>
                    <input 
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="০১৭********"
                      className="w-full bg-emerald-900/50 border border-emerald-800 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:text-emerald-950 transition-all font-black text-lg text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                      <KeyRound size={12} /> নতুন গোপন পাসওয়ার্ড দিন *
                    </label>
                    <input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="********"
                      className="w-full bg-emerald-900/50 border border-emerald-800 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:text-emerald-950 transition-all font-black text-lg text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                      <CheckCircle2 size={12} /> পাসওয়ার্ড নিশ্চিত করুন *
                    </label>
                    <input 
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="********"
                      className="w-full bg-emerald-900/50 border border-emerald-800 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:text-emerald-950 transition-all font-black text-lg text-white"
                    />
                  </div>

                  {password && confirmPassword && password !== confirmPassword && (
                    <div className="bg-rose-500/20 border border-rose-500/30 p-3 rounded-xl flex items-center gap-3 text-[10px] font-black text-rose-300 animate-pulse">
                      <AlertTriangle size={14} /> পাসওয়ার্ড মিলছে না! পুনরায় চেক করুন।
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button 
              onClick={handleRegistration}
              className="w-full nagad-gradient text-white font-black py-6 rounded-[3rem] shadow-2xl shadow-emerald-200 active:scale-95 transition-all flex items-center justify-center gap-4 text-xl mt-12 border-b-8 border-emerald-900"
            >
              <CheckCircle2 size={30} /> 
              {language === 'bn' ? 'রেজিস্ট্রেশন সফল করুন' : 'Complete Registration'}
            </button>

            <div className="mt-16 text-center pb-20">
              <h2 className="text-sm font-black text-emerald-900 bg-emerald-50 inline-block px-8 py-3 rounded-full border border-emerald-100 italic shadow-sm">
                "{language === 'bn' ? SLOGAN : SLOGAN_EN}"
              </h2>
            </div>
          </div>
        )}
      </div>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 w-14 h-14 bg-emerald-900 text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(6,78,59,0.4)] z-[60] animate-in fade-in zoom-in-75 active:scale-90 transition-all border-2 border-white/20"
        >
          <ChevronUp size={32} strokeWidth={3} />
        </button>
      )}
    </div>
  );
};

export default Registration;
