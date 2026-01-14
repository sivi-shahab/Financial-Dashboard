
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, logout, setPage } from '../store';
import { MENU_ITEMS, TRANSLATIONS } from '../constants';
import { LogOut } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const dispatch = useDispatch();
  const { language, currentPage } = useSelector((state: RootState) => state.ui);
  const t = TRANSLATIONS[language];

  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden lg:flex flex-col z-50">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200 dark:shadow-none">
            FV
          </div>
          <span className="text-xl font-bold text-slate-900 dark:text-white">FinVue</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {MENU_ITEMS.map((item) => (
          <button
            key={item.label}
            onClick={() => dispatch(setPage(item.label))}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all group ${
              currentPage === item.label
                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <item.icon className={`w-5 h-5 transition-colors ${
              currentPage === item.label ? 'text-indigo-600 dark:text-indigo-400' : 'group-hover:text-indigo-600'
            }`} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={() => dispatch(logout())}
          className="flex items-center gap-3 w-full px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors group"
        >
          <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="font-medium">{t.logout}</span>
        </button>
      </div>
    </aside>
  );
};
