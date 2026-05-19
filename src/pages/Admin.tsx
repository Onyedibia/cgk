import { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { 
  Users, UserPlus, AlertCircle, TrendingUp, 
  Search, Filter, Mail, Phone, Edit, UserCheck, 
  LayoutDashboard, CreditCard, BookOpen, Calendar, Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_MEMBERS, GROUPS } from '@/src/constants';
import { cn } from '@/src/lib/utils';
import { Member } from '@/src/types';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [members, setMembers] = useState(MOCK_MEMBERS);
  const [searchTerm, setSearchTerm] = useState('');

  const stats = [
    { title: 'Total Members', value: members.length, icon: <Users />, color: 'primary' },
    { title: 'Active Members', value: members.filter(m => m.status === 'Active').length, icon: <UserCheck />, color: 'green-600' },
    { title: 'Unassigned', value: members.filter(m => m.status === 'Unassigned').length, icon: <AlertCircle />, color: 'secondary' },
    { title: 'Over-committed', value: members.filter(m => m.status === 'Over-committed').length, icon: <TrendingUp />, color: 'red-600' },
  ];

  const pieData = [
    { name: 'Active', value: members.filter(m => m.status === 'Active').length },
    { name: 'Unassigned', value: members.filter(m => m.status === 'Unassigned').length },
    { name: 'Over-committed', value: members.filter(m => m.status === 'Over-committed').length },
  ];

  const ministryData = GROUPS.map(g => ({
    name: g.id.toUpperCase(),
    count: members.filter(m => m.groups.includes(g.id.toUpperCase()) || m.groups.includes(g.name.split(' ')[0])).length
  }));

  const COLORS = ['#800000', '#C5A059', '#1a1a1a', '#708090'];

  const filteredMembers = members.filter(m => 
    `${m.firstName} ${m.surname}`.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-[#F9F9F9] overflow-hidden">
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#1a1a1a] border-r-4 border-primary lg:flex flex-col hidden">
        <div className="p-8 border-b border-white/10">
          <div className="flex items-center gap-3 text-white">
            <Users className="h-8 w-8 text-secondary" />
            <span className="font-serif font-bold text-xl">CGK Clerk</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <SidebarLink icon={<LayoutDashboard />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <SidebarLink icon={<Users />} label="Members" active={activeTab === 'members'} onClick={() => setActiveTab('members')} />
          <SidebarLink icon={<CreditCard />} label="Giving" active={activeTab === 'giving'} onClick={() => setActiveTab('giving')} />
          <SidebarLink icon={<BookOpen />} label="Sermons" active={activeTab === 'sermons'} onClick={() => setActiveTab('sermons')} />
          <SidebarLink icon={<Calendar />} label="Events" active={activeTab === 'events'} onClick={() => setActiveTab('events')} />
          <div className="pt-8 mt-8 border-t border-white/5">
             <SidebarLink icon={<Settings />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
          </div>
        </nav>

        <div className="p-6 bg-primary/20 mt-auto">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-secondary text-primary flex items-center justify-center font-bold">OC</div>
             <div className="flex flex-col">
                <span className="text-white text-xs font-bold">Oladipo Clerk</span>
                <span className="text-[10px] text-white/50 uppercase">Church Clerk</span>
             </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-secondary/10 px-8 py-6 flex justify-between items-center">
           <h2 className="text-2xl font-serif font-bold text-primary uppercase tracking-wider">{activeTab}</h2>
           <div className="flex items-center gap-4">
              <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text/40" />
                 <input 
                  type="text" 
                  placeholder="Search records..." 
                  className="pl-10 pr-4 py-2 bg-bg border border-secondary/20 text-sm focus:border-primary outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="px-4 py-2 bg-primary text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                 <UserPlus className="w-4 h-4" /> Add Member
              </button>
           </div>
        </header>

        <div className="p-8">
           {activeTab === 'dashboard' && (
             <div className="space-y-10">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                   {stats.map(stat => (
                     <div key={stat.title} className="bg-white p-8 border-l-4 shadow-sm" style={{ borderLeftColor: stat.color === 'primary' ? '#800000' : stat.color }}>
                        <div className="flex justify-between items-start mb-4">
                           <span className="text-text/40">{stat.icon}</span>
                           <span className="text-3xl font-serif font-bold text-text">{stat.value}</span>
                        </div>
                        <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-text/60">{stat.title}</h3>
                     </div>
                   ))}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                   <div className="bg-white p-8 shadow-sm">
                      <h3 className="font-serif font-bold text-xl mb-8">Church Engagement %</h3>
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={pieData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={100}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                   </div>

                   <div className="bg-white p-8 shadow-sm">
                      <h3 className="font-serif font-bold text-xl mb-8">Ministry Group Distribution</h3>
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={ministryData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" fontSize={10} fontWeight="bold" />
                            <YAxis fontSize={10} />
                            <Tooltip />
                            <Bar dataKey="count" fill="#800000" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                   </div>
                </div>

                {/* Recent Giving Feed */}
                <div className="bg-white shadow-sm overflow-hidden">
                   <div className="p-6 border-b border-secondary/10 flex justify-between items-center">
                      <h3 className="font-serif font-bold text-xl">Recent Giving</h3>
                      <button className="text-xs font-bold text-primary italic underline uppercase tracking-widest">View Financial Report</button>
                   </div>
                   <div className="overflow-x-auto">
                      <table className="w-full text-left">
                         <thead className="bg-bg text-text/60 text-[10px] uppercase font-bold tracking-widest">
                            <tr>
                               <th className="p-4">Donor</th>
                               <th className="p-4">Amount</th>
                               <th className="p-4">Date</th>
                               <th className="p-4">Channel</th>
                               <th className="p-4">Tag</th>
                            </tr>
                         </thead>
                         <tbody className="text-sm">
                            <tr className="border-b border-secondary/5">
                               <td className="p-4 font-bold">Bode Oladipo</td>
                               <td className="p-4 text-primary font-bold">₦25,000.00</td>
                               <td className="p-4 opacity-60">May 19, 2026</td>
                               <td className="p-4"><span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-sm">Bank Transfer</span></td>
                               <td className="p-4 text-[10px] font-medium uppercase tracking-wider text-text/40">MCA Building Fund</td>
                            </tr>
                            <tr className="border-b border-secondary/5">
                               <td className="p-4 font-bold">Anonymous Member</td>
                               <td className="p-4 text-primary font-bold">₦100,000.00</td>
                               <td className="p-4 opacity-60">May 18, 2026</td>
                               <td className="p-4"><span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-sm">Paystack</span></td>
                               <td className="p-4 text-[10px] font-medium uppercase tracking-wider text-text/40">Tithe</td>
                            </tr>
                         </tbody>
                      </table>
                   </div>
                </div>
             </div>
           )}

           {activeTab === 'members' && (
             <div className="bg-white shadow-xl">
                <div className="p-6 border-b border-secondary/10 flex flex-wrap gap-4 items-center">
                   <div className="flex items-center gap-2 bg-bg px-4 py-2 border border-secondary/20">
                      <Filter className="w-4 h-4 text-primary" />
                      <select className="bg-transparent outline-none text-xs font-bold uppercase tracking-wider">
                         <option>All Age Groups</option>
                         <option>Youth</option>
                         <option>Adults</option>
                         <option>Elders</option>
                      </select>
                   </div>
                   <div className="flex items-center gap-2 bg-bg px-4 py-2 border border-secondary/20">
                      <select className="bg-transparent outline-none text-xs font-bold uppercase tracking-wider">
                         <option>All Genders</option>
                         <option>Male</option>
                         <option>Female</option>
                      </select>
                   </div>
                   <div className="flex items-center gap-2 bg-bg px-4 py-2 border border-secondary/20">
                      <select className="bg-transparent outline-none text-xs font-bold uppercase tracking-wider">
                         <option>Baptized Status</option>
                         <option>Yes</option>
                         <option>No</option>
                      </select>
                   </div>
                   <span className="ml-auto text-xs font-bold text-text/40 uppercase tracking-widest">{filteredMembers.length} Members Found</span>
                </div>
                
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                      <thead className="bg-[#1a1a1a] text-white text-[10px] uppercase font-bold tracking-[0.2em]">
                         <tr>
                            <th className="p-5">Member ID</th>
                            <th className="p-5">Full Name</th>
                            <th className="p-5">Gender</th>
                            <th className="p-5">Baptized</th>
                            <th className="p-5">Groups</th>
                            <th className="p-5">Status</th>
                            <th className="p-5 text-right">Actions</th>
                         </tr>
                      </thead>
                      <tbody className="text-sm">
                         {filteredMembers.map(member => (
                           <tr key={member.id} className="border-b border-secondary/10 hover:bg-bg transition-colors">
                              <td className="p-5 font-mono text-xs text-primary font-bold">{member.id}</td>
                              <td className="p-5 font-bold font-serif text-lg">{member.firstName} {member.middleName} {member.surname}</td>
                              <td className="p-5 opacity-60 uppercase font-bold text-[10px]">{member.gender}</td>
                              <td className="p-5">
                                 {member.baptized ? 
                                    <span className="text-green-600 font-bold text-xs">✔ Yes</span> : 
                                    <span className="text-danger font-bold text-xs">✘ No</span>
                                 }
                              </td>
                              <td className="p-5">
                                 <div className="flex gap-1 flex-wrap">
                                    {member.groups.map(g => (
                                       <span key={g} className="px-2 py-0.5 bg-secondary/10 text-secondary text-[10px] font-bold border border-secondary/20">{g}</span>
                                    ))}
                                    {member.groups.length === 0 && <span className="text-text/30 italic text-xs">None</span>}
                                 </div>
                              </td>
                              <td className="p-5">
                                 <span className={cn(
                                   "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm",
                                   member.status === 'Active' ? "bg-green-100 text-green-700" :
                                   member.status === 'Over-committed' ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                                 )}>
                                    {member.status}
                                 </span>
                              </td>
                              <td className="p-5 text-right">
                                 <div className="flex justify-end gap-2">
                                    <button onClick={() => setSelectedMember(member)} className="p-2 bg-primary text-white hover:bg-primary/90 transition-all"><BookOpen className="w-4 h-4" /></button>
                                    <button className="p-2 bg-secondary text-primary hover:bg-secondary/90 transition-all"><Edit className="w-4 h-4" /></button>
                                    <button className="p-2 border border-secondary/20 hover:bg-white transition-all text-text/40 hover:text-primary"><Mail className="w-4 h-4" /></button>
                                 </div>
                              </td>
                           </tr>
                         ))}
                      </tbody>
                   </table>
                </div>
             </div>
           )}
        </div>
      </main>

      {/* MEMBER PROFILE MODAL */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-[100] flex items-center justify-end">
             <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
             />
             <motion.div 
               initial={{ x: '100%' }}
               animate={{ x: 0 }}
               exit={{ x: '100%' }}
               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className="relative w-full max-w-xl h-full bg-white shadow-2xl p-12 overflow-y-auto"
             >
                <div className="flex justify-between items-start mb-12">
                   <div className="space-y-1">
                      <span className="text-xs font-mono font-bold text-primary">{selectedMember.id}</span>
                      <h3 className="text-4xl font-serif font-bold text-text leading-tight">{selectedMember.firstName} <br /> {selectedMember.surname}</h3>
                   </div>
                   <button onClick={() => setSelectedMember(null)} className="p-3 bg-bg text-text/40 hover:text-primary transition-colors">✕</button>
                </div>

                <div className="space-y-12">
                   {/* Personal Info Grid */}
                   <div className="grid grid-cols-2 gap-8 py-8 border-y border-secondary/10">
                      <InfoItem label="Gender" value={selectedMember.gender} />
                      <InfoItem label="Marital Status" value={selectedMember.maritalStatus} />
                      <InfoItem label="Phone" value={selectedMember.phone} />
                      <InfoItem label="Email" value={selectedMember.email} />
                      <div className="col-span-2">
                        <InfoItem label="Address" value={selectedMember.address} />
                      </div>
                   </div>

                   {/* Ecclesiastical */}
                   <div className="space-y-6">
                      <h4 className="text-xs uppercase font-bold tracking-[0.3em] text-secondary">Ecclesiastical Standing</h4>
                      <div className="flex gap-12">
                         <StatusIndicator label="Baptized" active={selectedMember.baptized} />
                         <StatusIndicator label="Confirmed" active={selectedMember.confirmed} />
                         <StatusIndicator label="Communicant" active={selectedMember.communicant} />
                      </div>
                      <InfoItem label="Home Parish" value={selectedMember.homeParish} />
                   </div>

                   {/* Service */}
                   <div className="space-y-6">
                      <h4 className="text-xs uppercase font-bold tracking-[0.3em] text-secondary">Ministry Groups</h4>
                      <div className="flex flex-wrap gap-2">
                         {selectedMember.groups.map(g => (
                           <span key={g} className="px-4 py-2 bg-primary text-white text-xs font-serif font-bold">{g}</span>
                         ))}
                         {selectedMember.groups.length === 0 && <span className="italic text-text/40">Unassigned Member</span>}
                      </div>
                      <InfoItem label="Professional Skills" value={selectedMember.skills} />
                   </div>

                   {/* Clerk Notes */}
                   <div className="space-y-4">
                      <h4 className="text-xs uppercase font-bold tracking-[0.3em] text-secondary">Clerks/Vicar Notes</h4>
                      <textarea className="w-full p-4 bg-bg border border-secondary/10 text-sm italic resize-none h-32 outline-none focus:border-primary" placeholder="Add annotations..."></textarea>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SidebarLink({ icon, label, active, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-4 px-6 py-4 transition-all duration-300",
        active ? "bg-primary border-l-4 border-secondary text-white" : "text-white/50 hover:bg-white/5 hover:text-white"
      )}
    >
      <span className={cn(active ? "text-secondary" : "group-hover:text-white")}>{icon}</span>
      <span className="font-serif font-bold tracking-wider">{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-secondary" />}
    </button>
  );
}

function InfoItem({ label, value }: any) {
  return (
    <div className="space-y-1">
       <span className="text-[10px] uppercase font-bold tracking-widest text-text/40">{label}</span>
       <p className="font-serif font-bold text-text">{value}</p>
    </div>
  );
}

function StatusIndicator({ label, active }: any) {
  return (
    <div className="flex flex-col items-center gap-2">
       <div className={cn(
         "w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs",
         active ? "bg-green-100 text-green-700 border-2 border-green-500" : "bg-danger/10 text-danger border-2 border-danger/30"
       )}>
          {active ? '✓' : '✗'}
       </div>
       <span className="text-[10px] uppercase font-bold text-text/60 tracking-tighter">{label}</span>
    </div>
  );
}
