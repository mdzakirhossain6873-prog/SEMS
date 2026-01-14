
import React, { useState } from 'react';
import { ArrowLeft, Smartphone, Lock, ShieldCheck, CheckCircle2, ChevronRight, Eye, EyeOff } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ForgotPasswordProps {
  onBack: () => void;
  onSuccess: () => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onBack, onSuccess }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState<'IDENTIFY' | 'OTP' | 'RESET'>('IDENTIFY');
  const [mobile, setMobile] = useState('');
  const [masterCode, setMasterCode] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleIdentify = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length < 11) {
      alert('সঠিক মোবাইল নম্বর দিন');
      return;
    }
    setStep('OTP');
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto focus next
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyOtp = () => {
    if (otp.join('').length === 4) {
      setStep('RESET');
    } else {
      alert('৪ সংখ্যার ওটিপি দিন');
    }
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('পাসওয়ার্ড দুটি মিলছে না');
      return;
    }
    if (newPassword.length < 4) {
      alert('পাসওয়ার্ড অন্তত ৪ অক্ষরের হতে হবে');
      return;
    }
    alert('পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে!');
    onSuccess();
  };

  return (
    <div className="min-h-screen bg-white flex flex-col p-6">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-emerald-50 text-emerald-900 rounded-xl">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-black text-emerald-950">পাসওয়ার্ড পুনরুদ্ধার</h1>
      </div>

      <div className="max-w-sm mx-auto w-full">
        {step === 'IDENTIFY' && (
          <form onSubmit={handleIdentify} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex items-center gap-4 mb-2">
               <div className="bg-amber-500 p-3 rounded-2xl text-white shadow-lg shadow-amber-200">
                 <ShieldCheck size={28} />
               </div>
               <p className="text-xs font-bold text-amber-900 leading-tight">
                 আপনার রেজিষ্ট্রেশনকৃত মোবাইল নম্বর এবং স্কুলের মাস্টার কোড দিয়ে প্রোফাইল নিশ্চিত করুন।
               </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-emerald-900 ml-1">স্কুলের মাস্টার কোড</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500" size={18} />
                  <input
                    type="text"
                    required
                    value={masterCode}
                    onChange={(e) => setMasterCode(e.target.value)}
                    placeholder="উদা: GSB-2026"
                    className="w-full pl-12 pr-5 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100 outline-none transition-all font-medium text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-emerald-900 ml-1">মোবাইল নম্বর</label>
                <div className="relative">
                  <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600" size={18} />
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="০১৭০০০০০০০০"
                    className="w-full pl-12 pr-5 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100 outline-none transition-all font-medium text-sm"
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="w-full nagad-gradient text-white font-black py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 group">
              ওটিপি পাঠান <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        )}

        {step === 'OTP' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 text-center">
            <div className="space-y-2">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone size={40} />
              </div>
              <h2 className="text-xl font-black text-emerald-900">ওটিপি যাচাই করুন</h2>
              <p className="text-sm text-gray-500 font-medium">আমরা আপনার <span className="text-emerald-700 font-bold">{mobile}</span> নম্বরে একটি ৪ সংখ্যার কোড পাঠিয়েছি।</p>
            </div>

            <div className="flex justify-center gap-3">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  type="number"
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  className="w-14 h-16 text-center text-2xl font-black bg-gray-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100 rounded-2xl outline-none transition-all"
                  maxLength={1}
                />
              ))}
            </div>

            <div className="space-y-4">
              <button 
                onClick={handleVerifyOtp}
                className="w-full nagad-gradient text-white font-black py-4 rounded-2xl shadow-xl"
              >
                যাচাই সম্পন্ন করুন
              </button>
              <button className="text-xs font-bold text-gray-400 hover:text-emerald-700">কোড পাননি? পুনরায় পাঠান (৩০ সেকেন্ড)</button>
            </div>
          </div>
        )}

        {step === 'RESET' && (
          <form onSubmit={handleReset} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-emerald-900 text-white rounded-[2rem] flex items-center justify-center mx-auto mb-4 shadow-xl rotate-3">
                <Lock size={40} />
              </div>
              <h2 className="text-xl font-black text-emerald-950">নতুন পাসওয়ার্ড সেট করুন</h2>
              <p className="text-sm text-gray-500 font-medium">নিরাপত্তার জন্য একটি শক্তিশালী পাসওয়ার্ড দিন।</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-emerald-900 ml-1">নতুন পাসওয়ার্ড</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="********"
                    className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100 outline-none transition-all font-medium text-sm"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-emerald-900 ml-1">পাসওয়ার্ড নিশ্চিত করুন</label>
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="********"
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100 outline-none transition-all font-medium text-sm"
                />
              </div>
            </div>

            <button type="submit" className="w-full nagad-gradient text-white font-black py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2">
              পাসওয়ার্ড পরিবর্তন করুন <CheckCircle2 size={20} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
