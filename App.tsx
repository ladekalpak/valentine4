
import React, { useState } from 'react';
import Header from './components/Header';
import FloatingHearts from './components/FloatingHearts';
import ValentineDays from './components/ValentineDays';
import WishGenerator from './components/WishGenerator';
import QuoteSection from './components/QuoteSection';
import LoveCalculator from './components/LoveCalculator';
import { ValentineDay } from './types';

const App: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<ValentineDay | null>(null);

  return (
    <div className="relative min-h-screen pb-20 overflow-x-hidden">
      <FloatingHearts />
      
      <header className="relative z-10 pt-10 pb-20 text-center text-pink-600 px-4">
        <h1 className="text-6xl md:text-8xl font-romantic mb-4">Valentine Week</h1>
        <p className="text-xl md:text-2xl font-medium max-w-2xl mx-auto text-gray-700">
          Celebrate every moment of love with our romantic explorer. Generate wishes, calculate love, and find inspiration.
        </p>
      </header>

      <main className="relative z-10 space-y-12">
        {/* Banner Image */}
        <section className="max-w-6xl mx-auto px-4">
          <div className="h-64 md:h-96 rounded-3xl overflow-hidden shadow-2xl relative">
            <img 
              src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1200&h=600" 
              alt="Romantic banner" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8">
              <p className="text-white text-2xl md:text-4xl font-romantic">"Love is the only language the heart speaks."</p>
            </div>
          </div>
        </section>

        <ValentineDays 
          onSelectDay={(day) => {
            setSelectedDay(day);
            const wishSection = document.getElementById('wish-generator');
            wishSection?.scrollIntoView({ behavior: 'smooth' });
          }} 
          selectedDayId={selectedDay?.id || null} 
        />

        <WishGenerator selectedDay={selectedDay} />
        
        <QuoteSection />
        
        <LoveCalculator />

        {/* Romantic Gallery */}
        <section className="py-12 px-4 max-w-6xl mx-auto">
          <h2 className="text-3xl font-romantic text-center text-pink-600 mb-8">Romantic Moments</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden shadow-md transform hover:scale-105 transition-transform">
                <img 
                  src={`https://picsum.photos/seed/valentine-${i}/500/500?romantic,love`} 
                  alt="Gallery" 
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-10 text-center py-10 border-t border-pink-100 bg-white/50 backdrop-blur-sm">
        <p className="text-pink-600 font-romantic text-2xl mb-2">Made with ❤️ for Valentine's</p>
        <p className="text-gray-500 text-sm">© 2024 Valentine Week Application. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-4 text-pink-400">
          <i className="fa-brands fa-instagram text-2xl hover:text-pink-600 cursor-pointer"></i>
          <i className="fa-brands fa-facebook text-2xl hover:text-pink-600 cursor-pointer"></i>
          <i className="fa-brands fa-twitter text-2xl hover:text-pink-600 cursor-pointer"></i>
        </div>
      </footer>
    </div>
  );
};

export default App;
