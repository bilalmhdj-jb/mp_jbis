import React from 'react';
import { XCircle, CheckCircle2, TrendingDown, EyeOff, Brain } from 'lucide-react';

export const ProblemSolution: React.FC = () => {
  const points = [
    {
      problem: "Flying Blind",
      problemDesc: "Trading based on lagging indicators that don't show real intent.",
      solution: "See the Source",
      solutionDesc: "Directly observe institutional buy and sell orders as they happen.",
      icon: EyeOff
    },
    {
      problem: "Emotional Noise",
      problemDesc: "Getting shaken out of good positions by minor volatility.",
      solution: "Data-Driven Conviction",
      solutionDesc: "Stay in trades using objective Market Profile structure benchmarks.",
      icon: Brain
    },
    {
      problem: "Retail Traps",
      problemDesc: "Buying the top and selling the bottom because you follow the crowd.",
      solution: "Trade with Size",
      solutionDesc: "Identify where 'Big Money' is positioned and join their momentum.",
      icon: TrendingDown
    }
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-red-500 font-bold uppercase tracking-[0.2em] mb-4">The Solution</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold">Stop guessing. Start seeing.</h3>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {points.map((point, i) => (
          <div key={i} className="glass-card p-8 rounded-[2.5rem] border-white/10 flex flex-col gap-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <point.icon className="w-24 h-24" />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-red-500">
                <XCircle className="w-5 h-5" />
                <span className="font-bold uppercase tracking-widest text-xs">The Problem</span>
              </div>
              <h4 className="text-xl font-bold">{point.problem}</h4>
              <p className="text-gray-400 text-sm">{point.problemDesc}</p>
            </div>

            <div className="h-px bg-white/10 w-full" />

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-teal-400">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-bold uppercase tracking-widest text-xs">The Solution</span>
              </div>
              <h4 className="text-xl font-bold text-teal-500">{point.solution}</h4>
              <p className="text-gray-300 text-sm font-medium">{point.solutionDesc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};