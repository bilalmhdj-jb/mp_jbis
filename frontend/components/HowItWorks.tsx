import React from 'react';

const steps = [
  {
    number: "01",
    title: "Master the Theory",
    desc: "Dive deep into Auction Market Theory and learn how the professional market actually auctions price through TPO charts."
  },
  {
    number: "02",
    title: "Observe Real-Time Flow",
    desc: "Apply Orderflow tools like Footprint charts and Depth of Market (DOM) to confirm your structural ideas with actual volume."
  },
  {
    number: "03",
    title: "Consistent Execution",
    desc: "Refine your risk management and psychological edge to execute trades with the same precision as a hedge fund desk."
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-white/[0.02] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] mb-4">Methodology</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold leading-tight">Your roadmap to trading excellence</h3>
          </div>
          <p className="text-gray-400 max-w-sm mb-2">
            A systematic approach designed to take you from a retail mindset to professional market interpretation in 5 weeks.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/20 to-transparent -z-10" />
          
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              <div className="w-24 h-24 rounded-full bg-red-600/10 border border-red-500/30 flex items-center justify-center mb-8 group-hover:bg-red-600 transition-all duration-500 group-hover:scale-110">
                <span className="text-3xl font-black text-red-500 group-hover:text-white">{step.number}</span>
              </div>
              <h4 className="text-2xl font-bold mb-4">{step.title}</h4>
              <p className="text-gray-400 leading-relaxed text-sm">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};