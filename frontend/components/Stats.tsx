import React from 'react';

const stats = [
  { label: 'modules of interactive learning', value: '7 modules' },
  { label: 'intensive course duration', value: '5 weeks' },
  { label: 'of content-rich lessons', value: '35+ hrs' },
  { label: "doubt clearing sessions included", value: 'Weekly' }
];

export const Stats: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        {stats.map((stat, i) => (
          <div key={i} className="group cursor-default">
            <h3 className="text-5xl font-extrabold text-red-500 mb-2 group-hover:scale-105 transition-transform">{stat.value}</h3>
            <p className="text-gray-400 text-sm max-w-[150px] leading-relaxed">{stat.label}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-20 flex justify-end">
        <div className="glass-card p-6 rounded-3xl max-w-sm border-white/10">
          <h4 className="font-bold mb-3">Flexible learning</h4>
          <p className="text-sm text-gray-400 leading-relaxed">
            Access JBIS Trading Academy materials anytime, anywhere on any device. Start your journey today.
          </p>
        </div>
      </div>
    </section>
  );
};
