
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const LanguageToggle: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
      className="text-xs font-medium px-3 py-1 rounded-full border border-navy-700 bg-white text-navy-900 hover:bg-navy-50 transition-colors"
    >
      {language === 'bn' ? 'English' : 'বাংলা'}
    </button>
  );
};
