
import React from 'react';
import { VALENTINE_DAYS } from '../constants';
import { ValentineDay } from '../types';

interface Props {
  onSelectDay: (day: ValentineDay) => void;
  selectedDayId: string | null;
}

const ValentineDays: React.FC<Props> = ({ onSelectDay, selectedDayId }) => {
  return (
    <section className="py-12 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl font-romantic text-center text-pink-600 mb-8">The 8 Days of Love</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {VALENTINE_DAYS.map((day) => (
          <button
            key={day.id}
            onClick={() => onSelectDay(day)}
            className={`p-6 rounded-2xl shadow-lg transition-all duration-300 transform hover:scale-105 ${
              selectedDayId === day.id
                ? 'bg-gradient-to-br from-pink-500 to-red-500 text-white'
                : 'bg-white text-gray-800 hover:shadow-pink-200'
            }`}
          >
            <div className="text-4xl mb-3">{day.icon}</div>
            <h3 className="font-bold text-lg">{day.name}</h3>
            <p className="text-sm opacity-80">{day.date}</p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default ValentineDays;
