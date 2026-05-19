import { Play, Download, Search, ChevronRight, FileText, Filter } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { SERMONS } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export default function Sermons() {
  const [filters, setFilters] = useState({
    category: 'All',
    preacher: 'All',
    series: 'All'
  });
  
  const categories = ['All', ...new Set(SERMONS.map(s => s.category))];
  const preachers = ['All', ...new Set(SERMONS.map(s => s.preacher))];
  const series = ['All', ...new Set(SERMONS.map(s => s.series))];

  const filteredSermons = SERMONS.filter(sermon => {
    return (filters.category === 'All' || sermon.category === filters.category) &&
           (filters.preacher === 'All' || sermon.preacher === filters.preacher) &&
           (filters.series === 'All' || sermon.series === filters.series);
  });

  return (
    <div className="bg-bg min-h-screen">
      {/* Page Header */}
      <header className="bg-primary py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://placehold.co/1920x1080/000000/FFFFFF?text=Scripture+Texture')] bg-repeat" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-4">
          <h1 className="text-5xl md:text-6xl font-serif font-bold">Word & Doctrine</h1>
          <p className="text-xl text-secondary font-serif italic">"Faith cometh by hearing, and hearing by the word of God." — Romans 10:17</p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content: Sermons List */}
          <div className="lg:w-3/4 space-y-12">
            <div className="flex flex-col gap-6 pb-6 border-b border-secondary/20">
               <div className="flex justify-between items-center">
                  <h2 className="text-3xl font-serif font-bold">Search Sermons</h2>
                  <span className="text-xs font-bold text-text/40 uppercase tracking-widest">{filteredSermons.length} found</span>
               </div>
               
               {/* Enhanced Filter Bar */}
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 gold-border-subtle shadow-sm">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-secondary uppercase tracking-widest">Category</label>
                    <div className="flex items-center gap-2 bg-bg px-3 py-2 border border-secondary/10">
                      <Filter className="w-3 h-3 text-primary" />
                      <select 
                        className="bg-transparent outline-none text-[11px] font-bold uppercase tracking-wider w-full"
                        value={filters.category}
                        onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                      >
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-secondary uppercase tracking-widest">Preacher</label>
                    <div className="flex items-center gap-2 bg-bg px-3 py-2 border border-secondary/10">
                      <Filter className="w-3 h-3 text-primary" />
                      <select 
                        className="bg-transparent outline-none text-[11px] font-bold uppercase tracking-wider w-full"
                        value={filters.preacher}
                        onChange={(e) => setFilters(prev => ({ ...prev, preacher: e.target.value }))}
                      >
                        {preachers.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-secondary uppercase tracking-widest">Series</label>
                    <div className="flex items-center gap-2 bg-bg px-3 py-2 border border-secondary/10">
                      <Filter className="w-3 h-3 text-primary" />
                      <select 
                        className="bg-transparent outline-none text-[11px] font-bold uppercase tracking-wider w-full"
                        value={filters.series}
                        onChange={(e) => setFilters(prev => ({ ...prev, series: e.target.value }))}
                      >
                        {series.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {filteredSermons.map((sermon) => (
                <motion.div 
                  key={sermon.id}
                  whileHover={{ y: -5 }}
                  className="bg-white p-5 shadow-sm border border-secondary/10 group"
                >
                  <div className="relative aspect-video overflow-hidden mb-6">
                    <img src={sermon.thumbnail} alt={sermon.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                       <span className="px-3 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-widest self-start">{sermon.category}</span>
                       <span className="px-3 py-1 bg-secondary text-primary text-[10px] font-bold uppercase tracking-widest self-start">{sermon.series}</span>
                    </div>
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <button className="p-4 rounded-full bg-secondary text-primary">
                          <Play className="fill-primary" />
                       </button>
                    </div>
                  </div>
                  <div className="space-y-3">
                     <span className="text-xs font-bold text-secondary uppercase tracking-[0.2em]">{new Date(sermon.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                     <h3 className="text-xl font-serif font-bold hover:text-primary transition-colors cursor-pointer">{sermon.title}</h3>
                     <p className="text-sm italic text-text/60">Preacher: {sermon.preacher}</p>
                     <div className="flex items-center justify-between pt-4 border-t border-secondary/10">
                        <span className="text-xs font-mono text-text/40">{sermon.duration} mins</span>
                        <div className="flex gap-4">
                           <button className="text-primary font-bold text-xs uppercase tracking-widest flex items-center gap-1 hover:text-secondary">
                              Watch Now
                           </button>
                           <button className="text-primary font-bold text-xs uppercase tracking-widest flex items-center gap-1 hover:text-secondary">
                              Audio
                           </button>
                        </div>
                     </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredSermons.length === 0 && (
              <div className="text-center py-20 bg-white gold-border-subtle">
                <p className="text-xl font-serif italic text-text/40">No sermons matching your criteria. Try adjusting your filters.</p>
                <button 
                  onClick={() => setFilters({ category: 'All', preacher: 'All', series: 'All' })}
                  className="mt-6 text-primary font-bold uppercase tracking-widest text-xs underline underline-offset-4"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>

          {/* Sidebar: Study Materials & Archives */}
          <div className="lg:w-1/4 space-y-12">
             <div className="space-y-6">
                <h3 className="text-2xl font-serif font-bold pb-2 border-b-2 border-primary inline-block">Study Materials</h3>
                <div className="space-y-4">
                   {[1, 2, 3].map(item => (
                     <div key={item} className="bg-white p-6 border-l-4 border-secondary shadow-sm group hover:bg-secondary/5 transition-colors cursor-pointer">
                        <FileText className="w-8 h-8 text-secondary mb-4" />
                        <h4 className="font-serif font-bold text-lg mb-1">Weekly Lectionary Study</h4>
                        <p className="text-xs text-text/40 mb-4">May 18 - May 24, 2025</p>
                        <button className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider group-hover:gap-4 transition-all">
                           Download PDF <Download className="w-4 h-4" />
                        </button>
                     </div>
                   ))}
                </div>
             </div>

             <div className="bg-primary p-8 text-white">
                <h3 className="text-2xl font-serif font-bold mb-6">Teaching Archives</h3>
                <div className="space-y-4">
                  {['Marriage & Family', 'Youth & Fire', 'The Liturgy', 'Anglican Heritage', 'Fruit of the Spirit'].map(topic => (
                    <button key={topic} className="w-full flex justify-between items-center py-3 border-b border-white/10 text-sm font-serif italic hover:text-secondary transition-colors group">
                      {topic}
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
                    </button>
                  ))}
                </div>
                <button className="w-full py-4 bg-secondary text-primary font-bold font-serif mt-8 uppercase tracking-widest text-xs">
                  Full Sermon Index
                </button>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
