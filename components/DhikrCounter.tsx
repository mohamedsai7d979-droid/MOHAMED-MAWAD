
import React, { useState } from 'react';
import { Dhikr } from '../types';
import { PlusIcon, ResetIcon } from './icons';

interface DhikrCounterProps {
  dhikr: Dhikr;
}

const DhikrCounter: React.FC<DhikrCounterProps> = ({ dhikr }) => {
  const [count, setCount] = useState(0);

  const increment = () => {
    if (count < dhikr.count) {
      setCount(count + 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  const progress = (count / dhikr.count) * 100;

  return (
    <div className="w-full max-w-sm mx-auto bg-brand-blue-light/50 dark:bg-brand-blue-light/20 p-6 rounded-2xl shadow-lg border border-brand-gold/20 text-center animate-slide-up">
      <h3 className="text-3xl font-bold text-brand-light mb-2">{dhikr.arabic}</h3>
      <p className="text-brand-light/80 mb-6">{dhikr.translation}</p>
      
      <div className="relative w-40 h-40 mx-auto mb-6 flex items-center justify-center">
        <svg className="absolute w-full h-full" viewBox="0 0 100 100">
          <circle className="text-brand-blue-light" strokeWidth="8" cx="50" cy="50" r="45" fill="transparent"></circle>
          <circle 
            className="text-brand-gold" 
            strokeWidth="8" 
            cx="50" 
            cy="50" 
            r="45" 
            fill="transparent" 
            strokeDasharray="282.6"
            strokeDashoffset={282.6 - (progress / 100) * 282.6}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            style={{ transition: 'stroke-dashoffset 0.3s' }}
          ></circle>
        </svg>
        <span className="text-5xl font-bold text-brand-gold">{count}</span>
      </div>
      
      <p className="text-brand-light/70 mb-6">الهدف: {dhikr.count}</p>

      <div className="flex justify-center items-center gap-4">
        <button 
          onClick={reset}
          className="p-3 rounded-full bg-brand-gold/20 text-brand-gold hover:bg-brand-gold/40 transition-colors"
          aria-label="Reset count"
        >
          <ResetIcon className="w-6 h-6" />
        </button>
        <button 
          onClick={increment}
          className="p-8 rounded-full bg-brand-gold text-brand-blue font-bold text-2xl hover:bg-brand-gold-light transition-transform transform hover:scale-105"
          aria-label="Increment count"
        >
            <PlusIcon className="w-8 h-8"/>
        </button>
      </div>
    </div>
  );
};

export default DhikrCounter;
