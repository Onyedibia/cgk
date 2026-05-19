import { Calendar, MapPin, ChevronRight, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import { DIOCESAN_EVENTS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export default function Diocese() {
  return (
    <div className="bg-bg min-h-screen">
      {/* Header */}
      <header className="bg-bg py-24 border-b border-primary/20 bg-cover bg-fixed relative" style={{ backgroundImage: `url('https://placehold.co/1920x1080/FFFFFF/800000?text=Anglican+Diocese+Shield')`, backgroundBlendMode: 'overlay' }}>
         <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary">Diocesan News</h1>
            <p className="text-xl italic font-serif text-text/70">"One Body, One Spirit, One Hope of Our Calling"</p>
            <div className="w-32 h-1 bg-secondary mx-auto" />
         </div>
         <div className="absolute inset-0 bg-white/80" />
      </header>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
         <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-secondary -translate-x-1/2 opacity-20 hidden md:block" />

            <div className="space-y-16">
               {DIOCESAN_EVENTS.map((event, index) => (
                  <motion.div 
                    key={event.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={cn(
                      "relative flex flex-col md:flex-row items-center gap-8 md:gap-0",
                      index % 2 === 0 ? "md:flex-row-reverse" : ""
                    )}
                  >
                     {/* Timeline Dot */}
                     <div className="hidden md:flex absolute left-1/2 top-1/2 w-6 h-6 rounded-full bg-white border-4 border-primary -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                     </div>

                     {/* Content Card */}
                     <div className="w-full md:w-[45%]">
                        <div className="bg-white p-10 shadow-2xl border-t-4 border-primary space-y-6 group hover:translate-y-[-5px] transition-all">
                           <div className="flex flex-wrap items-center gap-3">
                              <span className={cn(
                                "px-3 py-1 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1",
                                event.type === 'Synod' ? "bg-primary text-white" : 
                                event.type === "Bishop's Visit" ? "bg-secondary text-primary" : "bg-accent text-white"
                              )}>
                                 <Tag className="w-3 h-3" /> {event.type}
                              </span>
                              {event.fee && (
                                <span className="text-[10px] font-bold text-danger italic">Registration: {event.fee}</span>
                              )}
                           </div>

                           <div className="space-y-2">
                              <h3 className="text-2xl font-serif font-bold text-text group-hover:text-primary transition-colors">{event.name}</h3>
                              <div className="flex items-center gap-6 text-sm text-text/50 font-medium">
                                 <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-primary" /> {new Date(event.date).toLocaleDateString()}</span>
                                 <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary" /> {event.location}</span>
                              </div>
                           </div>

                           <p className="text-sm leading-relaxed text-text/70 italic">
                             {event.description}
                           </p>

                           <div className="pt-4 flex gap-4">
                              <button className="px-6 py-2 bg-primary text-white font-serif text-sm font-bold hover:bg-primary/90 transition-all">
                                 Read More
                              </button>
                              {event.fee && (
                                <button className="px-6 py-2 border-2 border-secondary text-secondary font-serif text-sm font-bold hover:bg-secondary hover:text-primary transition-all">
                                   Register 
                                </button>
                              )}
                           </div>
                        </div>
                     </div>

                     {/* Time Date Label on other side */}
                     <div className={cn(
                       "w-full md:w-[45%] text-center md:text-left",
                       index % 2 === 0 ? "md:text-left" : "md:text-right"
                     )}>
                        <h4 className="text-4xl md:text-5xl font-serif font-bold text-primary/20 opacity-50 selection:bg-none">
                          {new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: '2-digit' })}
                        </h4>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Diocesan Link Section */}
      <section className="bg-primary py-20 text-white text-center">
         <div className="max-w-2xl mx-auto px-4 space-y-8">
            <h2 className="text-3xl font-serif font-bold">Stay Connected with the Bishopric</h2>
            <p className="opacity-70 leading-relaxed italic">"For just as the body is one and has many members, and all the members of the body, though many, are one body, so it is with Christ."</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
                <button className="px-10 py-4 bg-secondary text-primary font-bold font-serif hover:bg-white hover:text-primary transition-all">
                   Visit Diocesan Website
                </button>
                <button className="px-10 py-4 border border-white/30 text-white font-bold font-serif hover:bg-white hover:text-primary transition-all">
                   Bishop's Monthly Newsletter
                </button>
            </div>
         </div>
      </section>
    </div>
  );
}
