
import React from 'react';
import { Hadith } from '../types';
import { FavoriteIcon } from './icons';

interface HadithCardProps {
  hadith: Hadith;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

const HadithCard: React.FC<HadithCardProps> = ({ hadith, isFavorite, onToggleFavorite }) => {
  return (
    <div className="bg-brand-blue-light/50 dark:bg-brand-blue-light/20 p-6 rounded-2xl shadow-lg border border-brand-gold/20 animate-slide-up">
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-bold text-brand-gold bg-brand-blue-light px-3 py-1 rounded-full">{hadith.source}</span>
         <button 
            onClick={() => onToggleFavorite(hadith.id)}
            className={`p-2 rounded-full transition-colors duration-300 ${isFavorite ? 'text-red-500 fill-current' : 'text-brand-gold hover:text-red-400'}`}
            aria-label="Toggle Favorite"
        >
            <FavoriteIcon className="w-6 h-6" />
        </button>
      </div>
      <p className="text-2xl lg:text-3xl leading-relaxed font-semibold text-brand-light mb-4">{hadith.arabic}</p>
      <p className="text-brand-light/80 italic mb-6">"{hadith.translation}"</p>
      
      <div className="border-t border-brand-gold/20 pt-4">
        <h3 className="text-lg font-bold text-brand-gold mb-2">شرح مبسط</h3>
        <p className="text-brand-light/90 mb-4">{hadith.explanation}</p>
        
        <h3 className="text-lg font-bold text-brand-gold mb-2">دروس مستفادة</h3>
        <ul className="list-disc list-inside space-y-1 text-brand-light/90">
          {hadith.lessons.map((lesson, index) => (
            <li key={index}>{lesson}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HadithCard;
