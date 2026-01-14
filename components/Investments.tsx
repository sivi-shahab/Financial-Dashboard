
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Briefcase, BarChart3, Search } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, Tooltip } from 'recharts';

export const Investments: React.FC = () => {
  const { investments } = useSelector((state: RootState) => state.dashboard);
  const data = [
    { name: 'Mon', value: 400 },
    { name: 'Tue', value: 300 },
    { name: 'Wed', value: 600 },
    { name: 'Thu', value: 800 },
    { name: 'Fri', value: 500 },
    { name: 'Sat', value: 900 },
    { name: 'Sun', value: 1100 },
  ];

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Investments</h2>
          <p className="text-slate-500 text-sm">Track your global assets and market performance</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search symbols..." className="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-indigo-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">Portfolio Performance</h3>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-md text-xs font-bold">1W</button>
              <button className="px-3 py-1 bg-slate-50 text-slate-500 rounded-md text-xs font-bold">1M</button>
              <button className="px-3 py-1 bg-slate-50 text-slate-500 rounded-md text-xs font-bold">1Y</button>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <XAxis dataKey="name" hide />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="font-bold text-slate-900 dark:text-white mb-6">Asset Stats</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">BTC</div>
                <div>
                  <p className="text-sm font-semibold dark:text-white">Bitcoin</p>
                  <p className="text-xs text-slate-500">+4.5% 24h</p>
                </div>
              </div>
              <p className="text-sm font-bold dark:text-white">$65,240</p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">AAPL</div>
                <div>
                  <p className="text-sm font-semibold dark:text-white">Apple Inc.</p>
                  <p className="text-xs text-slate-500">-1.2% 24h</p>
                </div>
              </div>
              <p className="text-sm font-bold dark:text-white">$189.20</p>
            </div>
          </div>
          <button className="mt-8 w-full py-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl text-sm font-bold">View Watchlist</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {investments.map(inv => (
          <div key={inv.id} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:ring-2 hover:ring-indigo-500/20 transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg text-indigo-600">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{inv.name}</p>
                  <p className="text-xs text-slate-500">{inv.symbol}</p>
                </div>
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${inv.change >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {inv.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {Math.abs(inv.change)}%
              </div>
            </div>
            <div className="mt-4">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Value</p>
              <h4 className="text-xl font-bold dark:text-white">${inv.value.toLocaleString()}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
