
import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { askAiTutor, generateMcqs } from '../../geminiService';
import { UserProfile } from '../../types';
import { ArrowLeft, Send, Mic, Camera, Sparkles, Brain, ClipboardCheck, Trophy, RotateCcw } from 'lucide-react';

interface AiTutorViewProps {
  user: UserProfile;
  onBack: () => void;
}

const AiTutorView: React.FC<AiTutorViewProps> = ({ user, onBack }) => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'CHAT' | 'QUIZ'>('CHAT');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([
    { role: 'ai', content: `হ্যালো ${user.nameEn || user.nameBn}! আমি তোমার ডিজিটাল শিক্ষক। আমাকে পড়ালেখা বিষয়ক প্রশ্ন করতে পারো অথবা একটি MCQ পরীক্ষা শুরু করতে পারো।` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await askAiTutor(userMsg, `Level: ${user.class || 'General'}`);
    setMessages(prev => [...prev, { role: 'ai', content: response || "দুঃখিত, আমি উত্তরটি খুঁজে পাচ্ছি না।" }]);
    setIsLoading(false);
  };

  const startQuiz = async () => {
    setIsLoading(true);
    setMode('QUIZ');
    setQuizFinished(false);
    setQuizScore(0);
    setQuizIndex(0);
    
    const questions = await generateMcqs(user.subject || 'সাধারণ জ্ঞান', `শ্রেণি: ${user.class || 'সব'}`, 5);
    if (questions && questions.length > 0) {
      setQuizQuestions(questions);
    } else {
      alert('দুঃখিত, কুইজ জেনারেট করা সম্ভব হয়নি। আবার চেষ্টা করুন।');
      setMode('CHAT');
    }
    setIsLoading(false);
  };

  const handleQuizAnswer = (selectedIndex: number) => {
    if (selectedIndex === quizQuestions[quizIndex].correctAnswer) {
      setQuizScore(prev => prev + 1);
    }
    
    if (quizIndex + 1 < quizQuestions.length) {
      setQuizIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-130px)] bg-gray-50">
      <div className="bg-white p-4 border-b border-gray-100 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-emerald-900 p-2 hover:bg-emerald-50 rounded-xl transition-colors"><ArrowLeft /></button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 nagad-gradient rounded-xl flex items-center justify-center text-white shadow-lg">
              {mode === 'CHAT' ? <Sparkles size={16} /> : <Brain size={16} />}
            </div>
            <h2 className="font-black text-emerald-950">{mode === 'CHAT' ? 'এআই টিউটর' : 'এমসিকিউ পরীক্ষা'}</h2>
          </div>
        </div>
        <button 
          onClick={() => mode === 'CHAT' ? startQuiz() : setMode('CHAT')}
          className="text-[10px] font-black uppercase tracking-widest bg-emerald-900 text-white px-4 py-2 rounded-full shadow-lg active:scale-95 transition-all"
        >
          {mode === 'CHAT' ? 'পরীক্ষা দিন' : 'চ্যাট মোড'}
        </button>
      </div>

      {mode === 'CHAT' ? (
        <>
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-[1.5rem] shadow-sm ${
                  m.role === 'user' 
                    ? 'nagad-gradient text-white rounded-tr-none' 
                    : 'bg-white text-emerald-950 border border-emerald-50 rounded-tl-none font-medium'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-[1.5rem] border border-emerald-50 rounded-tl-none flex gap-1.5 items-center">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-75"></span>
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-150"></span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-gray-100 mb-2 mx-4 rounded-3xl shadow-2xl mb-6">
            <div className="flex items-center gap-3 bg-gray-50 rounded-2xl px-4 py-1 border border-gray-100">
              <button className="text-emerald-600 p-2 hover:bg-emerald-100 rounded-xl transition-colors">
                <Camera size={20} />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="পড়ালেখা বিষয়ক যে কোনো প্রশ্ন লিখুন..."
                className="flex-1 bg-transparent outline-none text-sm py-3 font-bold text-emerald-950 placeholder:text-gray-400"
              />
              <button onClick={handleSend} disabled={isLoading} className="bg-emerald-900 text-white p-2.5 rounded-xl shadow-lg shadow-emerald-100 disabled:opacity-50 active:scale-90 transition-all">
                <Send size={20} />
              </button>
            </div>
            <p className="text-[9px] text-center mt-3 text-gray-400 font-bold uppercase tracking-widest">দশের আহ্বান রক্ষা করো প্রাণ</p>
          </div>
        </>
      ) : (
        <div className="flex-1 p-6 flex flex-col items-center justify-center animate-in">
          {isLoading ? (
            <div className="text-center space-y-4">
               <div className="w-16 h-16 border-4 border-emerald-900 border-t-transparent rounded-full animate-spin mx-auto"></div>
               <p className="font-black text-emerald-900">আপনার জন্য প্রশ্ন তৈরি করছি...</p>
            </div>
          ) : quizFinished ? (
            <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-emerald-50 w-full max-w-sm text-center space-y-6">
               <div className="w-24 h-24 nagad-gradient text-white rounded-full flex items-center justify-center mx-auto shadow-xl">
                 <Trophy size={48} />
               </div>
               <div>
                 <h3 className="text-2xl font-black text-emerald-950">পরীক্ষা শেষ!</h3>
                 <p className="text-emerald-600 font-black text-lg">আপনার স্কোর: {quizScore} / {quizQuestions.length}</p>
               </div>
               <div className="pt-6 border-t border-gray-50 flex gap-3">
                 <button onClick={startQuiz} className="flex-1 bg-emerald-900 text-white font-black py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2">
                   <RotateCcw size={18} /> পুনরায় শুরু
                 </button>
                 <button onClick={() => setMode('CHAT')} className="flex-1 bg-gray-100 text-gray-600 font-black py-4 rounded-2xl">বন্ধ করুন</button>
               </div>
            </div>
          ) : quizQuestions.length > 0 ? (
            <div className="w-full max-w-sm space-y-6">
              <div className="flex justify-between items-center mb-2 px-2">
                <span className="text-[10px] font-black text-emerald-900 uppercase tracking-widest">প্রশ্ন {quizIndex + 1} / {quizQuestions.length}</span>
                <span className="text-[10px] font-black text-emerald-900 uppercase tracking-widest">স্কোর: {quizScore}</span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden mb-6">
                 <div className="bg-emerald-600 h-full transition-all duration-500" style={{ width: `${((quizIndex + 1) / quizQuestions.length) * 100}%` }}></div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-emerald-50">
                <h3 className="text-lg font-black text-emerald-950 leading-relaxed mb-8">{quizQuestions[quizIndex].question}</h3>
                <div className="space-y-3">
                  {quizQuestions[quizIndex].options.map((option: string, i: number) => (
                    <button
                      key={i}
                      onClick={() => handleQuizAnswer(i)}
                      className="w-full p-5 rounded-2xl border-2 border-gray-50 bg-gray-50 hover:border-emerald-500 hover:bg-white text-left font-bold text-emerald-900 transition-all active:scale-95"
                    >
                      <span className="inline-block w-6 h-6 rounded-lg bg-emerald-900 text-white text-[10px] flex items-center justify-center mr-3 float-left">{String.fromCharCode(65 + i)}</span>
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default AiTutorView;
