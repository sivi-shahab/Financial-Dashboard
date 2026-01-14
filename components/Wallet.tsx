
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { Wallet as WalletIcon, ArrowDownCircle, ArrowUpCircle, Send, Plus, MoreHorizontal } from 'lucide-react';

export const Wallet: React.FC = () => {
  const { transactions, balance } = useSelector((state: RootState) => state.dashboard);

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Your Wallet</h2>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors">
            <Plus className="w-4 h-4" /> Add Money
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <Send className="w-4 h-4" /> Transfer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between h-48">
          <div>
            <p className="text-slate-500 text-sm">Total Available Balance</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">${balance.toLocaleString()}</h3>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold">
              <ArrowUpCircle className="w-3 h-3" /> +12.5%
            </div>
            <p className="text-xs text-slate-400">Since last month</p>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl flex flex-col justify-between h-48 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div>
            <p className="text-slate-400 text-sm">Savings Account</p>
            <h3 className="text-3xl font-bold mt-1">$28,450.00</h3>
          </div>
          <p className="text-xs text-slate-500">**** **** **** 8842</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between h-48">
          <div>
            <p className="text-slate-500 text-sm">Investment Portfolio</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">$17,400.75</h3>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-indigo-500 h-full w-[65%]"></div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 dark:text-white">Detailed History</h3>
          <div className="flex gap-2">
            <input type="text" placeholder="Search..." className="text-sm px-4 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 dark:bg-slate-950 outline-none" />
            <button className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg"><MoreHorizontal className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-slate-400 text-[10px] uppercase font-bold tracking-widest bg-slate-50/50 dark:bg-slate-800/20">
                <th className="px-6 py-4 text-left">Transaction</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Date</th>
                <th className="px-6 py-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {transactions.map(tx => (
                <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${tx.type === 'income' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                        {tx.type === 'income' ? <ArrowUpCircle className="w-4 h-4" /> : <ArrowDownCircle className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{tx.merchant}</p>
                        <p className="text-xs text-slate-500">{tx.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium uppercase text-slate-500">{tx.status}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{tx.date}</td>
                  <td className={`px-6 py-4 text-sm font-bold text-right ${tx.type === 'income' ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>
                    {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
