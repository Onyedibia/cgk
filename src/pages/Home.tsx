import { CalendarDays, Clock, MapPin, Play, MessageSquare, ChevronRight, Send, Landmark, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { GROUPS, SERMONS } from '@/src/constants';
import { cn } from '@/src/lib/utils';
import React, { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    intention: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.intention.trim()) newErrors.intention = 'Prayer intention is required';
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ fullName: '', email: '', intention: '' });
        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
      }, 1500);
    }
  };

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative h-[90vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('https://placehold.co/1920x1080/800000/FFFFFF?text=Chapel+of+Grace+Interior')` }}
        >
          <div className="absolute inset-0 cathedral-gradient" />
        </div>
        
        <div className="relative text-center text-white px-4 max-w-4xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 mb-4">
              <div className="liturgical-dot-green" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">Ordinary Time — Green</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-serif mb-4 leading-tight">
              Welcome to <br /> <span className="text-secondary italic">Chapel of Grace and Knowledge</span>
            </h1>
            <p className="text-xl md:text-2xl font-serif italic text-secondary mb-6 underline decoration-secondary/40 underline-offset-4">
              "Growing in Faith — 2025"
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Link to="/join" className="group relative px-8 py-4 bg-primary text-white font-serif font-bold text-lg rounded-none overflow-hidden transition-all hover:bg-primary/90">
              <span className="relative z-10 transition-transform group-hover:-translate-x-1 inline-block">Plan Your Visit</span>
              <ChevronRight className="relative z-10 inline-block ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              <div className="absolute top-0 -left-[100%] w-full h-full bg-white/10 group-hover:left-0 transition-all duration-500" />
            </Link>
            <Link to="/sermons" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white font-serif font-bold text-lg rounded-none transition-all hover:bg-white hover:text-primary">
              Watch Latest Sermon
            </Link>
          </motion.div>
        </div>

        {/* Liturgical Widget Floating */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block">
           <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="flex flex-col items-center gap-2 text-white/60"
           >
              <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to Worship</span>
              <div className="w-0.5 h-12 bg-gradient-to-b from-white/60 to-transparent" />
           </motion.div>
        </div>
      </section>

      {/* 3. SERVICE TIMES */}
      <section id="services" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full -ml-48 -mb-48 blur-3xl outline-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16 space-y-2">
             <h2 className="text-primary font-bold tracking-widest text-sm uppercase">Weekly Liturgy</h2>
             <h3 className="text-4xl md:text-5xl font-serif font-bold text-text">Join Us in Worship</h3>
             <div className="w-24 h-1 bg-secondary mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<Clock className="w-8 h-8 text-white" />}
              time="7:00 AM"
              name="Sunday Matins"
              day="Every Sunday"
              desc="A reflective morning prayer and scripture reading to begin the Lord's day."
            />
            <ServiceCard 
              icon={<Landmark className="w-8 h-8 text-white" />}
              time="9:00 AM"
              name="Holy Communion"
              day="Every Sunday"
              desc="Our main liturgical service featuring hymns, word, and the Eucharist."
              featured
            />
            <ServiceCard 
              icon={<MessageSquare className="w-8 h-8 text-white" />}
              time="5:00 PM"
              name="Midweek Service"
              day="Wednesdays"
              desc="Deeper Bible study and corporate prayer in the middle of our busy weeks."
            />
          </div>
        </div>
      </section>

      {/* 4. ABOUT & 5. VICAR */}
      <section id="about" className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <div className="space-y-8">
              <div className="space-y-4">
                 <h3 className="text-secondary font-bold tracking-widest text-sm uppercase">Our Mission</h3>
                 <h4 className="text-4xl font-serif font-bold text-text leading-tight">Grounded in Truth, <br /> Growing in Grace.</h4>
                 <p className="text-lg text-text/70 leading-relaxed">
                    At Chapel of Grace and Knowledge, we are committed to the Great Commission. 
                    Our mission is to nurture a community that thrives on deep biblical knowledge 
                    and manifests the unconditional grace of Jesus Christ in all of life's seasons.
                 </p>
                 <div className="pt-4">
                    <button className="px-6 py-3 border-2 border-primary text-primary font-bold font-serif hover:bg-primary hover:text-white transition-all">
                      Read Our History
                    </button>
                 </div>
              </div>

              {/* Vicar's Corner */}
              <div className="bg-white p-8 border-l-4 border-primary shadow-sm space-y-6">
                 <div className="flex items-center gap-6">
                    <img 
                      src="https://placehold.co/120x120/800000/FFFFFF?text=Vicar" 
                      alt="The Vicar" 
                      className="w-24 h-24 rounded-full object-cover border-4 border-secondary/20"
                    />
                    <div>
                      <h5 className="font-serif text-xl font-bold text-primary">The Rev. Canon John Doe</h5>
                      <p className="text-sm text-secondary font-medium italic">Vicar, CGK</p>
                    </div>
                 </div>
                 <p className="italic text-text/80 leading-relaxed">
                    "My beloved Parishioners, we welcome you with the joy of the Lord. 
                    It is our prayer that as you engage with us, you will find 
                    refreshment for your soul and clarity for your path."
                 </p>
              </div>
           </div>

           <div className="relative">
              <div className="aspect-[4/5] bg-secondary/10 overflow-hidden">
                <img 
                  src="https://placehold.co/800x1000/800000/FFFFFF?text=Church+Building" 
                  alt="Our Sanctuary" 
                  className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-primary p-12 text-white hidden md:block">
                 <span className="text-6xl font-serif font-bold block mb-2">25+</span>
                 <span className="text-xs uppercase tracking-[0.3em] font-bold">Years of Faithfulness</span>
              </div>
           </div>
        </div>
      </section>

      {/* 6. SERMON PREVIEW */}
      <section className="bg-primary text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
              <div className="space-y-4">
                <h3 className="text-secondary font-bold tracking-widest text-sm uppercase">Word on the Go</h3>
                <h4 className="text-4xl font-serif font-bold">Latest Sermon Feed</h4>
              </div>
              <Link to="/sermons" className="text-secondary font-bold flex items-center gap-2 hover:translate-x-2 transition-all">
                View Sermon Archives <ChevronRight />
              </Link>
           </div>

           <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-none p-6 md:p-10 flex flex-col lg:flex-row gap-12">
              <div className="lg:w-1/2 relative group cursor-pointer">
                 <img 
                  src={SERMONS[0].thumbnail} 
                  alt="Sermon Thumbnail" 
                  className="w-full aspect-video object-cover"
                 />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                       <Play className="fill-white text-white translate-x-0.5" />
                    </div>
                 </div>
              </div>
              <div className="lg:w-1/2 space-y-6 flex flex-col justify-center">
                 <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary text-xs font-bold rounded-sm uppercase tracking-widest">
                    Featured Sermon
                 </div>
                 <h5 className="text-3xl font-serif font-bold leading-tight">{SERMONS[0].title}</h5>
                 <div className="flex flex-wrap gap-6 text-sm text-white/60 font-medium italic">
                    <span>Preacher: {SERMONS[0].preacher}</span>
                    <span>Ref: {SERMONS[0].scripture}</span>
                    <span>Date: {new Date(SERMONS[0].date).toLocaleDateString()}</span>
                 </div>
                 <div className="flex gap-4 pt-4">
                    <button className="px-8 py-3 bg-secondary text-primary font-bold font-serif hover:bg-white hover:text-primary transition-all">
                      Watch Now
                    </button>
                    <button className="px-8 py-3 border border-white/30 text-white font-bold font-serif hover:bg-white hover:text-primary transition-all">
                      Listen to Podcast
                    </button>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 7. MINISTRIES PREVIEW */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h3 className="text-secondary font-bold tracking-widest text-sm uppercase mb-2">Our Groups</h3>
              <h4 className="text-4xl font-serif font-bold text-text">Get Involved</h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {GROUPS.slice(0, 4).map((group) => (
                  <Link key={group.id} to={`/ministries?group=${group.id}`} className="group space-y-6">
                    <div className="aspect-square bg-bg overflow-hidden relative border border-secondary/10">
                       <img 
                        src={group.leadershipPhoto} 
                        alt={group.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                       />
                       <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8 text-center text-white">
                          <p className="text-sm italic font-serif leading-relaxed">{group.tagline}</p>
                       </div>
                    </div>
                    <div className="text-center">
                       <h5 className="text-xl font-serif font-bold group-hover:text-primary transition-colors">{group.name}</h5>
                       <span className="text-xs uppercase font-bold tracking-widest text-secondary">Ministry Team</span>
                    </div>
                  </Link>
               ))}
            </div>

            <div className="text-center mt-16">
               <Link to="/ministries" className="px-10 py-4 bg-primary text-white font-serif font-bold text-lg hover:bg-primary/90 transition-all">
                  View All Ministries
               </Link>
            </div>
         </div>
      </section>

      {/* 8. WEEKLY ACTIVITIES */}
      <section className="py-24 bg-bg border-y border-secondary/20">
         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
               <h3 className="text-4xl font-serif font-bold text-text">Weekly Activities</h3>
               <div className="w-12 h-1 bg-secondary mx-auto mt-4" />
            </div>

            <div className="overflow-x-auto shadow-xl">
               <table className="w-full bg-white text-left">
                  <thead className="bg-primary text-white font-serif">
                     <tr>
                        <th className="p-5 border-r border-white/10 uppercase tracking-widest text-xs font-bold">Day</th>
                        <th className="p-5 border-r border-white/10 uppercase tracking-widest text-xs font-bold">Activity</th>
                        <th className="p-5 border-r border-white/10 uppercase tracking-widest text-xs font-bold">Time</th>
                        <th className="p-5 uppercase tracking-widest text-xs font-bold">Location</th>
                     </tr>
                  </thead>
                  <tbody>
                     <tr className="border-b border-secondary/10 hover:bg-secondary/5 transition-colors">
                        <td className="p-5 font-bold text-primary font-serif">Sunday</td>
                        <td className="p-5 font-medium">Holy Communion Service</td>
                        <td className="p-5 opacity-60">9:00 AM</td>
                        <td className="p-5 opacity-60">Main Sanctuary</td>
                     </tr>
                     <tr className="border-b border-secondary/10 hover:bg-secondary/5 transition-colors">
                        <td className="p-5 font-bold text-primary font-serif">Wednesday</td>
                        <td className="p-5 font-medium">Mid-Week Bible Study</td>
                        <td className="p-5 opacity-60">5:00 PM</td>
                        <td className="p-5 opacity-60">Parish Hall</td>
                     </tr>
                     <tr className="border-b border-secondary/10 hover:bg-secondary/5 transition-colors">
                        <td className="p-5 font-bold text-primary font-serif">Friday</td>
                        <td className="p-5 font-medium">Corporate Prayer Meeting</td>
                        <td className="p-5 opacity-60">6:00 PM</td>
                        <td className="p-5 opacity-60">Online / Sanctuary</td>
                     </tr>
                     <tr className="hover:bg-secondary/5 transition-colors">
                        <td className="p-5 font-bold text-primary font-serif">Saturday</td>
                        <td className="p-5 font-medium">Choir Rehearsal</td>
                        <td className="p-5 opacity-60">4:00 PM</td>
                        <td className="p-5 opacity-60">Choir Loft</td>
                     </tr>
                  </tbody>
               </table>
            </div>
         </div>
      </section>

      {/* 9. PRAYER REQUEST */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20">
           <div className="bg-primary p-12 text-white flex flex-col justify-between">
              <div className="space-y-6">
                <h3 className="text-secondary font-bold tracking-widest text-sm uppercase">Support & Prayer</h3>
                <h4 className="text-5xl font-serif font-bold leading-tight">We Are Here <br /> To Pray With You.</h4>
                <p className="text-lg text-white/70 leading-relaxed italic border-l-2 border-secondary pl-6">
                  "Confess your faults one to another, and pray one for another, that ye may be healed. 
                  The effectual fervent prayer of a righteous man availeth much." — James 5:16
                </p>
              </div>
              <div className="pt-12">
                 <p className="text-secondary font-bold text-sm uppercase tracking-widest mb-2">Note:</p>
                 <p className="text-xs text-white/50">Your request goes directly to the Vicar and is handled with strict confidentiality.</p>
              </div>
           </div>

           <div className="space-y-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs uppercase font-bold tracking-widest text-text/60">Full Name</label>
                       <input 
                        type="text" 
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        className={cn(
                          "w-full p-4 bg-bg border focus:border-primary outline-none transition-all",
                          errors.fullName ? "border-red-500" : "border-secondary/20"
                        )} 
                        placeholder="Enter name" 
                       />
                       {errors.fullName && <p className="text-[10px] font-bold text-red-500 uppercase">{errors.fullName}</p>}
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs uppercase font-bold tracking-widest text-text/60">Email (Optional)</label>
                       <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className={cn(
                          "w-full p-4 bg-bg border focus:border-primary outline-none transition-all",
                          errors.email ? "border-red-500" : "border-secondary/20"
                        )} 
                        placeholder="Enter email" 
                       />
                       {errors.email && <p className="text-[10px] font-bold text-red-500 uppercase">{errors.email}</p>}
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-text/60">Prayer Intention</label>
                    <textarea 
                      rows={5} 
                      value={formData.intention}
                      onChange={(e) => setFormData({...formData, intention: e.target.value})}
                      className={cn(
                        "w-full p-4 bg-bg border focus:border-primary outline-none transition-all resize-none",
                        errors.intention ? "border-red-500" : "border-secondary/20"
                      )} 
                      placeholder="How can we stand in faith with you?"
                    ></textarea>
                    {errors.intention && <p className="text-[10px] font-bold text-red-500 uppercase">{errors.intention}</p>}
                 </div>

                 <AnimatePresence mode="wait">
                   {isSubmitted ? (
                     <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-green-50 border border-green-200 p-4 flex items-center gap-3 text-green-800"
                     >
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                        <div>
                          <p className="font-bold text-sm">Request Received</p>
                          <p className="text-xs">Your prayer intention has been sent to the Vicar.</p>
                        </div>
                     </motion.div>
                   ) : (
                     <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-primary text-white font-serif font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary/95 transition-all shadow-xl shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
                     >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Processing...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" /> Submit Request
                          </>
                        )}
                     </button>
                   )}
                 </AnimatePresence>
              </form>
           </div>
        </div>
      </section>

      {/* 10. GIVE Section */}
      <section id="give" className="py-24 bg-gradient-to-br from-bg to-white text-center">
         <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="space-y-4">
              <Landmark className="w-16 h-16 text-secondary mx-auto mb-6" />
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-text">Sow Into the Kingdom</h3>
              <p className="text-text/70 italic leading-relaxed">
                "Honour the Lord with thy substance, and with the firstfruits of all thine increase." — Proverbs 3:9
              </p>
            </div>

            <div className="bg-white p-12 border-2 border-secondary/20 shadow-2xl space-y-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 -mr-12 -mt-12 rotate-45" />
               <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 -ml-12 -mb-12 rotate-45" />

               <div className="space-y-4 relative z-10">
                  <p className="text-xs uppercase font-bold tracking-[0.3em] text-secondary">Bank Transfer Details</p>
                  <div className="space-y-1">
                     <p className="text-xl font-serif font-bold text-black">First Bank Nigeria</p>
                     <p className="text-3xl font-mono text-primary font-bold">1234567890</p>
                     <p className="text-sm font-medium uppercase tracking-widest text-text/60">Chapel of Grace & Knowledge</p>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10">
                  <button className="px-12 py-4 bg-secondary text-primary font-bold font-serif text-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                    Give Online Now
                  </button>
                  <p className="text-xs text-text/40 font-medium">Safe & Secure via Paystack</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, time, name, day, desc, featured = false }: any) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={cn(
        "p-10 border-b-4 relative shadow-lg group transition-all gold-border",
        featured ? "bg-primary text-white border-secondary scale-105 z-10" : "bg-white border-primary"
      )}
    >
      <div className={cn(
        "w-16 h-16 flex items-center justify-center mb-8 bg-primary rounded-none shadow-lg",
        featured ? "bg-secondary" : "bg-primary"
      )}>
        {icon}
      </div>
      <div className="space-y-4">
        <span className={cn(
          "text-xs font-bold uppercase tracking-[0.2em]",
          featured ? "text-secondary" : "text-primary"
        )}>{day}</span>
        <h4 className="text-2xl font-serif font-bold leading-tight uppercase tracking-tight">{name}</h4>
        <p className={cn(
          "text-3xl font-serif font-bold italic",
          featured ? "text-white" : "text-primary"
        )}>{time}</p>
        <p className={cn(
          "text-sm leading-relaxed",
          featured ? "text-white/80" : "text-black/60"
        )}>{desc}</p>
      </div>
    </motion.div>
  );
}
