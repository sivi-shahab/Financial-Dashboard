
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, toggleTheme, toggleLanguage } from '../store';
import { Moon, Sun, Globe, Bell, Search } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

export const Header: React.FC = () => {
  const dispatch = useDispatch();
  const { theme, language } = useSelector((state: RootState) => state.ui);
  const { user } = useSelector((state: RootState) => state.auth);
  const t = TRANSLATIONS[language];

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={t.search}
              className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-900 border-transparent focus:bg-white dark:focus:bg-slate-800 border focus:border-indigo-500 rounded-full text-sm outline-none transition-all dark:text-white"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button
            onClick={() => dispatch(toggleLanguage())}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 transition-colors flex items-center gap-1 text-xs font-bold uppercase"
          >
            <Globe className="w-5 h-5" />
            <span className="hidden sm:inline">{language === 'en' ? 'AR' : 'EN'}</span>
          </button>
          
          <button
            onClick={() => dispatch(toggleTheme())}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 transition-colors"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-950"></span>
          </button>

          <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2 hidden sm:block"></div>

          <div className="flex items-center gap-3 pl-2 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{user?.name}</p>
              <p className="text-xs text-slate-500">{user?.email}</p>
            </div>
            <img
              src={user?.avatar || "https://picsum.photos/200"}
              alt="Avatar"
              className="w-10 h-10 rounded-full object-cover border-2 border-slate-100 dark:border-slate-800"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
