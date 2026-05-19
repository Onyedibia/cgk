import { Landmark, Heart, ShieldCheck, ChevronRight, Copy, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

export default function Give() {
  const [copied, setCopied] = useState(false);

  const copyAccount = () => {
    navigator.clipboard.writeText('1234567890');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-bg min-h-screen">
      {/* Header */}
      <header className="bg-primary py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://placehold.co/1920x1080/000000/FFFFFF?text=Giving+Hands')] bg-cover" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-4">
          <h1 className="serif-display text-5xl md:text-6xl font-bold">Stewardship & Giving</h1>
          <p className="text-xl text-secondary font-serif italic">"God loveth a cheerful giver." — 2 Corinthians 9:7</p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Why We Give */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-primary">Why We Give</h2>
              <div className="w-16 h-1 bg-secondary mb-6" />
              <p className="text-lg text-text/70 leading-relaxed italic">
                Giving is an act of worship and a response to the grace we have received. Your generous contributions support our local ministries, 
                diocesan missions, and the upkeep of our spiritual home.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <GivingCard 
                icon={<Heart className="text-secondary" />}
                title="Tithes & Offerings"
                desc="Supporting the everyday administration and spiritual work of the Chapel."
              />
              <GivingCard 
                icon={<ShieldCheck className="text-secondary" />}
                title="Special Projects"
                desc="Building funds, youth outreach, and community welfare programs."
              />
            </div>

            <div className="bg-white p-8 border-l-4 border-secondary shadow-sm italic text-sm text-text/60">
              "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver."
            </div>
          </div>

          {/* How to Give */}
          <div className="space-y-10">
            <div className="bg-white p-10 gold-border shadow-2xl space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -mr-16 -mt-16 rotate-45" />
              
              <div className="text-center space-y-2">
                <h3 className="serif-display text-2xl font-bold text-primary">Transfer Details</h3>
                <p className="text-xs uppercase tracking-widest text-text/40">Secure Bank Transfer</p>
              </div>

              <div className="space-y-6 pt-6 border-t border-secondary/10">
                <div className="flex justify-between items-center group">
                   <span className="text-xs uppercase font-bold text-text/40">Bank Name</span>
                   <span className="font-serif font-bold text-lg">First Bank Nigeria</span>
                </div>
                <div className="flex justify-between items-center group">
                   <span className="text-xs uppercase font-bold text-text/40">Account Name</span>
                   <span className="font-serif font-bold text-lg">Chapel of Grace & Knowledge</span>
                </div>
                <div className="flex justify-between items-center bg-bg p-6 border border-secondary/20 relative group">
                   <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-secondary">Account Number</span>
                      <p className="text-3xl font-mono font-bold text-primary tracking-tighter">1234567890</p>
                   </div>
                   <button 
                    onClick={copyAccount}
                    className="p-3 bg-white border border-secondary/20 hover:border-primary transition-all text-primary"
                   >
                     {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                   </button>
                   {copied && <span className="absolute -top-8 right-0 text-[10px] font-bold text-green-600 uppercase">Copied!</span>}
                </div>
              </div>

              <div className="space-y-4">
                <button className="w-full py-4 bg-secondary text-primary font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-lg">
                  Give Online Now
                </button>
                <div className="flex items-center justify-center gap-2 opacity-40">
                   <img src="https://placehold.co/100x30/FFFFFF/000000?text=Paystack" alt="Paystack" className="h-4" />
                   <span className="text-[10px] font-bold">Secure SSL Secured</span>
                </div>
              </div>
            </div>

            <div className="bg-primary p-8 text-white space-y-4 text-center">
               <Landmark className="w-10 h-10 text-secondary mx-auto" />
               <h4 className="font-serif font-bold text-xl">Tax-Efficient Giving</h4>
               <p className="text-sm text-white/70 italic">Members can request annual donation statements from the Church Clerk for tax or record purposes.</p>
               <button className="text-secondary text-xs uppercase font-bold tracking-[0.2em] underline underline-offset-4">Contact Clerk</button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

function GivingCard({ icon, title, desc }: any) {
  return (
    <div className="p-6 bg-white border border-secondary/10 hover:border-secondary transition-all group">
      <div className="w-12 h-12 bg-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="font-serif font-bold text-lg mb-2">{title}</h4>
      <p className="text-sm text-text/60 leading-relaxed">{desc}</p>
    </div>
  );
}
