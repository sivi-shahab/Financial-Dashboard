import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { PieChart as PieIcon, TrendingUp, Target, Activity } from 'lucide-react';

export const Analytics: React.FC = () => {
  // Fix: Removed monthlyRevenue and monthlyExpenses as they are part of DashboardState, not UISliceState.
  const { theme } = useSelector((state: RootState) => state.ui);
  const data = useSelector((state: RootState) => state.dashboard);
  
  const chartData = data.monthlyRevenue.map((val, idx) => ({
    name: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][idx],
    revenue: val,
    expense: data.monthlyExpenses[idx],
  }));

  const expenseData = [
    { name: 'Food', value: 450, color: '#6366f1' },
    { name: 'Rent', value: 1200, color: '#10b981' },
    { name: 'Tech', value: 300, color: '#f59e0b' },
    { name: 'Travel', value: 200, color: '#ef4444' },
    { name: 'Other', value: 150, color: '#8b5cf6' },
  ];

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Analytics</h2>
          <p className="text-slate-500 text-sm">Deep dive into your financial flows</p>
        </div>
        <div className="flex gap-2">
          <select className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2 text-sm outline-none dark:text-white">
            <option>All Accounts</option>
            <option>Personal</option>
            <option>Business</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-slate-900 dark:text-white">Cash Flow Overview</h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                {/* Fix: Added theme-aware styling for the chart components to utilize the destructured theme variable. */}
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', backgroundColor: theme === 'dark' ? '#0f172a' : '#fff' }}
                  itemStyle={{ fontSize: '12px', color: theme === 'dark' ? '#fff' : '#000' }}
                />
                <Bar dataKey="revenue" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="expense" fill={theme === 'dark' ? '#334155' : '#cbd5e1'} radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <PieIcon className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-slate-900 dark:text-white">Spending by Category</h3>
          </div>
          <div className="h-60 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {expenseData.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-xs text-slate-500 font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-600 text-white p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-5 h-5 text-indigo-200" />
            <h3 className="font-bold">Saving Goal: Tesla</h3>
          </div>
          <div className="flex justify-between items-end mb-2">
            <h4 className="text-3xl font-bold">$12,500 <span className="text-sm font-normal text-indigo-200">/ $50,000</span></h4>
            <span className="text-sm font-bold">25%</span>
          </div>
          <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
            <div className="bg-white h-full w-[25%]"></div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-6">
          <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Avg. Monthly Savings</p>
            <h4 className="text-2xl font-bold dark:text-white">$1,450.00</h4>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-6">
          <div className="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
            <TrendingUp className="w-6 h-6 rotate-180" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Highest Category</p>
            <h4 className="text-2xl font-bold dark:text-white">Rent (35%)</h4>
          </div>
        </div>
      </div>
    </div>
  );
};
