
import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { 
  ArrowLeft, Save, User, MapPin, ShieldCheck, HeartPulse, 
  Camera, BookOpen, Smartphone, Mail, Lock, Info, RefreshCw, CheckCircle2, AlertTriangle
} from 'lucide-react';

interface ProfileUpdateViewProps {
  user: UserProfile;
  onBack: () => void;
}

const ProfileUpdateView: React.FC<ProfileUpdateViewProps> = ({ user, onBack }) => {
  const [formData, setFormData] = useState<UserProfile>(user);
  const [isTransferring, setIsTransferring] = useState(false);
  const [transferStep, setTransferStep] = useState<'INFO' | 'OTP' | 'SUCCESS'>('INFO');
  const [newHmInfo, setNewHmInfo] = useState({ name: '', mobile: '', password: '' });
  const [otp, setOtp] = useState(['', '', '', '']);

  const SectionHeader = ({ icon: Icon, title }: { icon: any, title: string }) => (
    <h3 className="font-black text-emerald-900 border-b border-emerald-50 pb-2 flex items-center gap-2 mt-6 uppercase tracking-tight text-sm">
      <Icon size={18} /> {title}
    </h3>
  );

  const FormField = ({ label, value, icon: Icon, type = "text", placeholder, onChange }: { label: string, value?: string, icon?: any, type?: string, placeholder?: string, onChange?: (val: string) => void }) => (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-black text-emerald-900 ml-1 flex items-center gap-1">
        {Icon && <Icon size={12} className="text-amber-500" />} {label}
      </label>
      <input 
        type={type} 
        defaultValue={value || ''}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full px-5 py-3.5 rounded-2xl border border-gray-100 bg-gray-50/50 outline-none focus:ring-4 focus:ring-emerald-100 focus:bg-white focus:border-emerald-500 transition-all text-sm font-medium"
      />
    </div>
  );

  const AddressInputs = ({ address, title }: { address: any, title: string }) => (
    <div className="space-y-4">
      <SectionHeader icon={MapPin} title={title} />
      <div className="grid grid-cols-2 gap-3">
        <FormField label="বিভাগ" value={address?.division} />
        <FormField label="জেলা" value={address?.district} />
        <FormField label="থানা" value={address?.upazila} />
        <FormField label="ইউনিয়ন" value={address?.union} />
      </div>
      <FormField label="গ্রাম" value={address?.village} />
    </div>
  );

  const handleTransferSubmit = () => {
    if (!newHmInfo.name || !newHmInfo.mobile || !newHmInfo.password) {
      alert("অনুগ্রহ করে সকল তথ্য পূরণ করুন।");
      return;
    }
    setTransferStep('OTP');
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 3) document.getElementById(`otp-${index + 1}`)?.focus();
  };

  const confirmTransfer = () => {
    if (otp.join('').length < 4) {
      alert("সঠিক ওটিপি দিন।");
      return;
    }
    
    // Update logic: Move registration from old mobile to new mobile in localStorage
    const oldReg = localStorage.getItem(`reg_${user.mobile}`);
    if (oldReg) {
      const regData = JSON.parse(oldReg);
      regData.mobile = newHmInfo.mobile;
      regData.password = newHmInfo.password;
      
      // Remove old registration and add new one
      localStorage.removeItem(`reg_${user.mobile}`);
      localStorage.setItem(`reg_${newHmInfo.mobile}`, JSON.stringify(regData));
      
      // Update current profile (This would normally happen via server)
      const updatedProfile = { 
        ...user, 
        mobile: newHmInfo.mobile, 
        nameBn: newHmInfo.name,
        nameEn: '', // Resetting English name for the new HM to fill
        photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop' // Placeholder
      };
      localStorage.setItem('sems_user', JSON.stringify(updatedProfile));
    }

    setTransferStep('SUCCESS');
    setTimeout(() => {
      localStorage.removeItem('sems_user');
      window.location.reload(); // Force re-login with new credentials
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <div className="bg-white p-4 border-b border-gray-100 flex items-center gap-3 sticky top-0 z-50 shadow-sm">
        <button onClick={onBack} className="text-emerald-900 p-2 hover:bg-emerald-50 rounded-xl transition-colors">
          <ArrowLeft />
        </button>
        <h2 className="font-black text-lg text-emerald-900">প্রোফাইল আপডেট</h2>
      </div>

      <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-28 h-28 rounded-full border-4 border-emerald-50 shadow-xl overflow-hidden bg-gray-100">
              <img src={user.photo} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-0 right-0 bg-amber-500 text-white p-2.5 rounded-full shadow-lg border-2 border-white hover:bg-amber-600 transition-colors">
              <Camera size={18} />
            </button>
          </div>
          <div className="text-center">
            <h3 className="font-black text-emerald-950 text-xl">{user.nameBn}</h3>
            <p className="text-xs font-bold text-emerald-600 bg-emerald-50 px-4 py-1.5 rounded-full mt-2 inline-block">
              আইডি: {user.id} | {user.role === 'HEADMASTER' ? 'প্রধান শিক্ষক' : user.role === 'TEACHER' ? 'শিক্ষক' : 'ছাত্র-ছাত্রী'}
            </p>
          </div>
        </div>

        <section className="space-y-5">
          <SectionHeader icon={User} title="ব্যক্তিগত তথ্য" />
          <div className="grid grid-cols-1 gap-4">
            <FormField label="পূর্ণ নাম (বাংলা)" value={user.nameBn} />
            <FormField label="পূর্ণ নাম (ইংরেজি)" value={user.nameEn} />
            <div className="grid grid-cols-2 gap-3">
              <FormField label="পিতার নাম" value={user.fatherName} />
              <FormField label="মাতার নাম" value={user.motherName} />
            </div>
            <FormField label="মোবাইল নম্বর" value={user.mobile} />
            {user.role === 'STUDENT' && <FormField label="অভিভাবকের মোবাইল" value={user.guardianMobile} />}
            <FormField label="এনআইডি (NID)" value={user.nid} icon={ShieldCheck} />
            <div className="grid grid-cols-2 gap-3">
              <FormField label="জন্ম তারিখ" value={user.dob} type="date" />
              <FormField label="রক্তের গ্রুপ" value={user.bloodGroup} icon={HeartPulse} />
            </div>
          </div>
        </section>

        {(user.role === 'HEADMASTER' || user.role === 'TEACHER') && (
          <section className="space-y-5">
            <SectionHeader icon={Smartphone} title="প্রাতিষ্ঠানিক তথ্য" />
            <FormField label="পদবী" value={user.designation} />
            <div className="grid grid-cols-2 gap-3">
              <FormField label="যোগদানের তারিখ" value={user.joinDate} type="date" />
              <FormField label="প্রধান বিষয়" value={user.subject} />
            </div>
            <FormField label="অফিসিয়াল ইনডেক্স নম্বর" value={user.indexNo} />
          </section>
        )}

        {user.role === 'STUDENT' && (
          <section className="space-y-5">
            <SectionHeader icon={BookOpen} title="একাডেমিক তথ্য" />
            <div className="grid grid-cols-2 gap-3">
              <FormField label="শ্রেণি" value={user.class} />
              <FormField label="শাখা" value={user.section} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="রোল নম্বর" value={user.rollNo} />
              <FormField label="সেশন" value={user.session} />
            </div>
          </section>
        )}

        <AddressInputs title="বর্তমান ঠিকানা" address={user.address} />
        <AddressInputs title="স্থায়ী ঠিকানা" address={user.permanentAddress || user.address} />

        <section className="space-y-5">
          <SectionHeader icon={Lock} title="নিরাপত্তা" />
          <FormField label="নতুন পাসওয়ার্ড দিন" type="password" placeholder="পাসওয়ার্ড পরিবর্তন করতে লিখুন" />
        </section>

        <button 
          onClick={() => { alert('আপনার তথ্য সফলভাবে আপডেট হয়েছে!'); onBack(); }}
          className="w-full nagad-gradient text-white font-black py-4 rounded-3xl shadow-xl shadow-emerald-100 hover:brightness-110 transition-all flex items-center justify-center gap-3 text-lg"
        >
          <Save size={24} /> তথ্য সংরক্ষণ করুন
        </button>

        {/* HEADMASTER TRANSFER SECTION */}
        {user.role === 'HEADMASTER' && (
          <div className="mt-12 p-6 bg-amber-50 rounded-[2.5rem] border-2 border-amber-200 border-dashed space-y-4">
            <div className="flex items-center gap-3 text-amber-900 mb-2">
              <div className="p-2 bg-amber-200 rounded-xl"><RefreshCw size={20} /></div>
              <h3 className="font-black text-sm uppercase">দায়িত্ব হস্তান্তর (HM Transfer)</h3>
            </div>
            <p className="text-[10px] text-amber-800 font-bold leading-relaxed">
              নতুন প্রধান শিক্ষক দায়িত্ব গ্রহণ করলে পুরাতন প্রধান শিক্ষকের মোবাইল নম্বরে ওটিপি পাঠিয়ে এই অ্যাকাউন্টটি নতুন প্রধান শিক্ষকের নামে ট্রান্সফার করা যাবে।
            </p>
            
            {!isTransferring ? (
              <button 
                onClick={() => setIsTransferring(true)}
                className="w-full bg-amber-500 text-white font-black py-3 rounded-2xl shadow-lg shadow-amber-100 flex items-center justify-center gap-2 text-sm"
              >
                নতুন প্রধান শিক্ষক নিয়োগ করুন
              </button>
            ) : (
              <div className="bg-white p-5 rounded-3xl space-y-4 animate-in fade-in">
                {transferStep === 'INFO' && (
                  <>
                    <FormField label="নতুন প্রধান শিক্ষকের নাম" placeholder="নাম লিখুন" onChange={(val) => setNewHmInfo({...newHmInfo, name: val})} />
                    <FormField label="নতুন মোবাইল নম্বর" placeholder="০১৭********" onChange={(val) => setNewHmInfo({...newHmInfo, mobile: val})} />
                    <FormField label="নতুন পাসওয়ার্ড সেট করুন" type="password" placeholder="********" onChange={(val) => setNewHmInfo({...newHmInfo, password: val})} />
                    <button 
                      onClick={handleTransferSubmit}
                      className="w-full bg-emerald-900 text-white font-black py-3 rounded-xl flex items-center justify-center gap-2"
                    >
                      পুরাতন নম্বরে OTP পাঠান
                    </button>
                    <button onClick={() => setIsTransferring(false)} className="w-full text-gray-400 font-bold text-xs">বাতিল করুন</button>
                  </>
                )}

                {transferStep === 'OTP' && (
                  <div className="text-center space-y-4">
                    <p className="text-xs font-black text-amber-900 flex items-center justify-center gap-2">
                       <AlertTriangle size={14} /> বর্তমান নম্বর ({user.mobile})-এ পাঠানো ৪ সংখ্যার কোডটি দিন
                    </p>
                    <div className="flex justify-center gap-2">
                      {otp.map((digit, i) => (
                        <input
                          key={i}
                          id={`otp-${i}`}
                          type="number"
                          value={digit}
                          onChange={(e) => handleOtpChange(i, e.target.value)}
                          className="w-10 h-12 text-center text-xl font-black bg-gray-50 border border-gray-200 rounded-xl outline-none"
                          maxLength={1}
                        />
                      ))}
                    </div>
                    <button 
                      onClick={confirmTransfer}
                      className="w-full nagad-gradient text-white font-black py-3 rounded-xl"
                    >
                      ট্রান্সফার নিশ্চিত করুন
                    </button>
                  </div>
                )}

                {transferStep === 'SUCCESS' && (
                  <div className="text-center py-4 space-y-3">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                      <CheckCircle2 size={30} />
                    </div>
                    <h4 className="font-black text-emerald-900">ট্রান্সফার সফল হয়েছে!</h4>
                    <p className="text-[10px] text-gray-500 font-bold">অটোমেটিক লগআউট হচ্ছে... নতুন তথ্য দিয়ে পুনরায় লগইন করুন।</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileUpdateView;
