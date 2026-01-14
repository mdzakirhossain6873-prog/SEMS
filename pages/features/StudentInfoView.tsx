
import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { UserProfile } from '../../types';
import { CLASSES, SECTIONS } from '../../constants';
// Added HeartPulse to the lucide-react imports to resolve "Cannot find name 'HeartPulse'" error
import { 
  ArrowLeft, Users, Filter, ChevronRight, User as UserIcon, 
  Search, Award, Smartphone, ShieldCheck, MapPin, Briefcase, GraduationCap, HeartPulse
} from 'lucide-react';

interface StudentInfoViewProps {
  user: UserProfile;
  onBack: () => void;
}

const StudentInfoView: React.FC<StudentInfoViewProps> = ({ user, onBack }) => {
  const { t, language } = useLanguage();
  const [step, setStep] = useState<'OVERVIEW' | 'CLASSES' | 'SECTIONS' | 'LIST' | 'DETAIL' | 'STAFF'>('OVERVIEW');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  const mockStats = { total: 500, boys: 260, girls: 240 };

  const maskInfo = (info: string) => {
    if (!info) return '';
    if (info.length < 5) return '***';
    return info.slice(0, 3) + '*******' + info.slice(-2);
  };

  const renderOverview = () => (
    <div className="space-y-6 animate-in">
      <div className="bg-emerald-900 text-white p-10 rounded-[3rem] shadow-2xl text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
        <div className="inline-flex p-5 bg-white/10 rounded-3xl mb-6 backdrop-blur-md">
          <Users size={40} className="text-amber-400" />
        </div>
        <h3 className="text-emerald-100 text-[11px] font-black uppercase tracking-[0.3em] mb-2">প্রতিষ্ঠানের মোট শিক্ষার্থী</h3>
        <p className="text-6xl font-black tracking-tighter mb-8">{mockStats.total}<span className="text-xl opacity-60 ml-1">জন</span></p>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/5">
            <p className="text-[10px] text-emerald-200 font-black uppercase tracking-widest mb-1">ছাত্র</p>
            <p className="text-2xl font-black">{mockStats.boys}</p>
          </div>
          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/5">
            <p className="text-[10px] text-emerald-200 font-black uppercase tracking-widest mb-1">ছাত্রী</p>
            <p className="text-2xl font-black">{mockStats.girls}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <button 
          onClick={() => setStep('CLASSES')}
          className="w-full bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between group active:scale-95 transition-all"
        >
          <div className="flex items-center gap-5">
            <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:rotate-6 transition-transform"><GraduationCap size={28} /></div>
            <div className="text-left"><h4 className="font-black text-emerald-950 text-lg">শ্রেণি ভিত্তিক তথ্য</h4><p className="text-[10px] font-bold text-gray-400">শ্রেণি ও শাখা অনুযায়ী লিস্ট</p></div>
          </div>
          <ChevronRight className="text-gray-300" />
        </button>
        
        <button 
          onClick={() => setStep('STAFF')}
          className="w-full bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between group active:scale-95 transition-all"
        >
          <div className="flex items-center gap-5">
            <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl group-hover:rotate-6 transition-transform"><Briefcase size={28} /></div>
            <div className="text-left"><h4 className="font-black text-emerald-950 text-lg">স্টাফ পরিচিতি</h4><p className="text-[10px] font-bold text-gray-400">শিক্ষক ও অফিস কর্মচারীবৃন্দ</p></div>
          </div>
          <ChevronRight className="text-gray-300" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-24">
      <div className="bg-white p-5 border-b border-gray-100 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <button onClick={() => {
          if (step === 'CLASSES') setStep('OVERVIEW');
          else if (step === 'SECTIONS') setStep('CLASSES');
          else if (step === 'LIST') setStep('SECTIONS');
          else if (step === 'DETAIL') setStep('LIST');
          else if (step === 'STAFF') setStep('OVERVIEW');
          else onBack();
        }} className="text-emerald-900 bg-emerald-50 p-2 rounded-xl"><ArrowLeft size={20} /></button>
        <h2 className="font-black text-emerald-950 text-lg">তথ্য কেন্দ্র</h2>
        <div className="w-10"></div>
      </div>

      <div className="p-6">
        {step === 'OVERVIEW' && renderOverview()}

        {step === 'CLASSES' && (
          <div className="space-y-4 animate-in">
            <h3 className="font-black text-emerald-900 text-sm uppercase tracking-widest ml-2 mb-2">শ্রেণি নির্বাচন করুন:</h3>
            <div className="grid grid-cols-2 gap-3">
              {CLASSES.map(c => (
                <button
                  key={c}
                  onClick={() => { setSelectedClass(c); setStep('SECTIONS'); }}
                  className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm font-black text-emerald-950 text-xl text-center active:scale-95 transition-all"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'SECTIONS' && (
          <div className="space-y-4 animate-in">
            <h3 className="font-black text-emerald-900 text-sm uppercase tracking-widest ml-2 mb-2">{selectedClass} শ্রেণির শাখা:</h3>
            <div className="grid grid-cols-2 gap-3">
              {SECTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => { setSelectedSection(s); setStep('LIST'); }}
                  className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm font-black text-emerald-950 text-lg text-center active:scale-95 transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'LIST' && (
          <div className="space-y-4 animate-in">
            <div className="bg-emerald-900 text-white p-6 rounded-[2.5rem] flex justify-between items-center shadow-xl">
              <div>
                <h3 className="text-xl font-black">{selectedClass} - {selectedSection}</h3>
                <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest">শিক্ষার্থী তালিকা</p>
              </div>
              <span className="text-xs bg-white/20 px-4 py-1.5 rounded-full font-black backdrop-blur-md">৫০ জন</span>
            </div>
            <div className="space-y-3 mt-6">
              {[1, 2, 3, 4, 5, 6, 7].map(i => (
                <button
                  key={i}
                  onClick={() => {
                    setSelectedStudent({ id: i, name: 'ছাত্রের নাম ' + i, roll: i });
                    setStep('DETAIL');
                  }}
                  className="w-full bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between active:scale-[0.98] transition-all nagad-card"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-10 h-10 bg-gray-50 text-emerald-900 border border-gray-100 rounded-xl flex items-center justify-center font-black text-xs shadow-inner">{i}</span>
                    <span className="font-black text-emerald-950 text-sm">ছাত্রের নাম {i}</span>
                  </div>
                  <ChevronRight size={18} className="text-gray-300" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'STAFF' && (
          <div className="space-y-6 animate-in">
             <div className="bg-amber-500 text-white p-6 rounded-[2.5rem] shadow-xl">
               <h3 className="text-xl font-black">স্টাফ পরিচিতি</h3>
               <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest">মোট স্টাফ: ১৫ জন</p>
             </div>
             <div className="space-y-3">
               {[
                 {name: 'আব্দুর রহমান', role: 'প্রধান শিক্ষক', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'},
                 {name: 'করিম শেখ', role: 'সহকারী শিক্ষক (গণিত)', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'},
                 {name: 'রহিমা খাতুন', role: 'সহকারী শিক্ষক (বাংলা)', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'},
                 {name: 'আলি আহমেদ', role: 'অফিস সহকারী', img: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop'},
               ].map((staff, i) => (
                 <div key={i} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4 nagad-card">
                   <img src={staff.img} className="w-12 h-12 rounded-2xl object-cover border-2 border-amber-50" alt={staff.name} />
                   <div>
                     <h4 className="font-black text-emerald-950 text-sm leading-tight">{staff.name}</h4>
                     <p className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full mt-1 inline-block">{staff.role}</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}

        {step === 'DETAIL' && selectedStudent && (
          <div className="space-y-8 animate-in">
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-2xl overflow-hidden mb-4 bg-gray-100">
                  <img src={`https://picsum.photos/200?sig=${selectedStudent.id}`} alt="Student" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-0 right-0 bg-emerald-500 text-white p-2 rounded-full shadow-lg border-2 border-white"><Award size={20} /></div>
              </div>
              <h3 className="text-2xl font-black text-emerald-950">{selectedStudent.name}</h3>
              <p className="text-emerald-600 text-xs font-black bg-emerald-50 px-5 py-1.5 rounded-full mt-2 uppercase tracking-widest">রোল: {selectedStudent.roll} | {selectedClass} - {selectedSection}</p>
            </div>

            <div className="bg-white rounded-[2.5rem] p-7 border border-gray-100 shadow-xl space-y-6 nagad-card">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center shrink-0"><HeartPulse size={20} /></div>
                  <div><p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">রক্তের গ্রুপ</p><p className="font-black text-rose-600">O+ (পজিটিভ)</p></div>
               </div>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0"><UserIcon size={20} /></div>
                  <div><p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">পিতার নাম</p><p className="font-black text-emerald-950">করিম শেখ</p></div>
               </div>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0"><Smartphone size={20} /></div>
                  <div><p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">মোবাইল নম্বর</p><p className="font-black text-emerald-950 tracking-widest">{maskInfo('01712345678')}</p></div>
               </div>
               
               {(user.role === 'HEADMASTER' || user.role === 'TEACHER') && (
                 <div className="pt-6 border-t border-gray-50">
                    <div className="flex items-center gap-3 mb-4 text-rose-500">
                       <ShieldCheck size={16} />
                       <span className="text-[10px] font-black uppercase tracking-widest">অ্যাডমিন অনলি ডাটা (Private)</span>
                    </div>
                    <div className="space-y-4">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center shrink-0"><ShieldCheck size={20} /></div>
                          <div><p className="text-[10px] text-gray-300 font-black uppercase tracking-widest">NID নম্বর</p><p className="font-black text-gray-500">{maskInfo('1990123456789012')}</p></div>
                       </div>
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center shrink-0"><MapPin size={20} /></div>
                          <div><p className="text-[10px] text-gray-300 font-black uppercase tracking-widest">পূর্ণ ঠিকানা</p><p className="font-black text-gray-500 text-xs">গ্রাম: মডেল টাউন, ইউনিয়ন: সদর, থানা: গাজীপুর সদর</p></div>
                       </div>
                    </div>
                 </div>
               )}
            </div>
            
            <div className="flex justify-center gap-3">
              <span className="bg-amber-100 text-amber-800 text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">নিয়মিত শিক্ষার্থী</span>
              <span className="bg-emerald-100 text-emerald-800 text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">মেধাবী</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentInfoView;
