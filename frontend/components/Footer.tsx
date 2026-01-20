import React from 'react';
import { Youtube, Twitter, Instagram, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="pt-32 pb-12 px-6 border-t border-white/5 bg-[#030406]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
          <div className="space-y-8 max-w-sm">
            <a href="#" className="flex items-center group">
              <div className="h-28 flex items-center">
                 <img 
                  src="https://lh3.googleusercontent.com/d/1xPO-UksPLGmyHL0W0LcpWv1s6VE1AhPX" 
                  alt="Logo" 
                  className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "https://api.dicebear.com/7.x/initials/svg?seed=ATA&backgroundColor=dc2626";
                  }}
                 />
              </div>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed font-medium">
              The ultimate destination for Market Profile & Orderflow mastery. Join 1,600+ traders decoding the institutional auction.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">
            <div className="space-y-6">
              <p className="text-white mb-4">Academy</p>
              <a href="#curriculum" className="block hover:text-red-500 transition-colors">Curriculum</a>
              <a href="#mentors" className="block hover:text-red-500 transition-colors">Mentors</a>
              <a href="#pricing" className="block hover:text-red-500 transition-colors">Pricing</a>
            </div>
            <div className="space-y-6">
              <p className="text-white mb-4">Legal</p>
              <a href="#" className="block hover:text-red-500 transition-colors">Privacy</a>
              <a href="#" className="block hover:text-red-500 transition-colors">Terms</a>
              <a href="#" className="block hover:text-red-500 transition-colors">Disclaimer</a>
            </div>
            <div className="space-y-6">
              <p className="text-white mb-4">Social</p>
              <div className="flex gap-4">
                <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-red-600 transition-all"><Youtube className="w-5 h-5" /></a>
                <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-red-600 transition-all"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-red-600 transition-all"><Instagram className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 text-[10px] uppercase tracking-widest text-gray-600 font-bold">
          <p>© Apex Trading Academy 2026. Empowering Institutional Minds.</p>
          <div className="flex gap-8">
            <span>Powered by Quantower</span>
            <span>Secured by Razorpay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};