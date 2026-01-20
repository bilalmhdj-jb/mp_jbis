import React from 'react';
import { Monitor, Layout, PlayCircle, Lock } from 'lucide-react';

export const DashboardPreview: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 overflow-hidden">
      <div className="text-center mb-20">
        <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] mb-4">The Platform</h2>
        <h3 className="text-4xl md:text-6xl font-black tracking-tighter">Pro Trading Terminal</h3>
      </div>

      <div className="relative">
        <div className="absolute -inset-4 bg-red-600/10 blur-[120px] -z-10 rounded-[4rem]" />
        <div className="glass-card rounded-[3rem] border-white/10 overflow-hidden shadow-2xl relative">
          <div className="bg-[#0a0c12]/90 border-b border-white/5 p-5 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/40" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
              <div className="w-3 h-3 rounded-full bg-green-500/40" />
            </div>
            <div className="text-[11px] text-gray-500 font-black uppercase tracking-[0.3em]">Apex Academy Core v4.0</div>
            <div className="w-12" />
          </div>
          
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/4 bg-white/[0.02] p-8 space-y-8 border-r border-white/5">
              <div className="space-y-4">
                <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-4">Advanced Modules</p>
                {[1, 2, 3, 4, 5, 6, 7].map(i => (
                  <div key={i} className={`flex items-center gap-3 p-4 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all ${i === 4 ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-500 hover:bg-white/5'}`}>
                    {i < 4 ? <PlayCircle className="w-4 h-4 text-teal-500" /> : i === 4 ? <PlayCircle className="w-4 h-4" /> : <Lock className="w-4 h-4 opacity-30" />}
                    Phase 0{i}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-3/4 p-6 lg:p-12 bg-[#050608]">
               <div className="aspect-video rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl group relative">
                  <img 
                    src="https://images.unsplash.com/photo-1642790106117-e829e14a795f?q=80&w=1200&auto=format&fit=crop" 
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[12s]" 
                    alt="Chart interface"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-10 left-10">
                     <div className="bg-red-600 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block shadow-lg">Live Session Live</div>
                     <h4 className="text-3xl font-black tracking-tight max-w-md">Phase 04: Institutional Absorption Patterns</h4>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                      <PlayCircle className="w-10 h-10 text-white" />
                    </div>
                  </div>
               </div>
               
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
                 <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-red-500/20 transition-all">
                    <Monitor className="w-6 h-6 text-red-500 mb-3" />
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Interactive HD</p>
                    <p className="text-white font-bold">Terminal View</p>
                 </div>
                 <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-red-500/20 transition-all">
                    <Layout className="w-6 h-6 text-red-500 mb-3" />
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Library</p>
                    <p className="text-white font-bold">35+ Cheat Sheets</p>
                 </div>
                 <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-red-500/20 transition-all">
                    <PlayCircle className="w-6 h-6 text-red-500 mb-3" />
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">On-Demand</p>
                    <p className="text-white font-bold">Lifetime Access</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};