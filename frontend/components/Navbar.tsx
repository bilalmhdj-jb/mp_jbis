import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 w-full px-8 py-6 flex items-center justify-between border-b border-white/5 bg-[#050608]/90 backdrop-blur-xl">
      <a href="#" className="flex items-center group">
        {/* Massive logo scaling for high brand impact */}
        <div className="h-20 md:h-32 flex items-center transition-all duration-500 group-hover:scale-[1.02]">
          <img 
            src="https://lh3.googleusercontent.com/d/1xPO-UksPLGmyHL0W0LcpWv1s6VE1AhPX" 
            alt="Apex Trading Academy Logo" 
            className="h-full w-auto object-contain"
            onError={(e) => {
              e.currentTarget.src = "https://api.dicebear.com/7.x/initials/svg?seed=ATA&backgroundColor=dc2626";
            }}
          />
        </div>
      </a>
      
      <div className="hidden lg:flex items-center gap-12 text-sm font-bold text-gray-400 uppercase tracking-widest">
        <a href="#curriculum" className="hover:text-red-500 transition-colors">Curriculum</a>
        <a href="#mentors" className="hover:text-red-500 transition-colors">Mentorship</a>
        <a href="#pricing" className="hover:text-red-500 transition-colors">Pricing</a>
      </div>

      <button 
        className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-full text-sm font-black uppercase tracking-tighter transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(220,38,38,0.3)]"
      >
        Enquire Now
      </button>
    </nav>
  );
};