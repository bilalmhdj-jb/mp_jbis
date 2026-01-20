import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Ananya Iyer',
    role: 'Nifty Options Trader',
    content: "JBIS Finacademy has been a game-changer for my intraday trading. The Nifty orderflow analysis modules are exceptionally detailed. I've finally moved away from useless indicators to real data.",
    img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Vikram Malhotra',
    role: 'Full-time Futures Trader',
    content: "The TPO and Market Profile setups taught by James are the most consistent I've found in the Indian market. The community support is amazing, especially for Bank Nifty scalpers.",
    img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Suresh Raina',
    role: 'Swing Trader',
    content: "Understanding value areas and point of control helped me time my entries perfectly. JBIS's approach is purely logical and data-driven.",
    img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Meera Joshi',
    role: 'Part-time Trader',
    content: "I work a 9-5 and this course taught me how to analyze the market in just 30 minutes post-market. My conviction has tripled.",
    img: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Rahul Kapoor',
    role: 'Prop Desk Aspirant',
    content: "The footprint chart reading is elite. I can literally see the big players getting trapped. Best investment in my trading career.",
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Sneha Patel',
    role: 'Commodities Trader',
    content: "Applying Orderflow to MCX Crude was a revelation. James makes complex auction theory so simple to execute.",
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Arjun Singh',
    role: 'Scalper',
    content: "Bank Nifty volatility used to scare me. Now, I use cumulative delta to catch the momentum early. Brilliant course.",
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Deepika Rao',
    role: 'Options Buyer',
    content: "Stopped chasing breakout traps. Now I only trade at high-interest zones. My hit rate has significantly improved.",
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Karthik Raja',
    role: 'Engineer & Trader',
    content: "The technical setups are solid, but the psychological modules are what truly made me profitable. James is a mentor for life.",
    img: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=400&auto=format&fit=crop'
  },
  {
    name: 'Pooja Hegde',
    role: 'Full-time Trader',
    content: "JBIS Finacademy provides the edge that 99% of retail traders don't have. The live sessions are pure gold.",
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop'
  }
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 2 >= reviews.length ? 0 : prev + 2));
  const prev = () => setCurrentIndex((prev) => (prev - 2 < 0 ? reviews.length - 2 : prev - 2));

  return (
    <section className="py-24 max-w-7xl mx-auto px-6 overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] mb-4">Wall of Fame</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight">What our Indian community says</h3>
        </div>
        <div className="flex gap-4">
          <button onClick={prev} className="p-4 rounded-xl border border-white/10 hover:bg-red-600 hover:border-red-600 text-white transition-all duration-300">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={next} className="p-4 rounded-xl border border-white/10 hover:bg-red-600 hover:border-red-600 text-white transition-all duration-300">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 transition-all duration-500">
        {reviews.slice(currentIndex, currentIndex + 2).map((r, i) => (
          <div key={r.name} className="group glass-card p-4 rounded-2xl border-white/10 overflow-hidden flex flex-col items-start animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="flex gap-6 items-center mb-6 w-full">
              <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden border-2 border-red-600/20 group-hover:border-red-600 transition-colors duration-500">
                 <img src={r.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={r.name} />
                 <div className="absolute inset-0 bg-red-600/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex-grow">
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 text-red-500 fill-red-500" />)}
                </div>
                <h4 className="font-bold text-xl text-white tracking-tight">{r.name}</h4>
                <p className="text-sm text-red-500 font-medium">{r.role}</p>
              </div>
              <Quote className="w-10 h-10 text-red-600/10 shrink-0" />
            </div>
            
            <div className="relative">
              <p className="text-lg italic text-gray-300 leading-relaxed">"{r.content}"</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 flex justify-center gap-3">
         {[...Array(reviews.length / 2)].map((_, i) => (
           <button 
             key={i} 
             onClick={() => setCurrentIndex(i * 2)}
             className={`h-2 rounded-full transition-all duration-500 ${currentIndex / 2 === i ? 'w-12 bg-red-600' : 'w-4 bg-white/10'}`} 
           />
         ))}
      </div>
    </section>
  );
};