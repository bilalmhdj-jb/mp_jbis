import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: "Do I need professional software to start?",
    a: "While professional tools like Quantower are recommended for advanced orderflow, we provide setups for free platforms like GoCharting or TradingView so you can learn without initial overhead."
  },
  {
    q: "Is this suitable for someone with a full-time job?",
    a: "Absolutely. Market Profile is excellent for 'End of Day' analysis. You can identify high-probability levels in minutes and set alerts for when price reaches your zones."
  },
  {
    q: "How much capital do I need to begin trading?",
    a: "We focus on 'Prop Firm' readiness. You can start with a small evaluation account (usually $50-$100) to access $50,000+ in trading capital once you've mastered our edge."
  },
  {
    q: "Can I apply these concepts to Crypto or FX?",
    a: "Yes. Market Profile and Orderflow are based on Auction Market Theory, which is the fundamental logic of all centralized and liquid markets."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 max-w-4xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-12 text-center">Frequently asked questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="glass-card rounded-3xl border-white/10 overflow-hidden">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
            >
              <span className="text-lg font-bold pr-8">{faq.q}</span>
              {openIndex === i ? <Minus className="w-5 h-5 text-red-500" /> : <Plus className="w-5 h-5 text-gray-500" />}
            </button>
            <div className={`px-8 transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-48 pb-8 opacity-100' : 'max-h-0 opacity-0'}`}>
              <p className="text-gray-400 text-sm leading-relaxed">
                {faq.a}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};