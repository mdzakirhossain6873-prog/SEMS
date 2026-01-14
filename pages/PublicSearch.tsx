
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { School } from '../types';
// Fixed: Added missing CheckCircle2 and Bell to lucide-react imports
import { ArrowLeft, Search, School as SchoolIcon, Users, MapPin, TrendingUp, Clock, Award, CheckCircle2, Bell } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface PublicSearchProps {
  onBack: () => void;
}

const PublicSearch: React.FC<PublicSearchProps> = ({ onBack }) => {
  const { t } = useLanguage();
  const [code, setCode] = useState('');
  const [school, setSchool] = useState<School | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const getSchoolTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      'KG': 'কেজি স্কুল',
      'PRIMARY': 'প্রাইমারি স্কুল',
      'HIGH': 'হাই স্কুল',
      'GIRLS_SCHOOL': 'বালিকা বিদ্যালয়',
      'MADRASAH': 'মাদ্রাসা',
      'COLLEGE': 'কলেজ',
      'SCHOOL_COLLEGE': 'স্কুল এন্ড কলেজ'
    };
    return types[type] || 'শিক্ষাপ্রতিষ্ঠান';
  };

  const getCategoryLabel = (cat: string) => {
    const cats: Record<string, string> = {
      'GOVERNMENT': 'সরকারি',
      'MPO': 'এমপিওভুক্ত',
      'PRIVATE': 'বেসরকারি'
    };
    return cats[cat] || 'সাধারণ';
  };

  const handleSearch = () => {
    if (!code.trim()) return;
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      const mockSchool: School = {
        id: 'S001',
        masterCode: 'GSB-2026',
        nameBn: 'গাজীপুর মডেল হাই স্কুল',
        nameEn: 'Gazipur Model High School',
        logo: 'https://picsum.photos/100',
        establishedYear: '১৯৯০',
        eiin: '১২৩৪৫৬',
        phone: '০১৭০০০০০০০০',
        type: code.toUpperCase().includes('GIRLS') ? 'GIRLS_SCHOOL' : 'HIGH',
        category: 'MPO',
        address: {
          division: 'ঢাকা',
          district: 'গাজীপুর',
          upazila: 'গাজীপুর সদর',
          union: 'সদর',
          village: 'মডেল টাউন'
        },
        stats: {
          totalStudents: 1200,
          boys: 650,
          girls: 550,
          passRate: 98,
          gpa5Count: 120,
          todayAttendance: 92
        },
        latestNotice: 'আগামী সোমবার স্কুল কমিটির জরুরি সভা অনুষ্ঠিত হবে।'
      };
      setSchool(mockSchool);
      setIsSearching(false);
    }, 1000);
  };

  const chartData = [
    { year: '২০২২', rate: 92 },
    { year: '২০২৩', rate: 95 },
    { year: '২০২৪', rate: 98 },
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="bg-emerald-900 text-white p-6 sticky top-0 z-40 shadow-lg">
        <button onClick={onBack} className="flex items-center gap-2 mb-4 opacity-80 font-bold">
          <ArrowLeft size={20} /> {t('back')}
        </button>
        <h1 className="text-xl font-black">স্কুল তথ্য অনুসন্ধান</h1>
        <div className="mt-4 relative">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="স্কুল মাস্টার কোড দিন (যেমন: GSB-2026)"
            className="w-full bg-emerald-800 border-none rounded-xl px-4 py-3 text-white placeholder:text-emerald-300 outline-none focus:ring-2 focus:ring-amber-400 font-medium"
          />
          <button 
            onClick={handleSearch}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-amber-500 text-white px-4 py-1.5 rounded-lg font-black shadow-lg"
          >
            {isSearching ? '...' : <Search size={20} />}
          </button>
        </div>
      </div>

      <div className="p-6">
        {!school && !isSearching && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 animate-in fade-in duration-700">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <SchoolIcon size={48} className="opacity-20" />
            </div>
            <p className="font-black text-sm">মাস্টার কোড দিয়ে সার্চ করুন</p>
          </div>
        )}

        {isSearching && (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {school && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Institution Header */}
            <div className="bg-white p-6 rounded-[2rem] border border-emerald-50 shadow-xl nagad-card flex flex-col items-center text-center">
              <div className="relative mb-4">
                <img src={school.logo} alt="Logo" className="w-24 h-24 rounded-full border-4 border-white shadow-xl" />
                <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white p-1.5 rounded-full shadow-lg">
                  <CheckCircle2 size={16} />
                </div>
              </div>
              <h2 className="text-xl font-black text-emerald-950">{school.nameBn}</h2>
              <p className="text-xs text-gray-500 font-bold mb-3 uppercase tracking-wider">{school.nameEn}</p>
              <div className="flex gap-2">
                <span className="text-[10px] bg-emerald-50 text-emerald-700 px-4 py-1 rounded-full font-black border border-emerald-100">
                  {getSchoolTypeLabel(school.type)}
                </span>
                <span className="text-[10px] bg-amber-50 text-amber-700 px-4 py-1 rounded-full font-black border border-amber-100">
                  {getCategoryLabel(school.category)}
                </span>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-3">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase">প্রতিষ্ঠানের অবস্থান</p>
                <p className="text-sm font-bold text-emerald-900 leading-tight">
                  {school.address.village}, {school.address.union}, {school.address.upazila}, {school.address.district}
                </p>
              </div>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-emerald-50 p-4 rounded-[1.5rem] border border-emerald-100 text-center shadow-sm">
                <p className="text-[9px] text-emerald-700 font-black mb-1 uppercase tracking-wider">ছাত্র</p>
                <p className="text-xl font-black text-emerald-900">{school.stats.boys}</p>
              </div>
              <div className="bg-amber-50 p-4 rounded-[1.5rem] border border-amber-100 text-center shadow-sm">
                <p className="text-[9px] text-amber-700 font-black mb-1 uppercase tracking-wider">ছাত্রী</p>
                <p className="text-xl font-black text-amber-900">{school.stats.girls}</p>
              </div>
              <div className="bg-emerald-900 p-4 rounded-[1.5rem] text-center shadow-lg">
                <p className="text-[9px] text-emerald-100 font-black mb-1 uppercase tracking-wider">সর্বমোট</p>
                <p className="text-xl font-black text-white">{school.stats.totalStudents}</p>
              </div>
            </div>

            {/* Attendance & GPA */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2 text-emerald-900 font-black">
                  <Clock size={16} className="text-amber-500" />
                  <span className="text-[11px] uppercase tracking-wider">আজকের উপস্থিতি</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <p className="text-3xl font-black text-emerald-900">{school.stats.todayAttendance}%</p>
                  <span className="text-[10px] font-bold text-emerald-600">লাইভ</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full mt-3 overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${school.stats.todayAttendance}%` }}></div>
                </div>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-2 text-emerald-900 font-black">
                  <Award size={16} className="text-amber-500" />
                  <span className="text-[11px] uppercase tracking-wider">জিপিএ-৫</span>
                </div>
                <p className="text-3xl font-black text-emerald-900">{school.stats.gpa5Count} <span className="text-xs font-bold text-gray-400">জন</span></p>
                <p className="text-[10px] text-gray-400 font-bold mt-2">বার্ষিক পরীক্ষা ২০২৪</p>
              </div>
            </div>

            {/* Performance Graph */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="font-black text-emerald-950 mb-4 flex items-center gap-2 text-sm">
                <TrendingUp size={18} className="text-emerald-600" /> বার্ষিক পরীক্ষার পাশের হার
              </h3>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }} 
                    />
                    <YAxis hide domain={[0, 100]} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="rate" fill="#064e3b" radius={[8, 8, 8, 8]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Latest Notice */}
            {school.latestNotice && (
              <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Bell size={60} className="rotate-12" />
                </div>
                <h3 className="font-black text-amber-900 mb-2 flex items-center gap-2">
                   সর্বশেষ নোটিশ:
                </h3>
                <p className="text-sm font-bold text-amber-800 leading-relaxed">{school.latestNotice}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PublicSearch;
