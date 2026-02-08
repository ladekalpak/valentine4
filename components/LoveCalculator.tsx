
import React, { useState, useEffect } from 'react';
import { saveCoupleData } from '../utils/api';

const LoveCalculator: React.FC = () => {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [result, setResult] = useState<{ percentage: number; message: string } | null>(null);

  // Load saved names from localStorage on component mount
  useEffect(() => {
    const savedName1 = localStorage.getItem('loveCalc_name1');
    const savedName2 = localStorage.getItem('loveCalc_name2');
    if (savedName1) setName1(savedName1);
    if (savedName2) setName2(savedName2);
  }, []);

  // Auto-save name1 whenever it changes
  useEffect(() => {
    if (name1.trim()) {
      localStorage.setItem('loveCalc_name1', name1);
    }
  }, [name1]);

  // Auto-save name2 whenever it changes
  useEffect(() => {
    if (name2.trim()) {
      localStorage.setItem('loveCalc_name2', name2);
    }
  }, [name2]);

  const calculateLove = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name1 || !name2) return;

    // A deterministic logic-based calculation
    const combined = (name1 + name2).toLowerCase().replace(/\s/g, '');
    let sum = 0;
    for (let i = 0; i < combined.length; i++) {
      sum += combined.charCodeAt(i);
    }
    
    const percentage = 60 + (sum % 41); // Ranges from 60 to 100 for positivity
    
    let message = '';
    if (percentage >= 95) message = "A Match Made in Heaven! Soulmates forever.";
    else if (percentage >= 85) message = "Truly Deeply Madly in love! Amazing connection.";
    else if (percentage >= 75) message = "A beautiful bond with great potential!";
    else message = "A sweet connection. Keep nurturing your love!";

    setResult({ percentage, message });

    // Save couple data to server
    saveCoupleData(name1, name2, 'loveCalculator');
  };

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-red-500 to-pink-500 p-8 rounded-3xl shadow-2xl text-white">
        <h2 className="text-4xl font-romantic text-center mb-8">Love Compatibility</h2>
        
        <form onSubmit={calculateLove} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <label className="block text-sm font-bold uppercase tracking-wider opacity-90">Your Name</label>
            <input
              type="text"
              required
              value={name1}
              onChange={(e) => setName1(e.target.value)}
              className="w-full p-4 rounded-xl bg-white/20 border-2 border-white/30 placeholder-white/60 focus:bg-white/30 focus:outline-none transition-all text-white"
              placeholder="E.g. Romeo"
            />
          </div>
          
          <div className="space-y-4">
            <label className="block text-sm font-bold uppercase tracking-wider opacity-90">Partner's Name</label>
            <input
              type="text"
              required
              value={name2}
              onChange={(e) => setName2(e.target.value)}
              className="w-full p-4 rounded-xl bg-white/20 border-2 border-white/30 placeholder-white/60 focus:bg-white/30 focus:outline-none transition-all text-white"
              placeholder="E.g. Juliet"
            />
          </div>

          <div className="md:col-span-2 text-center mt-4">
            <button
              type="submit"
              className="bg-white text-pink-600 font-bold py-4 px-12 rounded-full hover:bg-pink-50 transition-colors shadow-lg text-xl"
            >
              Calculate ❤️
            </button>
          </div>
        </form>

        {result && (
          <div className="mt-12 text-center animate-bounce-in">
            <div className="inline-block relative">
               <svg className="w-48 h-48">
                  <circle
                    className="text-white/20"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                    r="80"
                    cx="96"
                    cy="96"
                  />
                  <circle
                    className="text-white transition-all duration-1000 ease-out"
                    strokeWidth="8"
                    strokeDasharray={2 * Math.PI * 80}
                    strokeDashoffset={2 * Math.PI * 80 * (1 - result.percentage / 100)}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="80"
                    cx="96"
                    cy="96"
                  />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold">{result.percentage}%</span>
                  <span className="text-xs uppercase font-bold">Love</span>
               </div>
            </div>
            <p className="mt-6 text-2xl font-romantic">{result.message}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default LoveCalculator;
