import React from 'react';
import { ArrowRight, Target, Shield, Zap, TrendingUp, Award } from 'lucide-react';

const steps = [
  { week: "Week 01", title: "Auction Foundations", desc: "Setting up institutional terminals and mastering the basics of TPO.", icon: Shield },
  { week: "Week 02", title: "Market Context", desc: "Mastering balance, range expansion, and the 'Initial Balance' secrets.", icon: Target },
  { week: "Week 03", title: "The Orderflow Edge", desc: "Decoding Delta, Absorption, and Aggressive Participant behavior.", icon: Zap },
  { week: "Week 04", title: "Execution Systems", desc: "Professional mechanical rule-based entries and risk protocols.", icon: TrendingUp },
  { week: "Week 05", title: "Elite Simulation", desc: "Trading live markets under direct mentorship with psychological coaching.", icon: Award }
];

export const Roadmap: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-24 items-center">
        <div className="lg:w-2/5">
          <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] mb-6">The Journey</h2>
          <h3 className="text-4xl md:text-6xl font-black mb-10 leading-[1.1] tracking-tighter">
            5 Weeks to <br />
            <span className="red-gradient-text">Institutional</span> <br />
            Mastery
          </h3>
          <p className="text-gray-400 text-lg mb-12 leading-relaxed font-medium">
            This isn't a course. It's an intensive transformation designed to rebuild your market perception from the ground up.
          </p>
          <button className="px-10 py-5 rounded-full bg-red-600 font-black uppercase tracking-tighter hover:bg-red-700 transition-all flex items-center gap-3 group shadow-xl shadow-red-600/20">
            View full roadmap
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
        
        <div className="lg:w-3/5 w-full grid gap-6">
          {steps.map((s, i) => (
            <div key={i} className="group relative">
               <div className="glass-card p-8 rounded-[2.5rem] border-white/10 group-hover:border-red-500/50 transition-all flex gap-8 items-center">
                 <div className="shrink-0 w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-red-600 transition-all">
                    <s.icon className="w-8 h-8 text-red-500 group-hover:text-white" />
                 </div>
                 <div>
                   <div className="flex justify-between items-center mb-1">
                      <span className="text-red-500 font-black text-[10px] uppercase tracking-widest">{s.week}</span>
                   </div>
                   <h4 className="text-2xl font-black mb-1 italic tracking-tight uppercase">{s.title}</h4>
                   <p className="text-sm text-gray-500 font-medium leading-relaxed">{s.desc}</p>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};