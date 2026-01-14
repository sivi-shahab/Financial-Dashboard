
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { TRANSLATIONS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
// Fixed: Added TrendingUp to the imports from lucide-react
import { ArrowUpRight, ArrowDownRight, Sparkles, Plus, MoreVertical, TrendingUp } from 'lucide-react';
import { getFinancialInsights } from '../services/gemini';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export const Dashboard: React.FC = () => {
  const { language, theme } = useSelector((state: RootState) => state.ui);
  const data = useSelector((state: RootState) => state.dashboard);
  const t = TRANSLATIONS[language];
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoadingInsight(true);
      const res = await getFinancialInsights(data);
      setInsight(res || null);
      setLoadingInsight(false);
    };
    fetchInsight();
  }, [data]);

  const chartData = data.monthlyRevenue.map((val, idx) => ({
    name: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][idx],
    revenue: val,
    expense: data.monthlyExpenses[idx],
  }));

  const pieData = data.investments.map(inv => ({ name: inv.name, value: inv.allocation }));

  return (
    <main className="p-6 max-w-[1600px] mx-auto space-y-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {t.welcome}, Alex! 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Here's what's happening with your accounts today.</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-indigo-200 dark:shadow-none">
          <Plus className="w-5 h-5" />
          <span>New Transaction</span>
        </button>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title={t.balance} value={`$${data.balance.toLocaleString()}`} trend={2.5} type="balance" />
        <StatCard title={t.income} value={`$${data.monthlyRevenue[data.monthlyRevenue.length-1].toLocaleString()}`} trend={12.4} type="income" />
        <StatCard title={t.expense} value={`$${data.monthlyExpenses[data.monthlyExpenses.length-1].toLocaleString()}`} trend={-4.2} type="expense" />
        <StatCard title="Total Savings" value="$12,450.00" trend={0.8} type="savings" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900 dark:text-white text-lg">Financial Performance</h3>
            <select className="bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm px-3 py-1 outline-none dark:text-white">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', backgroundColor: theme === 'dark' ? '#0f172a' : '#fff' }}
                  itemStyle={{ fontSize: '12px', color: theme === 'dark' ? '#fff' : '#000' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="expense" stroke="#94a3b8" strokeWidth={3} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Panel */}
        <div className="bg-indigo-600 dark:bg-indigo-900 p-6 rounded-2xl text-white shadow-xl shadow-indigo-200/50 dark:shadow-none flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-indigo-200" />
            <h3 className="font-bold text-lg">{t.insights}</h3>
          </div>
          <div className="flex-1 bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/10 overflow-auto custom-scrollbar">
            {loadingInsight ? (
              <div className="space-y-3">
                <div className="h-4 bg-white/20 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-white/20 rounded w-full animate-pulse"></div>
                <div className="h-4 bg-white/20 rounded w-5/6 animate-pulse"></div>
              </div>
            ) : (
              <p className="text-indigo-50 leading-relaxed text-sm">
                {insight || "Connect your accounts to start receiving smart financial insights customized for you."}
              </p>
            )}
          </div>
          <button className="mt-6 w-full py-2.5 bg-white text-indigo-600 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">
            Full Analysis
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white">{t.transactions}</h3>
            <button className="text-indigo-600 font-medium text-sm">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-xs uppercase font-bold tracking-wider">
                  <th className="px-6 py-4">{t.merchant}</th>
                  <th className="px-6 py-4">{t.date}</th>
                  <th className="px-6 py-4">{t.amount}</th>
                  <th className="px-6 py-4">{t.status}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {data.transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300">
                          {tx.merchant[0]}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">{tx.merchant}</p>
                          <p className="text-xs text-slate-500">{tx.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">{tx.date}</td>
                    <td className={`px-6 py-4 text-sm font-bold ${tx.type === 'income' ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>
                      {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        tx.status === 'completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 
                        tx.status === 'pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' :
                        'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400'
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Portfolio Allocation */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <h3 className="font-bold text-slate-900 dark:text-white mb-6">{t.allocation}</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {data.investments.map((inv, idx) => (
              <div key={inv.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{inv.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{inv.allocation}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  trend: number;
  type: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, trend, type }) => {
  const isPositive = trend > 0;
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/50 transition-colors cursor-default group">
      <div className="flex items-center justify-between mb-4">
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
        <div className={`p-2 rounded-xl bg-opacity-10 ${
          type === 'income' ? 'bg-emerald-500 text-emerald-500' :
          type === 'expense' ? 'bg-rose-500 text-rose-500' :
          type === 'balance' ? 'bg-indigo-500 text-indigo-500' : 'bg-blue-500 text-blue-500'
        }`}>
          {/* Fixed: TrendingUp icon is now correctly imported and used */}
          {type === 'income' ? <ArrowUpRight className="w-4 h-4" /> :
           type === 'expense' ? <ArrowDownRight className="w-4 h-4" /> :
           <TrendingUp className="w-4 h-4" />}
        </div>
      </div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{value}</h2>
      <div className="flex items-center gap-1.5">
        <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${isPositive ? 'text-emerald-500 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10'}`}>
          {isPositive ? '+' : ''}{trend}%
        </span>
        <span className="text-xs text-slate-400">vs last month</span>
      </div>
    </div>
  );
};
