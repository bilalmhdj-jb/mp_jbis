import React from 'react';
import { Play, Star } from 'lucide-react';

const videoReviews = [
  {
    name: "Rohan Das",
    location: "Mumbai",
    title: "From 9-5 to Full-Time Trader",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Priya Sharma",
    location: "Bangalore",
    title: "Cracking the Nifty Orderflow",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Amit Verma",
    location: "Delhi",
    title: "Institutional Edge Found",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop"
  }
];

export const VideoTestimonials: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] mb-4">Success Stories</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Video Proof of the JBIS Edge</h3>
        <p className="text-gray-400 max-w-2xl mx-auto">Hear directly from our students who transformed their trading journey using Market Profile and Orderflow.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {videoReviews.map((v, i) => (
          <div key={i} className="group relative glass-card rounded-2xl overflow-hidden border-white/10 hover:border-red-500/30 transition-all duration-500 shadow-2xl">
            <div className="relative aspect-square overflow-hidden">
              <img 
                src={v.img} 
                alt={v.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
              />
              {/* Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/20 to-transparent opacity-90" />
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.5)] transform group-hover:scale-110 transition-all duration-500 z-20">
                  <Play className="w-6 h-6 text-white fill-white ml-1" />
                </button>
              </div>

              {/* Status Badge */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-red-600/20 border border-red-500/30 text-[9px] font-black uppercase tracking-widest text-red-400 z-20 backdrop-blur-sm">
                Verified Student
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-6 left-6 right-6 z-10">
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 text-red-500 fill-red-500" />)}
                </div>
                <h4 className="text-lg font-bold text-white mb-0.5 group-hover:text-red-400 transition-colors">{v.title}</h4>
                <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">{v.name} • {v.location}</p>
              </div>
            </div>
            
            {/* Interactive Progress Bar (Aesthetic only) */}
            <div className="absolute bottom-0 left-0 h-1 bg-red-600 w-0 group-hover:w-full transition-all duration-[3000ms] ease-linear" />
          </div>
        ))}
      </div>
    </section>
  );
};
