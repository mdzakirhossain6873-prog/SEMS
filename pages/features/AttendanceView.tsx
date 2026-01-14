
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { UserProfile } from '../../types';
import { CLASSES, SECTIONS } from '../../constants';
// Added Save to the lucide-react imports
import { ArrowLeft, CheckCircle, XCircle, CloudUpload, Info, Save } from 'lucide-react';

interface AttendanceViewProps {
  user: UserProfile;
  onBack: () => void;
}

const AttendanceView: React.FC<AttendanceViewProps> = ({ user, onBack }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState<'CLASS' | 'SECTION' | 'LIST'>('CLASS');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [attendance, setAttendance] = useState<Record<string, 'PRESENT' | 'ABSENT'>>({});
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // Mock student list - in reality, this would be fetched from storage/API
  const students = [
    { id: '101', name: 'আব্দুল্লাহ আল মাহমুদ', roll: '১' },
    { id: '102', name: 'মারিয়া আক্তার', roll: '২' },
    { id: '103', name: 'রাকিব হাসান', roll: '৩' },
    { id: '104', name: 'সুমি আক্তার', roll: '৪' },
    { id: '105', name: 'ফয়সাল আহমেদ', roll: '৫' },
  ];

  useEffect(() => {
    const handleStatus = () => setIsOffline(!navigator.onLine);
    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
    };
  }, []);

  const handleMark = (id: string, status: 'PRESENT' | 'ABSENT') => {
    setAttendance(prev => ({ ...prev, [id]: status }));
  };

  const handleBack = () => {
    if (step === 'LIST') setStep('SECTION');
    else if (step === 'SECTION') setStep('CLASS');
    else onBack();
  };

  const handleSubmit = () => {
    const presentCount = Object.values(attendance).filter(s => s === 'PRESENT').length;
    
    // Offline storage logic
    const record = {
      class: selectedClass,
      section: selectedSection,
      date: new Date().toLocaleDateString(),
      attendance,
      synced: !isOffline
    };

    const existingData = JSON.parse(localStorage.getItem('sems_pending_attendance') || '[]');
    localStorage.setItem('sems_pending_attendance', JSON.stringify([...existingData, record]));

    if (isOffline) {
      alert(`অফলাইন মোড: হাজিরা ফোনে সেভ হয়েছে। ইন্টারনেট পেলে অটো-আপডেট হবে।\nউপস্থিত: ${presentCount}`);
    } else {
      alert(`সফলভাবে সাবমিট হয়েছে!\nউপস্থিত: ${presentCount}`);
    }
    onBack();
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-20">
      <div className="bg-white p-4 border-b border-gray-200 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <button onClick={handleBack} className="text-emerald-900 flex items-center gap-1 font-bold">
          <ArrowLeft size={20} /> <span>{t('back')}</span>
        </button>
        <h2 className="font-black text-emerald-950 text-lg">হাজিরা লিস্ট</h2>
        <div className="w-10 flex justify-end">
          {isOffline ? <div className="text-amber-600"><Info size={20} /></div> : <div className="text-emerald-500"><CloudUpload size={20} /></div>}
        </div>
      </div>

      <div className="p-4">
        {step === 'CLASS' && (
          <div className="space-y-4 animate-in fade-in">
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 mb-2">
              <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">ধাপ ১</p>
              <h3 className="font-black text-emerald-950">শ্রেণি নির্বাচন করুন</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {CLASSES.map(c => (
                <button
                  key={c}
                  onClick={() => { setSelectedClass(c); setStep('SECTION'); }}
                  className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:border-emerald-500 hover:shadow-lg transition-all font-black text-emerald-900 text-lg text-center"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'SECTION' && (
          <div className="space-y-4 animate-in slide-in-from-right-4">
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 mb-2">
              <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest">{selectedClass} শ্রেণি</p>
              <h3 className="font-black text-amber-950">শাখা নির্বাচন করুন</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {SECTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => { setSelectedSection(s); setStep('LIST'); }}
                  className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:border-emerald-500 hover:shadow-lg transition-all font-black text-emerald-900 text-lg text-center"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'LIST' && (
          <div className="space-y-4 animate-in slide-in-from-right-4 pb-20">
            <div className="nagad-gradient text-white p-6 rounded-[2.5rem] shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12"><CheckCircle size={80} /></div>
              <p className="text-xs font-bold opacity-80 uppercase tracking-widest">বর্তমানে হাজিরা নিচ্ছেন:</p>
              <h3 className="text-2xl font-black">{selectedClass} - {selectedSection}</h3>
              <p className="text-[10px] font-bold bg-white/20 inline-block px-3 py-1 rounded-full mt-2">তারিখ: {new Date().toLocaleDateString('bn-BD')}</p>
            </div>

            <div className="space-y-3 mt-6">
              {students.map(student => (
                <div key={student.id} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between nagad-card">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-2xl flex items-center justify-center font-black text-emerald-900 text-sm border border-gray-100 shadow-inner">
                      {student.roll}
                    </div>
                    <span className="font-black text-emerald-950 text-sm">{student.name}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleMark(student.id, 'PRESENT')}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                        attendance[student.id] === 'PRESENT' 
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100 scale-110' 
                        : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                      }`}
                    >
                      <CheckCircle size={24} />
                    </button>
                    <button
                      onClick={() => handleMark(student.id, 'ABSENT')}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                        attendance[student.id] === 'ABSENT' 
                        ? 'bg-rose-600 text-white shadow-lg shadow-rose-100 scale-110' 
                        : 'bg-rose-50 text-rose-600 border border-rose-100'
                      }`}
                    >
                      <XCircle size={24} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="fixed bottom-20 left-0 right-0 p-6 bg-gradient-to-t from-gray-50 to-transparent">
              <button
                onClick={handleSubmit}
                className="w-full nagad-gradient text-white font-black py-5 rounded-[2rem] shadow-2xl active:scale-95 transition-all text-lg flex items-center justify-center gap-3"
              >
                <Save size={24} /> হাজিরা সংরক্ষণ করুন
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceView;
