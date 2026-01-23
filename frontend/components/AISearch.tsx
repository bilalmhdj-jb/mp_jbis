import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

export const AISearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setAnswer('');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `The user wants to know about the JBIS Trading Academy course: "${query}". 
        The course covers Market Profile, Orderflow, TPO charts, Volume Profile, and Execution strategies, specifically for Indian and global markets. 
        Answer professionally as a course assistant for Apex Trading Academy. Keep it concise.`,
      });
      setAnswer(response.text || "I couldn't find a specific answer, but our support team is available 24/7.");
    } catch (error) {
      setAnswer("Our AI is currently busy analyzing charts. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 max-w-4xl mx-auto px-6">
      <div className="glass-card p-10 rounded-[3rem] border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 blur-[100px] -z-10" />
        
        <h2 className="text-3xl font-bold mb-2 text-center">Have questions?</h2>
        <p className="text-gray-400 text-center mb-8">Ask our Apex Trading AI about the curriculum or concepts.</p>
        
        <form onSubmit={handleSearch} className="relative mb-6">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., Is this course good for Nifty?"
            className="w-full bg-white/5 border border-white/10 rounded-full px-8 py-5 pr-16 text-white focus:outline-none focus:border-red-500 transition-colors"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded-full px-6 flex items-center justify-center transition-all"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
          </button>
        </form>

        {answer && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-500 bg-white/5 rounded-3xl p-6 border border-white/10 text-sm leading-relaxed text-gray-300">
            <span className="text-red-400 font-bold block mb-2 uppercase tracking-widest text-[10px]">AI Response:</span>
            {answer}
          </div>
        )}
      </div>
    </section>
  );
};
