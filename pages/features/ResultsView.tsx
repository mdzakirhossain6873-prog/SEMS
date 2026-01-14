
import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { UserProfile } from '../../types';
import { CLASSES, SECTIONS } from '../../constants';
import { ArrowLeft, Save, Calculator, AlertCircle, CheckCircle2, TrendingUp, Award, FileText, Download, XCircle } from 'lucide-react';

interface ResultsViewProps {
  user: UserProfile;
  onBack: () => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({ user, onBack }) => {
  const { t, language } = useLanguage();
  const [step, setStep] = useState<'SETUP' | 'INPUT' | 'PREVIEW'>('SETUP');
  const [setup, setSetup] = useState({
    class: '',
    section: '',
    examName: 'বার্ষিক পরীক্ষা',
    subject: user.subject || '',
    fullMarks: 50,
    passMarks: 15
  });
  const [marks, setMarks] = useState<Record<string, number>>({});

  // Fix: Added handleSave function to transition from input to preview step
  const handleSave = () => {
    setStep('PREVIEW');
  };

  // Fix: Added confirmSubmit function to handle final result submission and return to dashboard
  const confirmSubmit = () => {
    alert(language === 'bn' ? 'ফলাফল সফলভাবে হেড মাস্টারের কাছে পাঠানো হয়েছে!' : 'Results successfully sent to the Headmaster!');
    onBack();
  };

  // Mock data for student marksheet
  const studentResults = [
    { subject: 'বাংলা ১ম পত্র', marks: 42, full: 50, pass: 15, grade: 'A+' },
    { subject: 'ইংরেজি', marks: 38, full: 50, pass: 15, grade: 'A' },
    { subject: 'গণিত', marks: 12, full: 50, pass: 15, grade: 'F' }, // Failing grade
    { subject: 'বিজ্ঞান', marks: 35, full: 50, pass: 15, grade: 'A-' },
  ];

  const hasFailedAny = studentResults.some(r => r.marks < r.pass);

  const calculateGrade = (score: number) => {
    if (score < setup.passMarks) return { grade: 'F', color: 'text-rose-600', label: 'Fail', status: 'FAIL' };
    const percent = (score / setup.fullMarks) * 100;
    if (percent >= 80) return { grade: 'A+', color: 'text-emerald-600', label: 'GPA 5.00', status: 'PASS' };
    if (percent >= 70) return { grade: 'A', color: 'text-blue-600', label: 'GPA 4.00', status: 'PASS' };
    if (percent >= 60) return { grade: 'A-', color: 'text-indigo-600', label: 'GPA 3.50', status: 'PASS' };
    if (percent >= 50) return { grade: 'B', color: 'text-amber-600', label: 'GPA 3.00', status: 'PASS' };
    return { grade: 'C', color: 'text-orange-600', label: 'GPA 2.00', status: 'PASS' };
  };

  const students = [
    { id: '101', name: 'আব্দুল্লাহ আল মাহমুদ', roll: '১' },
    { id: '102', name: 'মারিয়া আক্তার', roll: '২' },
    { id: '103', name: 'রাকিব হাসান', roll: '৩' },
    { id: '104', name: 'সুমি আক্তার', roll: '৪' },
  ];

  // Logic: Show marksheet for students, Setup for teachers/HMs
  if (user.role === 'STUDENT') {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50 pb-24">
        <div className="bg-white p-5 border-b border-gray-100 flex items-center justify-between sticky top-0 z-50">
          <button onClick={onBack} className="text-emerald-900 bg-emerald-50 p-2 rounded-xl"><ArrowLeft size={20} /></button>
          <h2 className="font-black text-emerald-950 text-lg">ডিজিটাল মার্কশিট</h2>
          <button className="text-emerald-600 p-2 bg-emerald-50 rounded-xl"><Download size={20} /></button>
        </div>

        <div className="p-6 space-y-6 animate-in">
          <div className={`p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden ${hasFailedAny ? 'bg-rose-600' : 'nagad-gradient'}`}>
            <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12"><Award size={100} /></div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2">একাডেমিক ফলাফল ২০২৪</p>
            <h3 className="text-2xl font-black mb-1">{user.nameBn}</h3>
            <p className="text-sm font-bold opacity-90">রোল: {user.rollNo || '০১'} | শ্রেণি: {user.class || '৮ম'}</p>
            
            <div className="mt-6 pt-6 border-t border-white/20 flex justify-between items-center">
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider opacity-70">ফলাফল:</p>
                <h4 className="text-xl font-black">{hasFailedAny ? 'অকৃতকার্য' : 'কৃতকার্য (Passed)'}</h4>
              </div>
              <div className={`px-4 py-2 rounded-2xl font-black text-xs backdrop-blur-md border ${hasFailedAny ? 'bg-white/20 border-white/30' : 'bg-amber-400 text-emerald-950 border-amber-300'}`}>
                {hasFailedAny ? 'প্রমোশন স্থগিত' : 'পরবর্তী শ্রেণিতে উত্তীর্ণ'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-6 border border-gray-100 shadow-xl space-y-4">
            <h4 className="font-black text-emerald-950 text-sm flex items-center gap-2 mb-2">
              <FileText size={18} className="text-emerald-600" /> বিষয়ভিত্তিক নম্বর
            </h4>
            <div className="space-y-3">
              {studentResults.map((res, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div>
                    <p className="font-black text-emerald-900 text-sm">{res.subject}</p>
                    <p className="text-[10px] font-bold text-gray-400">পূর্ণ নম্বর: {res.full}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-black text-lg ${res.marks < res.pass ? 'text-rose-600' : 'text-emerald-700'}`}>{res.marks}</p>
                    <p className={`text-[10px] font-black uppercase ${res.marks < res.pass ? 'text-rose-400' : 'text-emerald-500'}`}>গ্রেড: {res.grade}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {hasFailedAny && (
            <div className="bg-rose-50 p-6 rounded-[2rem] border border-rose-100 flex gap-4">
              <AlertCircle className="text-rose-500 shrink-0" size={24} />
              <p className="text-xs font-bold text-rose-900 leading-relaxed">
                দুঃখিত! আপনি এক বা একাধিক বিষয়ে পাসের কম নম্বর পেয়েছেন। আপনার প্রমোশন আপাতত স্থগিত রাখা হয়েছে। বিস্তারিত জানতে আপনার শ্রেণি শিক্ষকের সাথে যোগাযোগ করুন।
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Teacher/HM View
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-24">
      <div className="bg-white p-5 border-b border-gray-100 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <button onClick={onBack} className="text-emerald-900 bg-emerald-50 p-2 rounded-xl"><ArrowLeft size={20} /></button>
        <h2 className="font-black text-emerald-950 text-lg">পরীক্ষার ফলাফল</h2>
        <div className="w-10"></div>
      </div>

      <div className="p-6 max-w-sm mx-auto w-full">
        {step === 'SETUP' && (
          <div className="space-y-6 animate-in">
            <div className="bg-emerald-900 text-white p-7 rounded-[2.5rem] shadow-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12"><Calculator size={80} /></div>
               <h3 className="text-xl font-black mb-1">রেজাল্ট সেটআপ</h3>
               <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest">পরীক্ষার তথ্য ও পাস মার্কস দিন</p>
            </div>

            <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-emerald-900 ml-1 uppercase">শ্রেণি ও শাখা</label>
                <div className="grid grid-cols-2 gap-3">
                  <select 
                    className="w-full p-4 rounded-2xl border border-gray-50 bg-gray-50 outline-none font-bold text-sm"
                    value={setup.class}
                    onChange={e => setSetup({...setup, class: e.target.value})}
                  >
                    <option value="">শ্রেণি</option>
                    {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select 
                    className="w-full p-4 rounded-2xl border border-gray-50 bg-gray-50 outline-none font-bold text-sm"
                    value={setup.section}
                    onChange={e => setSetup({...setup, section: e.target.value})}
                  >
                    <option value="">শাখা</option>
                    {SECTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-emerald-900 ml-1 uppercase">বিষয় ও পরীক্ষার নাম</label>
                <input 
                  type="text" 
                  className="w-full p-4 rounded-2xl border border-gray-50 bg-gray-50 outline-none font-bold text-sm"
                  value={setup.subject}
                  placeholder="বিষয়ের নাম (উদা: গণিত ১ম পত্র)"
                  onChange={e => setSetup({...setup, subject: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-emerald-900 ml-1 uppercase">মোট নম্বর</label>
                  <input 
                    type="number" 
                    className="w-full p-4 rounded-2xl border border-gray-50 bg-gray-50 outline-none font-black text-center"
                    value={setup.fullMarks}
                    onChange={e => setSetup({...setup, fullMarks: Number(e.target.value)})}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-emerald-900 ml-1 uppercase">পাস নম্বর</label>
                  <input 
                    type="number" 
                    className="w-full p-4 rounded-2xl border border-gray-50 bg-gray-50 outline-none font-black text-center text-rose-600"
                    value={setup.passMarks}
                    onChange={e => setSetup({...setup, passMarks: Number(e.target.value)})}
                  />
                </div>
              </div>
              
              <button 
                onClick={() => setStep('INPUT')}
                disabled={!setup.class || !setup.section || !setup.subject}
                className="w-full nagad-gradient text-white font-black py-4 rounded-2xl shadow-xl disabled:opacity-50 active:scale-95 transition-all mt-4"
              >
                নম্বর এন্ট্রি শুরু করুন
              </button>
            </div>
          </div>
        )}

        {step === 'INPUT' && (
          <div className="space-y-6 animate-in">
            <div className="bg-emerald-50 p-5 rounded-[2.5rem] border border-emerald-100">
               <div className="flex justify-between items-center mb-1">
                 <h3 className="text-sm font-black text-emerald-900">{setup.class} - {setup.section}</h3>
                 <span className="text-[10px] font-black bg-emerald-900 text-white px-3 py-1 rounded-full uppercase">{setup.subject}</span>
               </div>
               <p className="text-[10px] font-bold text-emerald-700 opacity-70 uppercase tracking-widest">{setup.examName}</p>
            </div>

            <div className="space-y-3">
              {students.map(s => (
                <div key={s.id} className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm nagad-card">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 bg-gray-50 rounded-xl flex items-center justify-center font-black text-[10px] text-emerald-900 border border-gray-100 shadow-inner">
                        {s.roll}
                      </span>
                      <span className="font-black text-emerald-950 text-sm">{s.name}</span>
                    </div>
                    {marks[s.id] !== undefined && (
                      <div className={`flex flex-col items-end`}>
                        <span className={`text-[10px] font-black px-3 py-1 rounded-full ${calculateGrade(marks[s.id]).color} bg-gray-50`}>
                          Grade: {calculateGrade(marks[s.id]).grade}
                        </span>
                        {calculateGrade(marks[s.id]).status === 'FAIL' && (
                          <span className="text-[8px] font-black text-rose-500 uppercase mt-1 animate-pulse">প্রমোশন পাবেন না</span>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-3 items-center">
                    <input
                      type="number"
                      max={setup.fullMarks}
                      placeholder="নম্বর লিখুন"
                      value={marks[s.id] || ''}
                      onChange={e => {
                        const val = Number(e.target.value);
                        if (val > setup.fullMarks) return;
                        setMarks({...marks, [s.id]: val});
                      }}
                      className="flex-1 p-4 rounded-2xl border border-gray-50 bg-gray-50 outline-none text-center font-black text-emerald-900 text-lg focus:bg-white focus:ring-4 focus:ring-emerald-100 transition-all"
                    />
                    <div className="text-gray-300 font-black">
                      / {setup.fullMarks}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-8 pb-10">
              <button onClick={() => setStep('SETUP')} className="flex-1 bg-white border border-gray-200 text-gray-500 font-black py-4 rounded-2xl active:scale-95 transition-all">পুনরায় সেটআপ</button>
              <button 
                onClick={handleSave} 
                className="flex-1 nagad-gradient text-white font-black py-4 rounded-2xl shadow-xl shadow-emerald-100 flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <Save size={20} /> প্রিভিউ দেখুন
              </button>
            </div>
          </div>
        )}

        {step === 'PREVIEW' && (
          <div className="space-y-6 animate-in">
             <div className="text-center">
               <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4"><CheckCircle2 size={32} /></div>
               <h3 className="text-xl font-black text-emerald-950">রেজাল্ট সামারি</h3>
               <p className="text-xs font-bold text-gray-400">সাবমিট করার আগে একবার চেক করে নিন</p>
             </div>

             <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl overflow-hidden">
                <div className="p-5 bg-emerald-900 text-white">
                  <h4 className="font-black text-sm uppercase tracking-widest">{setup.subject} ({setup.examName})</h4>
                  <p className="text-[10px] opacity-70 font-bold">{setup.class} | {setup.section}</p>
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex justify-between text-xs font-bold border-b border-gray-50 pb-2">
                    <span className="text-gray-400">বিবরণ</span>
                    <span className="text-emerald-900">সংখ্যা</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-bold text-gray-600">মোট শিক্ষার্থী:</span>
                    <span className="font-black text-emerald-950">{students.length} জন</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-bold text-gray-600 text-emerald-600">পাস করেছে:</span>
                    <span className="font-black text-emerald-600">{Object.values(marks).filter(m => m >= setup.passMarks).length} জন</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-bold text-gray-600 text-rose-600">ফেল করেছে:</span>
                    <span className="font-black text-rose-600">{Object.values(marks).filter(m => m < setup.passMarks).length} জন</span>
                  </div>
                </div>
             </div>

             <button 
               onClick={confirmSubmit}
               className="w-full nagad-gradient text-white font-black py-4 rounded-2xl shadow-xl shadow-emerald-100 flex items-center justify-center gap-3 text-lg"
             >
               হেড মাস্টারকে পাঠান <TrendingUp size={22} />
             </button>
             <button onClick={() => setStep('INPUT')} className="w-full text-gray-400 font-bold text-sm text-center">এডিট করতে ফিরে যান</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsView;
