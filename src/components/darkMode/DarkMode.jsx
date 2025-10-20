import React from 'react';
import { Moon, Sun } from 'lucide-react';
import useDarkMode from '../../utils/useDarkMode';

const DarkMode = () => {
  const { darkMode, setDarkMode } = useDarkMode();

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className={`cursor-pointer relative p-3 rounded-2xl backdrop-blur-lg border transition-all duration-700 hover:scale-110  ${
        darkMode
          ? 'bg-slate-900/80 border-slate-700 shadow-2xl shadow-slate-900/50'
          : 'bg-white/10 border-white/50 shadow-xl'
      }`}
      aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
    >
      <div className={`transition-all duration-700 ${darkMode ? 'rotate-180' : 'rotate-0'}`}>
        {darkMode ? (
          <Moon className="w-5 h-5 text-blue-400" />
        ) : (
          <Sun className="w-5 h-5 text-amber-500" />
        )}
      </div>
      <div className={`absolute inset-0 rounded-2xl transition-all duration-700 ${
        darkMode 
          ? 'bg-gradient-to-br from-blue-500/20 to-purple-600/20' 
          : 'bg-gradient-to-br from-red-200/30 to-blue-300/30'
      }`} />
    </button>
  );
};

export default DarkMode;