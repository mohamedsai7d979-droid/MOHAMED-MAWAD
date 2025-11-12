
import React from 'react';
import { Dua } from '../types';
import { FavoriteIcon } from './icons';

interface DuaCardProps {
  dua: Dua;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

const DuaCard: React.FC<DuaCardProps> = ({ dua, isFavorite, onToggleFavorite }) => {
  return (
    <div className="bg-brand-blue-light/50 dark:bg-brand-blue-light/20 p-6 rounded-2xl shadow-lg border border-brand-gold/20 animate-slide-up">
      <p className="text-2xl lg:text-3xl leading-relaxed font-semibold text-brand-light text-center mb-4">{dua.arabic}</p>
      <p className="text-brand-light/80 text-center mb-6">{dua.translation}</p>
      <div className="flex justify-between items-center">
        <span className="text-sm text-brand-gold">{dua.reference}</span>
        <button 
            onClick={() => onToggleFavorite(dua.id)}
            className={`p-2 rounded-full transition-colors duration-300 ${isFavorite ? 'text-red-500 fill-current' : 'text-brand-gold hover:text-red-400'}`}
            aria-label="Toggle Favorite"
        >
            <FavoriteIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default DuaCard;
