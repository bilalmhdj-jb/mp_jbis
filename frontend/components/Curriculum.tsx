import React, { useState } from 'react';
import { 
  Settings, 
  Activity, 
  Sunrise, 
  Target, 
  Zap, 
  TrendingUp, 
  SearchCode, 
  ChevronDown, 
  CheckCircle2 
} from 'lucide-react';

const modules = [
  { 
    title: 'Module 1: Foundation & Chart Setup', 
    desc: 'The essential building blocks. Master the basics of Market Profile and configure your professional environment for peak performance.', 
    topics: ['Market Profile & Order Flow Basics', 'Quantower Subscription & Setup', 'Market Profile Structure Mapping', 'Key Terminology & Chart Reading'],
    icon: Settings 
  },
  { 
    title: 'Module 2: Auction Theory & Market Behavior', 
    desc: 'Understand how auctions form and how participants behave. We dive into single prints, emotional activity, and late spikes.', 
    topics: ['Single Prints & Their Significance', 'Emotional Buying & Selling Zones', 'Late Spikes & Trade Implications', 'Balance vs Imbalance Dynamics', 'Initiative vs Responsive Activity'],
    icon: Activity 
  },
  { 
    title: 'Module 3: Market Openings & Initial Balance', 
    desc: 'The most important part of the day. Learn to read early-day information to identify high-probability direction before the crowd.', 
    topics: ['4 Types of Market Openings', 'Directional Identification via Open', 'Initial Balance (IB) Mastery', 'Entry & Exit via Day Structure'],
    icon: Sunrise 
  },
  { 
    title: 'Module 4: High-Probability Profile Setups', 
    desc: 'Identify repeatable, rule-based trading opportunities. This module focuses on structural edges that institutions use daily.', 
    topics: ['The Legendary 80% Rule', 'Failed Auction Concepts', 'Breakout & Breakdown Identification', 'Structural Liquidity Traps'],
    icon: Target 
  },
  { 
    title: 'Module 5: Order Flow Integration (3 Sessions)', 
    desc: 'Combine Market Profile structure with real-time Order Flow for precise execution and confirmation at key levels.', 
    topics: ['Order Flow Session 1: Fundamentals', 'Order Flow Session 2: Advanced Delta', 'Order Flow Session 3: Footprint Scalping', 'Aggressive Participation Confirmation'],
    icon: Zap 
  },
  { 
    title: 'Module 6: Advanced Profile & Forecasting', 
    desc: 'Move from reaction to planning. Learn professional top-down analysis and range estimation for the trading day ahead.', 
    topics: ['Bridging Advanced Profile Concepts', 'Daily Direction Forecasting', 'Intraday Range Estimation', 'Institutional Protocol Analysis'],
    icon: TrendingUp 
  },
  { 
    title: 'Module 7: Stock Selection & Smart Money', 
    desc: 'Trade where the big players are active. Learn the Energy Principle and identify institutional participation versus retail noise.', 
    topics: ['The Energy Principle Selection', 'Wealth System & Institutional Participation', 'Weak Money vs Strong Money Anomalies', 'High-Quality Trade Detection'],
    icon: SearchCode 
  }
];

export const Curriculum: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="curriculum" className="py-24 max-w-5xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] mb-4">The Program</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold">Course contents</h3>
      </div>

      <div className="space-y-4">
        {modules.map((m, i) => (
          <div key={i} className="glass-card rounded-[2rem] border-white/10 overflow-hidden transition-all duration-500">
            <button 
              onClick={() => setActiveIndex(activeIndex === i ? null : i)}
              className="w-full px-8 py-8 flex items-center justify-between text-left group"
            >
              <div className="flex items-center gap-6">
                <div className={`p-4 rounded-2xl transition-all duration-500 ${activeIndex === i ? 'bg-red-600 text-white' : 'bg-white/5 text-red-400 group-hover:bg-white/10'}`}>
                  <m.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">{m.title}</h4>
                  <p className="text-sm text-gray-500 mt-1 hidden md:block">{activeIndex === i ? 'Currently Viewing' : 'Click to expand'}</p>
                </div>
              </div>
              <ChevronDown className={`w-6 h-6 text-gray-500 transition-transform duration-500 ${activeIndex === i ? 'rotate-180 text-red-500' : ''}`} />
            </button>
            
            <div className={`px-8 overflow-hidden transition-all duration-500 ease-in-out ${activeIndex === i ? 'max-h-[600px] pb-10 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="pt-2 md:pl-20">
                <p className="text-gray-400 mb-8 leading-relaxed text-lg max-w-3xl">
                  {m.desc}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4">
                   {m.topics.map((topic, j) => (
                     <div key={j} className="flex items-center gap-3 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-red-500" />
                        <span>{topic}</span>
                     </div>
                   ))}
                </div>

                <div className="mt-10 p-4 rounded-2xl bg-red-600/5 border border-red-500/10 inline-flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs font-bold text-red-400 uppercase tracking-widest">Comprehensive Mastery Path</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
         <p className="text-gray-500 text-sm">
           All modules include downloadable <span className="text-white">cheatsheets, templates, and pre-configured chart settings</span> for Nifty, BankNifty, and MCX.
         </p>
      </div>
    </section>
  );
};