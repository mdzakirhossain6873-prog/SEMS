
import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { UserProfile } from '../../types';
import { CLASSES } from '../../constants';
import { ArrowLeft, Book, Download, ExternalLink } from 'lucide-react';

interface EBookLibraryProps {
  user: UserProfile;
  onBack: () => void;
}

const EBookLibrary: React.FC<EBookLibraryProps> = ({ user, onBack }) => {
  const { t } = useLanguage();
  const currentClass = user.class || '৬ষ্ঠ';

  const books = [
    { title: 'বাংলা সাহিত্য', subject: 'বাংলা' },
    { title: 'English for Today', subject: 'English' },
    { title: 'গণিত', subject: 'গণিত' },
    { title: 'বিজ্ঞান', subject: 'বিজ্ঞান' },
    { title: 'ইতিহাস ও সামাজিক বিজ্ঞান', subject: 'সামাজিক বিজ্ঞান' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      <div className="bg-white p-4 border-b border-gray-200 flex items-center justify-between sticky top-[64px] z-30">
        <button onClick={onBack} className="text-gray-600"><ArrowLeft /></button>
        <h2 className="font-bold text-lg">ই-বুক লাইব্রেরি</h2>
        <div className="w-10"></div>
      </div>

      <div className="p-6">
        <div className="bg-indigo-900 text-white p-6 rounded-3xl mb-8 shadow-xl">
           <p className="text-xs opacity-80 mb-1">আপনার শ্রেণির বইসমূহ:</p>
           <h3 className="text-2xl font-black">{currentClass} শ্রেণি</h3>
        </div>

        <div className="space-y-4">
          {books.map((book, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-16 bg-gray-50 border rounded flex flex-col items-center justify-center p-1">
                  <Book size={20} className="text-indigo-600 mb-1" />
                  <span className="text-[6px] text-center font-bold text-gray-400 uppercase">NCTB Book</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{book.title}</h4>
                  <p className="text-xs text-gray-500">{book.subject}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100">
                  <ExternalLink size={20} />
                </button>
                <button className="p-2 text-green-600 bg-green-50 rounded-lg hover:bg-green-100">
                  <Download size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="font-bold text-gray-700 mb-4">অন্যান্য শ্রেণি নির্বাচন করুন:</h3>
          <div className="flex overflow-x-auto gap-2 pb-4 scrollbar-hide">
            {CLASSES.map(c => (
              <button key={c} className={`flex-shrink-0 px-4 py-2 rounded-full border border-gray-200 text-sm font-bold ${c === currentClass ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EBookLibrary;
