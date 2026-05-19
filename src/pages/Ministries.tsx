import { MapPin, Phone, Mail, Instagram, ChevronRight, Users, Heart, Music, ShieldCheck, Video, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { GROUPS } from '@/src/constants';
import { cn } from '@/src/lib/utils';
import { Group } from '@/src/types';

export default function Ministries() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);

  useEffect(() => {
    const groupId = searchParams.get('group');
    if (groupId) {
      const group = GROUPS.find(g => g.id === groupId);
      if (group) setSelectedGroup(group);
    } else {
      setSelectedGroup(null);
    }
  }, [searchParams]);

  const selectGroup = (group: Group) => {
    setSearchParams({ group: group.id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getIcon = (id: string) => {
    switch(id) {
      case 'choir': return <Music />;
      case 'ayf': return <Heart />;
      case 'mca': return <ShieldCheck />;
      case 'mu': return <Users />;
      case 'ushers': return <LayoutGrid />;
      case 'media': return <Video />;
      default: return <Users />;
    }
  }

  return (
    <div className="bg-bg min-h-screen pb-24">
      {/* Header */}
      <header className="bg-white py-20 border-b border-secondary/20">
         <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
            <h1 className="text-5xl font-serif font-bold text-primary">Groups & Ministries</h1>
            <p className="text-secondary font-serif italic text-xl">The Hub of Christian Brotherhood & Stewardship</p>
         </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatePresence mode="wait">
          {!selectedGroup ? (
            <motion.div 
              key="hub"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
               {GROUPS.map((group) => (
                 <div 
                  key={group.id} 
                  onClick={() => selectGroup(group)}
                  className="bg-white p-8 border border-secondary/10 shadow-sm cursor-pointer group hover:bg-primary transition-all duration-500"
                 >
                    <div className="w-16 h-16 bg-bg flex items-center justify-center mb-6 border border-secondary group-hover:scale-110 transition-transform">
                       <span className="text-secondary">
                         {getIcon(group.id)}
                       </span>
                    </div>
                    <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-white transition-colors">{group.name}</h3>
                    <p className="text-sm text-text/60 italic group-hover:text-white/60 transition-colors mb-6">{group.tagline}</p>
                    <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs group-hover:text-secondary group-hover:gap-4 transition-all">
                       Learn More <ChevronRight className="w-4 h-4" />
                    </div>
                 </div>
               ))}
            </motion.div>
          ) : (
            <motion.div 
              key="detail"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="space-y-16"
            >
               {/* Detail View Header */}
               <div className="flex flex-col md:flex-row gap-12 items-start">
                  <div className="w-full md:w-1/3 aspect-square bg-secondary/10 relative">
                     <img src={selectedGroup.leadershipPhoto} alt={selectedGroup.coordinator} className="w-full h-full object-cover grayscale-[0.2]" />
                     <div className="absolute inset-0 border border-secondary -m-4 z-[-1]" />
                  </div>
                  <div className="w-full md:w-2/3 space-y-8 pt-4">
                     <div>
                       <button onClick={() => setSearchParams({})} className="text-xs uppercase font-bold tracking-[0.3em] text-secondary mb-4 hover:text-primary transition-colors">
                          ← Back to All Ministries
                       </button>
                       <h2 className="text-5xl font-serif font-bold text-primary mb-2">{selectedGroup.name}</h2>
                       <p className="text-2xl font-serif italic text-text opacity-70">"{selectedGroup.tagline}"</p>
                     </div>

                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-secondary/20">
                        <div className="space-y-3">
                           <h4 className="text-xs uppercase font-bold tracking-widest text-secondary">Leadership</h4>
                           <p className="font-serif text-lg font-bold">{selectedGroup.coordinator}</p>
                           <p className="text-sm flex items-center gap-2 text-text/60"><Mail className="w-4 h-4 text-primary" /> {selectedGroup.contact.split(' | ')[1]}</p>
                           <p className="text-sm flex items-center gap-2 text-text/60"><Phone className="w-4 h-4 text-primary" /> {selectedGroup.contact.split(' | ')[0]}</p>
                        </div>
                        <div className="space-y-3">
                           <h4 className="text-xs uppercase font-bold tracking-widest text-secondary">Activity Feed</h4>
                           <div className="bg-white p-4 shadow-sm border-l-2 border-primary space-y-1">
                              <p className="text-xs font-bold text-primary italic">Next Gathering</p>
                              <p className="font-serif font-bold">{selectedGroup.nextMeeting}</p>
                           </div>
                           <div className="bg-white p-4 shadow-sm border-l-2 border-secondary space-y-1">
                              <p className="text-xs font-bold text-secondary italic">Group Anniversary</p>
                              <p className="font-serif font-bold">{selectedGroup.anniversary}</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Gallery Section */}
               <div className="space-y-8">
                  <h3 className="text-3xl font-serif font-bold text-center">Recent Ministry Outings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     {[1,2,3].map(i => (
                        <div key={i} className="aspect-video bg-secondary/5 overflow-hidden group">
                           <img 
                            src={`https://placehold.co/800x600/800000/FFFFFF?text=${selectedGroup.name.replace(' ', '+')}+Photo+${i}`} 
                            alt="Outing" 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                           />
                        </div>
                     ))}
                  </div>
                  <div className="text-center pt-8">
                     <button className="px-10 py-4 bg-primary text-white font-serif font-bold text-lg shadow-xl shadow-primary/20 hover:shadow-2xl transition-all">
                        Request to Join {selectedGroup.name}
                     </button>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
