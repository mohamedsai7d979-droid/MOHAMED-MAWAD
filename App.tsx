
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { View, Dua, Hadith } from './types';
import { duas as allDuas, hadiths as allHadiths, dhikrList } from './data/content';
import Sidebar from './components/Sidebar';
import ThemeToggle from './components/ThemeToggle';
import DuaCard from './components/DuaCard';
import HadithCard from './components/HadithCard';
import DhikrCounter from './components/DhikrCounter';
import { SearchIcon, MicIcon } from './components/icons';

// Fix for SpeechRecognition API not being in standard TypeScript lib
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;
if (recognition) {
    recognition.continuous = false;
    recognition.lang = 'ar-SA';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
}

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('home');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [timeOfDay, setTimeOfDay] = useState('night');
  const [searchTerm, setSearchTerm] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [favoriteDuas, setFavoriteDuas] = useState<Set<number>>(new Set());
  const [favoriteHadiths, setFavoriteHadiths] = useState<Set<number>>(new Set());

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour > 5 && hour < 12) setTimeOfDay('dawn');
    else if (hour >= 12 && hour < 18) setTimeOfDay('day');
    else setTimeOfDay('night');
  }, []);

  useEffect(() => {
    const savedFavDuas = localStorage.getItem('favoriteDuas');
    if (savedFavDuas) {
      setFavoriteDuas(new Set(JSON.parse(savedFavDuas)));
    }
    const savedFavHadiths = localStorage.getItem('favoriteHadiths');
    if (savedFavHadiths) {
      setFavoriteHadiths(new Set(JSON.parse(savedFavHadiths)));
    }
  }, []);

  const handleToggleFavoriteDua = (id: number) => {
    setFavoriteDuas(prev => {
        const newSet = new Set(prev);
        if (newSet.has(id)) {
            newSet.delete(id);
        } else {
            newSet.add(id);
        }
        localStorage.setItem('favoriteDuas', JSON.stringify(Array.from(newSet)));
        return newSet;
    });
  };

  const handleToggleFavoriteHadith = (id: number) => {
    setFavoriteHadiths(prev => {
        const newSet = new Set(prev);
        if (newSet.has(id)) {
            newSet.delete(id);
        } else {
            newSet.add(id);
        }
        localStorage.setItem('favoriteHadiths', JSON.stringify(Array.from(newSet)));
        return newSet;
    });
  };

  const filteredDuas = useMemo(() => {
    return allDuas.filter(dua => dua.arabic.includes(searchTerm) || dua.translation.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);

  const filteredHadiths = useMemo(() => {
    return allHadiths.filter(hadith => hadith.arabic.includes(searchTerm) || hadith.translation.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);

  const handleVoiceSearch = () => {
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  useEffect(() => {
    if (!recognition) return;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearchTerm(transcript);
      setIsListening(false);
    };
    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };
    recognition.onend = () => {
      setIsListening(false);
    };
  }, []);


  const renderView = () => {
    const commonProps = {
        padding: 'p-6 md:p-10'
    };
    
    let viewContent;
    let title = "";

    switch (activeView) {
      case 'home':
        title = "دعاء اليوم";
        const duaOfTheDay = useMemo(() => allDuas[new Date().getDate() % allDuas.length], []);
        viewContent = (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-brand-gold mb-8 animate-fade-in">{title}</h2>
            <DuaCard dua={duaOfTheDay} isFavorite={favoriteDuas.has(duaOfTheDay.id)} onToggleFavorite={handleToggleFavoriteDua} />
          </div>
        );
        break;
      case 'duas':
         title = "الأدعية";
        viewContent = (
          <div className="space-y-8">
            {filteredDuas.map(dua => <DuaCard key={dua.id} dua={dua} isFavorite={favoriteDuas.has(dua.id)} onToggleFavorite={handleToggleFavoriteDua} />)}
          </div>
        );
        break;
      case 'hadiths':
        title = "الأحاديث النبوية";
        viewContent = (
            <div className="space-y-8">
                {filteredHadiths.map(hadith => <HadithCard key={hadith.id} hadith={hadith} isFavorite={favoriteHadiths.has(hadith.id)} onToggleFavorite={handleToggleFavoriteHadith} />)}
            </div>
        );
        break;
      case 'dhikr':
        title = "ركن الذكر";
        viewContent = (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {dhikrList.map(dhikr => <DhikrCounter key={dhikr.id} dhikr={dhikr} />)}
            </div>
        );
        break;
      case 'favorites':
        title = "المفضلة";
        const favDuas = allDuas.filter(d => favoriteDuas.has(d.id));
        const favHadiths = allHadiths.filter(h => favoriteHadiths.has(h.id));
        viewContent = (
            <div className="space-y-8">
                {favDuas.length === 0 && favHadiths.length === 0 && (
                    <p className="text-center text-brand-light/70 text-lg">لم تقم بإضافة أي شيء إلى المفضلة بعد.</p>
                )}
                {favDuas.length > 0 && <h3 className="text-2xl font-bold text-brand-gold border-b-2 border-brand-gold/30 pb-2">الأدعية المفضلة</h3>}
                {favDuas.map(dua => <DuaCard key={`fav-dua-${dua.id}`} dua={dua} isFavorite={true} onToggleFavorite={handleToggleFavoriteDua} />)}
                
                {favHadiths.length > 0 && <h3 className="text-2xl font-bold text-brand-gold border-b-2 border-brand-gold/30 pb-2 mt-12">الأحاديث المفضلة</h3>}
                {favHadiths.map(hadith => <HadithCard key={`fav-hadith-${hadith.id}`} hadith={hadith} isFavorite={true} onToggleFavorite={handleToggleFavoriteHadith} />)}
            </div>
        );
        break;
    }
    
    return (
        <div className={commonProps.padding}>
            {activeView !== 'home' && <h2 className="text-4xl lg:text-5xl font-bold text-brand-gold mb-8 animate-fade-in">{title}</h2>}
            {viewContent}
        </div>
    );
  };

  const bgClass = timeOfDay === 'day' ? 'bg-day' : timeOfDay === 'dawn' ? 'bg-dawn' : 'bg-night';

  return (
    <div className={`min-h-screen text-brand-light font-tajawal ${bgClass} transition-colors duration-500`}>
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="mr-20 lg:mr-64 transition-all duration-300">
        <header className="p-4 flex justify-between items-center sticky top-0 bg-black/20 backdrop-blur-sm z-10">
            <div className="relative w-full max-w-lg">
                <input
                    type="text"
                    placeholder="ابحث عن دعاء أو حديث..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full bg-brand-blue-light/50 border border-brand-gold/30 rounded-full py-2 px-6 pr-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                    <SearchIcon className="w-5 h-5 text-brand-gold"/>
                </div>
                 {recognition && (
                    <button onClick={handleVoiceSearch} className="absolute inset-y-0 left-0 flex items-center pl-4">
                        <MicIcon className={`w-5 h-5 text-brand-gold ${isListening ? 'animate-pulse text-red-500' : ''}`} />
                    </button>
                 )}
            </div>
            <div className="flex items-center gap-4">
                <ThemeToggle isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
            </div>
        </header>
        <div className="max-w-7xl mx-auto">
         {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
