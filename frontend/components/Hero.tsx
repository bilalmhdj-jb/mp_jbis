import React, { useState } from "react";
import {
  ShieldCheck,
  Headphones,
  MousePointer2,
  Percent,
  ArrowRight,
  Play,
} from "lucide-react";

export const Hero: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative px-6 pt-20 pb-16 md:pt-32 md:pb-24 max-w-7xl mx-auto overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-6 items-center">
        {/* LEFT */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 animate-pulse">
            <Percent className="w-4 h-4 text-red-400" />
            <span className="text-xs font-medium text-gray-300">
              Join our academy today with a 30% discount!
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
            Unlock the secrets of <br />
            <span className="red-gradient-text">Market Profile</span> <br />
            <span className="text-white/40">&amp; Orderflow</span>
          </h1>

          <p className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">
            Stop chasing retail indicators. Master the auction market theory and
            trade with institutional precision at JBIS Finacademy. Our roadmap
            is your direct path to financial independence.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold transition-all hover:scale-105 flex items-center gap-2 group">
              Get Started Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass-card p-4 rounded-2xl flex items-center gap-3">
              <div className="bg-red-500/10 p-2 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-red-400" />
              </div>
              <span className="text-xs font-medium text-gray-300">
                Industry Veteran Led
              </span>
            </div>

            <div className="glass-card p-4 rounded-2xl flex items-center gap-3">
              <div className="bg-red-500/10 p-2 rounded-lg">
                <Headphones className="w-5 h-5 text-red-400" />
              </div>
              <span className="text-xs font-medium text-gray-300">
                Live Support
              </span>
            </div>

            <div className="glass-card p-4 rounded-2xl flex items-center gap-3">
              <div className="bg-red-500/10 p-2 rounded-lg">
                <MousePointer2 className="w-5 h-5 text-red-400" />
              </div>
              <span className="text-xs font-medium text-gray-300">
                Ready Setups
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative group">
          <div className="relative aspect-video md:aspect-square lg:aspect-[4/3] rounded-[2.5rem] border border-white/5 bg-gradient-to-br from-red-600/5 to-transparent flex items-center justify-center overflow-visible">
            <div className="absolute top-10 right-10 w-32 h-32 bg-red-500/20 blur-3xl animate-pulse" />
            <div className="absolute bottom-10 left-10 w-32 h-32 bg-orange-500/10 blur-3xl animate-pulse delay-700" />

            <div className="relative z-10 w-full max-w-md transform transition-transform duration-500 group-hover:scale-[1.02]">
              <div className="glass-card overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
                <div className="relative h-64 md:h-80 bg-[#0a0c10] overflow-hidden">
                  {!isPlaying ? (
                    <button
                      type="button"
                      onClick={() => setIsPlaying(true)}
                      className="relative w-full h-full"
                      aria-label="Play video"
                    >
                      <img
                        src="https://img.youtube.com/vi/1Q0SP6XYY00/maxresdefault.jpg"
                        alt="Marketprofile & orderflow"
                        className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700"
                      />

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.4)] group-hover:scale-110 transition-transform duration-300">
                          <Play className="w-8 h-8 text-white fill-white ml-1" />
                        </div>
                      </div>
                    </button>
                  ) : (
                    <iframe
                      className="w-full h-full"
                      src="https://www.youtube.com/embed/1Q0SP6XYY00?autoplay=1&mute=1"
                      title="Marketprofile & orderflow"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  )}
                </div>

                <div className="p-6 bg-white/[0.02]">
                  <div className="flex justify-end items-center">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full border border-[#050608] bg-red-600 flex items-center justify-center text-[8px] font-bold">
                        HD
                      </div>
                      <div className="w-6 h-6 rounded-full border border-[#050608] bg-gray-700 flex items-center justify-center text-[8px] font-bold">
                        LIVE
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-8 -right-8 glass-card p-4 rounded-2xl rotate-3 shadow-xl border-white/10 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="bg-red-600/20 p-2 rounded-lg">
                    <ShieldCheck className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 uppercase font-black tracking-widest">
                      Trusted by
                    </div>
                    <div className="text-xs font-bold text-white">
                      1000+ students
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* END RIGHT */}
      </div>
    </section>
  );
};
