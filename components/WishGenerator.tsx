
import React, { useState, useEffect } from 'react';
import { ValentineDay } from '../types';
import { saveCoupleData } from '../utils/api';

interface Props {
  selectedDay: ValentineDay | null;
}

const WishGenerator: React.FC<Props> = ({ selectedDay }) => {
  const [userName, setUserName] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [generatedWish, setGeneratedWish] = useState('');

  // Load saved names from localStorage on component mount
  useEffect(() => {
    const savedUserName = localStorage.getItem('wishGen_userName');
    const savedPartnerName = localStorage.getItem('wishGen_partnerName');
    if (savedUserName) setUserName(savedUserName);
    if (savedPartnerName) setPartnerName(savedPartnerName);
  }, []);

  // Auto-save user's name whenever it changes
  useEffect(() => {
    if (userName.trim()) {
      localStorage.setItem('wishGen_userName', userName);
    }
  }, [userName]);

  // Auto-save partner's name whenever it changes
  useEffect(() => {
    if (partnerName.trim()) {
      localStorage.setItem('wishGen_partnerName', partnerName);
    }
  }, [partnerName]);

  const generateWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDay) return;
    const nameToUse = partnerName.trim() || 'my special one';
    const wish = selectedDay.wishTemplate.replace('{name}', nameToUse);
    setGeneratedWish(wish);

    // Save couple data to server if both names are provided
    if (userName.trim() && partnerName.trim()) {
      saveCoupleData(userName, partnerName, 'wishGenerator');
    }
  };

  return (
    <section id="wish-generator" className="py-12 px-4 max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-pink-100">
        <h2 className="text-3xl font-romantic text-pink-600 text-center mb-6">Create a Romantic Wish</h2>
        
        {!selectedDay ? (
          <p className="text-center text-gray-500 italic">Please select a Valentine day from above first!</p>
        ) : (
          <div className="space-y-6">
            <div className="text-center p-4 bg-pink-50 rounded-xl">
              <span className="text-pink-600 font-bold">Selected: </span>
              <span className="text-gray-700">{selectedDay.name} ({selectedDay.date})</span>
            </div>
            
            <form onSubmit={generateWish} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your name..."
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full p-4 border-2 border-pink-100 rounded-xl focus:outline-none focus:border-pink-500 transition-colors"
                />
                <input
                  type="text"
                  placeholder="Partner's name..."
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  className="w-full p-4 border-2 border-pink-100 rounded-xl focus:outline-none focus:border-pink-500 transition-colors"
                />
              </div>
              <div className="flex justify-center">
                <button
                  type="submit"
                  className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-12 rounded-xl transition-colors shadow-lg shadow-pink-200"
                >
                  Generate Wish
                </button>
              </div>
            </form>

            {generatedWish && (
              <div className="mt-8 p-6 bg-gradient-to-r from-pink-50 to-red-50 rounded-2xl border-l-8 border-pink-500 relative animate-fade-in">
                <i className="fa-solid fa-quote-left absolute -top-4 left-4 text-3xl text-pink-300"></i>
                <p className="text-xl text-gray-800 leading-relaxed italic">{generatedWish}</p>
                <button 
                  onClick={() => navigator.clipboard.writeText(generatedWish)}
                  className="mt-4 text-pink-500 hover:text-pink-700 text-sm font-bold flex items-center gap-2"
                >
                  <i className="fa-regular fa-copy"></i> Copy to Clipboard
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default WishGenerator;
