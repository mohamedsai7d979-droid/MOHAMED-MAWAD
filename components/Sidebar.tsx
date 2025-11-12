
import React from 'react';
import { View } from '../types';
import { HomeIcon, DuaIcon, HadithIcon, DhikrIcon, FavoriteIcon } from './icons';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const navItems = [
  { view: 'home', label: 'الرئيسية', icon: HomeIcon },
  { view: 'duas', label: 'الأدعية', icon: DuaIcon },
  { view: 'hadiths', label: 'الأحاديث', icon: HadithIcon },
  { view: 'dhikr', label: 'ركن الذكر', icon: DhikrIcon },
  { view: 'favorites', label: 'المفضلة', icon: FavoriteIcon },
] as const;


const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="fixed top-0 right-0 h-full w-20 lg:w-64 bg-brand-blue/50 dark:bg-brand-dark/50 backdrop-blur-lg border-l border-brand-gold/20 flex flex-col items-center lg:items-stretch transition-all duration-300 z-20">
      <div className="p-4 flex-grow">
        <h1 className="text-2xl font-bold text-center text-brand-gold mb-12 hidden lg:block">دعاء وسنة</h1>
        <nav>
          <ul>
            {navItems.map((item) => (
              <li key={item.view}>
                <button
                  onClick={() => setActiveView(item.view)}
                  className={`w-full flex items-center justify-center lg:justify-start gap-4 p-4 my-2 rounded-lg text-lg transition-all duration-200 ${
                    activeView === item.view
                      ? 'bg-brand-gold text-brand-blue'
                      : 'text-brand-light hover:bg-brand-blue-light/50 hover:text-brand-gold-light'
                  }`}
                >
                  <item.icon className="w-6 h-6" />
                  <span className="hidden lg:inline">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
       <div className="p-4 mt-auto text-center hidden lg:block">
        <p className="text-xs text-brand-light/50">تصميم وتطوير</p>
        <p className="text-sm font-semibold text-brand-light/70 tracking-widest">MOHAMED MAWAD</p>
      </div>
    </aside>
  );
};

export default Sidebar;
