import React from 'react';

const partners = [
  'Zerodha', 'Dhan', 'Quantower', 'TradingView', 'Chartink'
];

export const Partners: React.FC = () => {
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] mb-12">Our Recommended Brokers & Platforms</h2>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-12 items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          {partners.map(p => (
            <span key={p} className="text-xl md:text-2xl font-black text-gray-200 tracking-tighter whitespace-nowrap">{p}</span>
          ))}
        </div>
      </div>
    </section>
  );
};