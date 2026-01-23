import React from 'react';
import { MessageSquare, Zap, Users, Shield } from 'lucide-react';

export const Community: React.FC = () => {
  return (
    <section className="py-32 bg-red-600/[0.01] border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 relative">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-red-600/5 blur-[160px] -z-10" />
             <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6 pt-16">
                   <div className="glass-card p-8 rounded-[2.5rem] border-white/10 rotate-[-3deg] shadow-2xl">
                      <div className="flex items-center gap-4 mb-4">
                         <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-xs font-black">AK</div>
                         <span className="text-xs font-black uppercase tracking-widest">Arjun K.</span>
                      </div>
                      <p className="text-sm text-gray-400 font-medium italic">"The single prints on Nifty today were textbook. 4.5R banked! 🔥"</p>
                   </div>
                   <div className="glass-card p-8 rounded-[2.5rem] border-white/10 rotate-[2deg] shadow-2xl">
                      <div className="flex items-center gap-4 mb-4">
                         <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-xs font-black">PS</div>
                         <span className="text-xs font-black uppercase tracking-widest">Priya S.</span>
                      </div>
                      <p className="text-sm text-gray-400 font-medium italic">"Cumulative Delta shift + POC bounce. Perfect entry."</p>
                   </div>
                </div>
                <div className="space-y-6">
                   <div className="glass-card p-8 rounded-[2.5rem] border-white/10 rotate-[4deg] shadow-2xl">
                      <div className="flex items-center gap-4 mb-4">
                         <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center text-xs font-black">MT</div>
                         <span className="text-xs font-black uppercase tracking-widest">Master Trader</span>
                      </div>
                      <p className="text-sm text-gray-400 font-medium italic">"VAH holding firm. Institutions are absorbing here. Shorts locked."</p>
                   </div>
                   <div className="bg-red-600 p-8 rounded-[2.5rem] shadow-[0_20px_60px_rgba(220,38,38,0.3)]">
                      <Zap className="w-10 h-10 text-white mb-6" />
                      <h4 className="font-black text-xl text-white mb-2 uppercase italic">Live Alpha</h4>
                      <p className="text-xs text-white/80 font-bold uppercase tracking-widest">Real-time signals & calls 5 days a week.</p>
                   </div>
                </div>
             </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] mb-6">The Elite Circle</h2>
            <h3 className="text-4xl md:text-6xl font-black mb-10 leading-[1.1] tracking-tighter">Your Network is Your <span className="text-white/30 italic">Net Worth.</span></h3>
            <p className="text-gray-400 text-xl mb-12 leading-relaxed font-medium">
              Join the private JBIS Discord Hub. A high-signal environment where professionals share setups, data, and conviction 24/7.
            </p>
            <div className="grid gap-6">
               <div className="flex items-center gap-6 text-white group cursor-default">
                  <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-red-600 transition-all"><MessageSquare className="w-6 h-6 text-red-500 group-hover:text-white" /></div>
                  <span className="font-black uppercase tracking-[0.2em] text-xs">Direct Mentor Access</span>
               </div>
               <div className="flex items-center gap-6 text-white group cursor-default">
                  <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-red-600 transition-all"><Users className="w-6 h-6 text-red-500 group-hover:text-white" /></div>
                  <span className="font-black uppercase tracking-[0.2em] text-xs">1,600+ Active Members</span>
               </div>
               <div className="flex items-center gap-6 text-white group cursor-default">
                  <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-red-600 transition-all"><Shield className="w-6 h-6 text-red-500 group-hover:text-white" /></div>
                  <span className="font-black uppercase tracking-[0.2em] text-xs">Private Resource Vault</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
