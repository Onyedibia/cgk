import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, ChevronLeft, User, Cross, Settings, PartyPopper } from 'lucide-react';
import { GROUPS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export default function Join() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    surname: '',
    dob: '',
    gender: 'Male',
    maritalStatus: 'Single',
    phone: '',
    email: '',
    address: '',
    baptized: 'No',
    confirmed: 'No',
    communicant: 'No',
    homeParish: '',
    selectedGroups: [] as string[],
    skills: '',
    interests: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [memberId, setMemberId] = useState('');

  const calculateAge = (birthday: string) => {
    if (!birthday) return 0;
    const ageDifMs = Date.now() - new Date(birthday).getTime();
    const ageDate = new Date(ageDifMs);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `CGK-2025-${Math.floor(Math.random() * 9000 + 1000)}`;
    setMemberId(newId);
    setIsSubmitted(true);
  };

  const toggleGroup = (id: string) => {
    setFormData(prev => ({
      ...prev,
      selectedGroups: prev.selectedGroups.includes(id)
        ? prev.selectedGroups.filter(g => g !== id)
        : [...prev.selectedGroups, id]
    }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full bg-white p-12 border-4 border-primary text-center space-y-8 shadow-2xl relative"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 -mr-16 -mt-16 rotate-45" />
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-serif font-bold text-primary">Welcome Home!</h1>
            <p className="text-lg text-text/70 italic">"Behold, how good and how pleasant it is for brethren to dwell together in unity!"</p>
          </div>
          
          <div className="bg-bg p-8 border-2 border-secondary/20 space-y-4">
             <p className="text-xs font-bold uppercase tracking-widest text-secondary">Your Member ID</p>
             <p className="text-5xl font-mono text-primary font-bold tracking-tighter">{memberId}</p>
             <p className="text-[10px] text-text/40 pt-4 uppercase tracking-[0.2em]">Save this ID for all future correspondence.</p>
          </div>

          <div className="pt-4">
            <button 
              onClick={() => window.location.href = '/'}
              className="px-10 py-4 bg-primary text-white font-serif font-bold text-lg hover:bg-primary/95 transition-all shadow-xl shadow-primary/10"
            >
              Return Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-serif font-bold text-primary">Member Registration</h1>
            <span className="text-sm font-bold text-secondary uppercase tracking-[0.2em]">Step {step} of 3</span>
          </div>
          <div className="h-3 w-full bg-white border border-secondary/20">
             <motion.div 
               animate={{ width: `${(step/3) * 100}%` }}
               className="h-full bg-primary"
             />
          </div>
        </div>

        <motion.form 
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          onSubmit={handleSubmit}
          className="bg-white p-8 md:p-12 shadow-2xl space-y-12 relative"
        >
          {/* STEP 1: PERSONAL PROFILE */}
          {step === 1 && (
            <div className="space-y-10">
              <div className="flex items-center gap-4 text-primary border-b-2 border-secondary pb-4">
                <User className="w-8 h-8" />
                <h2 className="text-2xl font-serif font-bold">Personal Profile</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <InputGroup label="First Name" value={formData.firstName} onChange={(v) => setFormData({...formData, firstName: v})} placeholder="Enter first name" />
                 <InputGroup label="Middle Name" value={formData.middleName} onChange={(v) => setFormData({...formData, middleName: v})} placeholder="Enter middle name" />
                 <InputGroup label="Surname" value={formData.surname} onChange={(v) => setFormData({...formData, surname: v})} placeholder="Enter surname" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <label className="text-xs uppercase font-bold tracking-widest text-text/60">Date of Birth</label>
                    <div className="flex items-center gap-4">
                      <input 
                        type="date" 
                        value={formData.dob}
                        onChange={(e) => setFormData({...formData, dob: e.target.value})}
                        className="flex-1 p-4 bg-bg border border-secondary/20 outline-none focus:border-primary" 
                      />
                      <div className="px-6 py-4 bg-secondary text-primary font-bold font-serif min-w-[80px] text-center">
                         {calculateAge(formData.dob)} <br /> <span className="text-[10px] uppercase">Age</span>
                      </div>
                    </div>
                 </div>
                 <div className="space-y-4">
                    <label className="text-xs uppercase font-bold tracking-widest text-text/60">Gender</label>
                    <div className="flex gap-8 pt-4">
                      {['Male', 'Female'].map(g => (
                        <label key={g} className="flex items-center gap-2 cursor-pointer group">
                           <input 
                            type="radio" 
                            name="gender" 
                            checked={formData.gender === g} 
                            onChange={() => setFormData({...formData, gender: g as any})} 
                            className="hidden"
                          />
                           <div className={cn(
                             "w-5 h-5 border-2 flex items-center justify-center transition-all",
                             formData.gender === g ? "border-primary bg-primary" : "border-secondary/40"
                           )}>
                             {formData.gender === g && <div className="w-2 h-2 bg-white" />}
                           </div>
                           <span className={cn("font-medium transition-colors", formData.gender === g ? "text-primary" : "text-text/60")}>{g}</span>
                        </label>
                      ))}
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-4">
                   <label className="text-xs uppercase font-bold tracking-widest text-text/60 block">Marital Status</label>
                   <select 
                    value={formData.maritalStatus}
                    onChange={(e) => setFormData({...formData, maritalStatus: e.target.value as any})}
                    className="w-full p-4 bg-bg border border-secondary/20 outline-none focus:border-primary appearance-none cursor-pointer"
                   >
                     {['Single', 'Married', 'Widowed', 'Divorced'].map(s => <option key={s} value={s}>{s}</option>)}
                   </select>
                 </div>
                 <InputGroup label="Phone Number" value={formData.phone} onChange={(v) => setFormData({...formData, phone: v})} placeholder="080 123 4567" />
              </div>

              <div className="space-y-6">
                 <InputGroup label="Email Address" value={formData.email} onChange={(v) => setFormData({...formData, email: v})} placeholder="email@address.com" />
                 <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-text/60">Residential Address</label>
                    <textarea 
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      rows={3} 
                      className="w-full p-4 bg-bg border border-secondary/20 outline-none focus:border-primary resize-none" 
                    />
                 </div>
              </div>
            </div>
          )}

          {/* STEP 2: ECCLESIASTICAL STATUS */}
          {step === 2 && (
            <div className="space-y-10">
              <div className="flex items-center gap-4 text-primary border-b-2 border-secondary pb-4">
                <Cross className="w-8 h-8" />
                <h2 className="text-2xl font-serif font-bold">Ecclesiastical Status</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                 <RadioGroup label="Baptized?" value={formData.baptized} onChange={(v) => setFormData({...formData, baptized: v})} />
                 <RadioGroup label="Confirmed?" value={formData.confirmed} onChange={(v) => setFormData({...formData, confirmed: v})} />
                 <RadioGroup label="Communicant?" value={formData.communicant} onChange={(v) => setFormData({...formData, communicant: v})} />
              </div>

              <div className="space-y-4">
                 <label className="text-xs uppercase font-bold tracking-widest text-text/60">Home Parish / Previous Diocese</label>
                 <input 
                  type="text" 
                  value={formData.homeParish}
                  onChange={(e) => setFormData({...formData, homeParish: e.target.value})}
                  className="w-full p-5 bg-bg border border-secondary/20 outline-none focus:border-primary" 
                  placeholder="Where are you transferring from? (if applicable)" 
                />
              </div>
              
              <div className="bg-bg p-6 italic text-text/60 text-sm border-l-4 border-secondary">
                "For we were all baptized by one Spirit so as to form one body—whether Jews or Gentiles, slave or free—and we were all given the one Spirit to drink."
              </div>
            </div>
          )}

          {/* STEP 3: SERVICE & ENGAGEMENT */}
          {step === 3 && (
            <div className="space-y-10">
              <div className="flex items-center gap-4 text-primary border-b-2 border-secondary pb-4">
                <Settings className="w-8 h-8" />
                <h2 className="text-2xl font-serif font-bold">Service & Engagement</h2>
              </div>

              <div className="space-y-6">
                <label className="text-xs uppercase font-bold tracking-widest text-text/60 block mb-4">Current Groups/Ministries Interested In (Select all that apply)</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   {GROUPS.map(group => (
                     <label key={group.id} className="flex items-center gap-3 p-4 bg-bg border border-secondary/10 cursor-pointer hover:border-primary transition-all">
                        <input 
                          type="checkbox" 
                          checked={formData.selectedGroups.includes(group.id)} 
                          onChange={() => toggleGroup(group.id)}
                          className="w-5 h-5 accent-primary"
                        />
                        <span className={cn("font-serif font-bold", formData.selectedGroups.includes(group.id) ? "text-primary" : "text-text/70")}>{group.name}</span>
                     </label>
                   ))}
                   <label className="flex items-center gap-3 p-4 bg-secondary/10 border border-secondary/10 cursor-pointer italic">
                      <input type="checkbox" className="w-5 h-5 accent-primary" />
                      <span>None (I am not currently serving)</span>
                   </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-text/60">Professional Skills</label>
                    <textarea 
                      value={formData.skills}
                      onChange={(e) => setFormData({...formData, skills: e.target.value})}
                      placeholder="e.g. Accounting, Legal, Medical, Carpentry..." 
                      className="w-full p-4 bg-bg border border-secondary/20 outline-none focus:border-primary h-24 resize-none" 
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-text/60">Other Areas of Interest</label>
                    <textarea 
                      value={formData.interests}
                      onChange={(e) => setFormData({...formData, interests: e.target.value})}
                      placeholder="Is there something else you'd like to do?"
                      className="w-full p-4 bg-bg border border-secondary/20 outline-none focus:border-primary h-24 resize-none" 
                    />
                 </div>
              </div>
            </div>
          )}

          {/* FORM ACTIONS */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-12 border-t border-secondary/20">
             {step > 1 ? (
               <button type="button" onClick={handleBack} className="flex items-center gap-2 text-primary font-bold font-serif hover:translate-x-[-4px] transition-all">
                  <ChevronLeft className="w-5 h-5" /> Previous Step
               </button>
             ) : <div />}

             {step < 3 ? (
               <button type="button" onClick={handleNext} className="w-full sm:w-auto px-10 py-5 bg-primary text-white font-serif font-bold text-lg flex items-center justify-center gap-4 hover:shadow-2xl transition-all">
                  Next Step <ChevronRight className="w-5 h-5" />
               </button>
             ) : (
               <button type="submit" className="w-full sm:w-auto px-12 py-5 bg-primary text-white font-serif font-bold text-lg flex items-center justify-center gap-4 hover:shadow-2xl hover:bg-primary/95 transition-all">
                  Complete Registration <PartyPopper className="w-5 h-5" />
               </button>
             )}
          </div>
        </motion.form>
      </div>
    </div>
  );
}

function InputGroup({ label, value, onChange, placeholder }: any) {
  return (
    <div className="space-y-2">
       <label className="text-xs uppercase font-bold tracking-widest text-text/60">{label}</label>
       <input 
        type="text" 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-4 bg-bg border border-secondary/20 outline-none focus:border-primary" 
        placeholder={placeholder} 
      />
    </div>
  );
}

function RadioGroup({ label, value, onChange }: any) {
  return (
    <div className="space-y-4">
      <label className="text-xs uppercase font-bold tracking-widest text-text/60 block">{label}</label>
      <div className="flex gap-6">
        {['Yes', 'No'].map(v => (
          <label key={v} className="flex items-center gap-2 cursor-pointer group">
            <input type="radio" checked={value === v} onChange={() => onChange(v)} className="hidden" />
            <div className={cn(
              "w-5 h-5 border-2 flex items-center justify-center transition-all",
              value === v ? "border-primary bg-primary" : "border-secondary/40"
            )}>
              {value === v && <div className="w-2 h-2 bg-white" />}
            </div>
            <span className={cn("font-medium", value === v ? "text-primary" : "text-text/60")}>{v}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
