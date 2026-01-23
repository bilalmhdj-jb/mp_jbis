import React from 'react';
import { Check, Star } from 'lucide-react';

const singlePlan = {
  name: 'Full Mastery Program',
  price: 'Call Us Now',
  oldPrice: '₹54,999',
  value: 'The complete professional path to institutional-grade trading mastery in the Indian markets.',
  features: [
    '1 year access to all 7 Core Modules',
    'Advanced Footprint & Orderflow strategies',
    'Weekly Live Nifty & BankNifty Analysis',
    'Private JBIS Mentorship Discord access',
    'Institutional Chart Templates (Quantower)',
    'Direct 1:1 Support from our Lead Strategists'
  ],
  cta: 'Join the Academy Now',
  tag: 'Limited Time Offer: 30% OFF'
};

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] mb-4">Investment</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold">Pricing</h3>
      </div>
      
      <div className="flex justify-center">
        <div className="relative w-full max-w-2xl transform transition-all duration-500 hover:scale-[1.01]">
          {/* Background Glow for the single card */}
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          
          <div className="relative flex flex-col p-10 md:p-14 rounded-[3rem] bg-[#0a0c12] border border-white/10 text-white shadow-2xl overflow-hidden">
            {/* Tag */}
            <div className="absolute top-8 right-8 flex items-center gap-2 bg-red-600/20 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full">
              <Star className="w-3 h-3 fill-red-400" />
              {singlePlan.tag}
            </div>
            
            <div className="mb-10">
              <h3 className="text-lg font-bold uppercase tracking-[0.3em] mb-3 text-red-500">{singlePlan.name}</h3>
              <p className="text-gray-400 text-lg leading-relaxed max-w-md">{singlePlan.value}</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <div className="flex items-baseline gap-3 mb-8">
                  <span className="text-5xl font-black">{singlePlan.price}</span>
                  <span className="text-xl line-through opacity-40 font-medium">{singlePlan.oldPrice}</span>
                </div>
                
                <button className="w-full py-5 rounded-full font-bold transition-all active:scale-95 shadow-xl bg-red-600 text-white hover:bg-red-700 hover:shadow-red-600/20 text-lg">
                  {singlePlan.cta}
                </button>
                
                <div className="mt-8 flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-[11px] text-gray-400">
                  <Check className="w-4 h-4 text-teal-500 flex-shrink-0" />
                  <span>Secure payment via Razorpay. All major Indian cards & UPI accepted.</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-gray-500">Everything you get:</p>
                <ul className="space-y-4">
                  {singlePlan.features.map((f, j) => (
                    <li key={j} className="flex gap-4 text-sm leading-tight items-start group/item">
                      <div className="p-1 rounded-full bg-red-500/10 group-hover/item:bg-red-500/20 transition-colors">
                        <Check className="w-3.5 h-3.5 text-red-500" />
                      </div>
                      <span className="text-gray-300 group-hover/item:text-white transition-colors">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 text-center">
         <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs text-gray-400">
            <div className="w-2 h-2 rounded-full bg-teal-500 shadow-[0_0_10px_rgba(20,184,166,0.5)]" />
            <span className="font-medium">Unconditional 30-Day Money Back Guarantee — Start your journey risk-free today.</span>
         </div>
      </div>
    </section>
  );
};
