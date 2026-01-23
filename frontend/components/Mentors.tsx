import React from 'react';

const mentor = { 
  name: 'Mr. ASHIQ', 
  designation: 'Marketprofile & Orderflow Expert', 
  description: 'With over a decade on institutional trading desks, James specializes in decoding order flow imbalances and high-frequency execution patterns. He has mentored over 500 traders in the futures markets and is currently a senior consultant for top-tier prop trading firms.',
  img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop' 
};

export const Mentors: React.FC = () => {
  return (
    <section id="mentors" className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] mb-4">The Faculty</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold">Meet your mentor</h3>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="glass-card rounded-[3rem] border-white/10 overflow-hidden group">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-2/5 relative h-96 md:h-auto overflow-hidden">
              <img 
                src={mentor.img} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
                alt={mentor.name} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-transparent to-transparent md:hidden" />
              <div className="absolute bottom-6 left-8 md:hidden">
                <h4 className="font-bold text-2xl text-white">{mentor.name}</h4>
                <p className="text-red-400 font-medium text-sm">{mentor.designation}</p>
              </div>
            </div>
            
            <div className="md:w-3/5 p-8 md:p-14 flex flex-col justify-center">
              <div className="hidden md:block mb-6">
                <h4 className="font-bold text-4xl text-white mb-2">{mentor.name}</h4>
                <p className="text-red-500 text-lg font-semibold tracking-wide">{mentor.designation}</p>
              </div>
              <p className="text-gray-300 text-xl leading-relaxed italic md:not-italic font-medium">
                "{mentor.description}"
              </p>
              <div className="mt-10 flex gap-4">
                 <div className="h-px flex-grow bg-white/10 self-center" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Certified Professional Trader</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-16 flex justify-center">
        <div className="inline-flex items-center gap-4 glass-card px-6 py-3 rounded-full border-white/10">
          <div className="flex -space-x-3">
            {[...Array(4)].map((_, i) => (
              <img key={i} src={`https://picsum.photos/50?random=${i + 35}`} className="w-8 h-8 rounded-full border-2 border-[#050608]" alt="guest" />
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-[#050608] bg-red-600 flex items-center justify-center text-[10px] font-bold">+5</div>
          </div>
          <span className="text-sm font-semibold text-gray-400">Join 1,600+ students already learning under James's guidance</span>
        </div>
      </div>
    </section>
  );
};
