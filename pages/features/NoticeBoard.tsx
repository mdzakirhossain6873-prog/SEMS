
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { UserProfile } from '../../types';
import { ArrowLeft, Bell, Calendar, Plus } from 'lucide-react';

interface NoticeBoardProps {
  user: UserProfile;
  onBack: () => void;
}

const NoticeBoard: React.FC<NoticeBoardProps> = ({ user, onBack }) => {
  const { t } = useLanguage();
  
  const notices = [
    { title: 'রমজান উপলক্ষে স্কুল ছুটি', date: '২০ মার্চ ২০২৫', content: 'আগামী ২৩শে মার্চ থেকে রমজান মাসের বিশেষ ছুটি শুরু হবে। বিস্তারিত ক্যালেন্ডারে দেখুন।', priority: 'HIGH' },
    { title: '১ম সাময়িক পরীক্ষার তারিখ', date: '১৫ মার্চ ২০২৫', content: 'সকল শ্রেণির ১ম সাময়িক পরীক্ষা আগামী ২০শে এপ্রিল থেকে শুরু হবে। রুটিন দ্রুত প্রকাশিত হবে।', priority: 'NORMAL' },
    { title: 'কমিটির নতুন সিদ্ধান্ত', date: '১০ মার্চ ২০২৫', content: 'স্কুল প্রাঙ্গণে স্মার্টফোন ব্যবহার নিষিদ্ধ ঘোষণা করা হয়েছে।', priority: 'NORMAL' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      <div className="bg-white p-4 border-b border-gray-200 flex items-center justify-between sticky top-[64px] z-30">
        <button onClick={onBack} className="text-gray-600"><ArrowLeft /></button>
        <h2 className="font-bold text-lg">ডিজিটাল নোটিশ বোর্ড</h2>
        {user.role === 'HEADMASTER' ? (
          <button className="text-blue-600 p-1 bg-blue-50 rounded-lg"><Plus /></button>
        ) : <div className="w-10"></div>}
      </div>

      <div className="p-6 space-y-4">
        {notices.map((n, i) => (
          <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
            {n.priority === 'HIGH' && <div className="absolute top-0 left-0 w-2 h-full bg-red-500"></div>}
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-gray-800 pr-2">{n.title}</h3>
              <span className="text-[10px] text-gray-400 flex items-center gap-1 flex-shrink-0">
                <Calendar size={10} /> {n.date}
              </span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">{n.content}</p>
            <button className="text-xs font-bold text-blue-600">বিস্তারিত পড়ুন</button>
          </div>
        ))}
      </div>
      
      <div className="px-6 py-4">
        <p className="text-xs text-center text-gray-400">পুরানো নোটিশগুলো দেখতে আর্কাইভে যান</p>
      </div>
    </div>
  );
};

export default NoticeBoard;
