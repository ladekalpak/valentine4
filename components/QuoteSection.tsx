
import React, { useState, useEffect, useCallback } from 'react';
import { Quote, Advice } from '../types';
import { FALLBACK_QUOTES } from '../constants';

const QuoteSection: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<'love' | 'wisdom' | 'advice'>('love');

  const fetchQuote = useCallback(async () => {
    setLoading(true);
    try {
      if (type === 'love') {
        const res = await fetch('https://api.quotable.io/random?tags=love');
        if (!res.ok) throw new Error();
        const data = await res.json();
        setQuote({ text: data.content, author: data.author });
      } else if (type === 'wisdom') {
        // ZenQuotes often has CORS issues in local environments but works on many hosted platforms
        const res = await fetch('https://zenquotes.io/api/random');
        if (!res.ok) throw new Error();
        const data = await res.json();
        setQuote({ text: data[0].q, author: data[0].a });
      } else {
        const res = await fetch('https://api.adviceslip.com/advice');
        if (!res.ok) throw new Error();
        const data: Advice = await res.json();
        setQuote({ text: data.slip.advice, author: 'Life Advice' });
      }
    } catch (error) {
      console.error('API failed, using fallback');
      const randomFallback = FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)];
      setQuote(randomFallback);
    } finally {
      setLoading(false);
    }
  }, [type]);

  useEffect(() => {
    fetchQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto text-center">
      <div className="bg-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <i className="fa-solid fa-heart text-9xl text-pink-500"></i>
        </div>
        
        <h2 className="text-3xl font-romantic text-pink-600 mb-6">Words of Heart</h2>
        
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          {(['love', 'wisdom', 'advice'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                type === t ? 'bg-pink-500 text-white' : 'bg-pink-50 text-pink-500 hover:bg-pink-100'
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div className="min-h-[150px] flex flex-col justify-center">
          {loading ? (
            <div className="animate-pulse flex flex-col items-center">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ) : (
            <>
              <p className="text-2xl text-gray-800 italic font-romantic mb-4">"{quote?.text}"</p>
              <p className="text-pink-600 font-bold">— {quote?.author}</p>
            </>
          )}
        </div>

        <button
          onClick={fetchQuote}
          disabled={loading}
          className="mt-8 bg-pink-50 hover:bg-pink-100 text-pink-600 py-3 px-8 rounded-full font-bold transition-all flex items-center gap-2 mx-auto disabled:opacity-50"
        >
          <i className={`fa-solid fa-rotate-right ${loading ? 'animate-spin' : ''}`}></i>
          Get New Quote
        </button>
      </div>
    </section>
  );
};

export default QuoteSection;
