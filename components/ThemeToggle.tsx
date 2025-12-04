import React from 'react';
import { Moon, Sun, Laptop } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700">
      <button
        type="button"
        onClick={() => setTheme('light')}
        className={`p-2 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 ${
          theme === 'light' 
            ? 'bg-white dark:bg-slate-600 text-[#009DFF] shadow-sm' 
            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
        }`}
        aria-label="Light Mode"
        title="Light Mode"
      >
        <Sun size={16} />
      </button>
      <button
        type="button"
        onClick={() => setTheme('system')}
        className={`p-2 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 ${
          theme === 'system' 
            ? 'bg-white dark:bg-slate-600 text-[#009DFF] shadow-sm' 
            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
        }`}
        aria-label="System Mode"
        title="System Default"
      >
        <Laptop size={16} />
      </button>
      <button
        type="button"
        onClick={() => setTheme('dark')}
        className={`p-2 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 ${
          theme === 'dark' 
            ? 'bg-white dark:bg-slate-600 text-[#009DFF] shadow-sm' 
            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
        }`}
        aria-label="Dark Mode"
        title="Dark Mode"
      >
        <Moon size={16} />
      </button>
    </div>
  );
};