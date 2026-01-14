
import React from 'react';
import { CreditCard, Plus, Shield, Settings, Globe, Eye, MoreVertical } from 'lucide-react';

export const Cards: React.FC = () => {
  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Cards Management</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
          <Plus className="w-4 h-4" /> Add New Card
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 rounded-[2rem] text-white shadow-2xl shadow-indigo-200 dark:shadow-none relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8">
              <div className="w-12 h-8 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center font-bold text-[10px] tracking-widest border border-white/10">VISA</div>
            </div>
            <div className="space-y-12 relative z-10">
              <CreditCard className="w-8 h-8 opacity-50" />
              <div>
                <p className="text-xs text-indigo-200 tracking-[0.2em] uppercase mb-2">Card Number</p>
                <h3 className="text-xl font-medium tracking-widest">**** **** **** 4482</h3>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] text-indigo-300 uppercase tracking-widest mb-1">Card Holder</p>
                  <p className="text-sm font-semibold tracking-wide">ALEX JOHNSON</p>
                </div>
                <div>
                  <p className="text-[10px] text-indigo-300 uppercase tracking-widest mb-1">Expires</p>
                  <p className="text-sm font-semibold tracking-wide">12/26</p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
               <div className="h-full bg-white w-2/3 group-hover:w-full transition-all duration-700"></div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden border border-slate-800">
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl"></div>
             <div className="space-y-12">
               <div className="flex justify-between items-start">
                  <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div className="w-12 h-8 bg-slate-800 rounded-lg flex items-center justify-center font-bold text-[10px] tracking-widest">MC</div>
               </div>
               <div>
                  <p className="text-xs text-slate-500 tracking-[0.2em] uppercase mb-2">Virtual Card</p>
                  <h3 className="text-xl font-medium tracking-widest">**** **** **** 8821</h3>
               </div>
               <div className="flex justify-between items-end">
                  <h4 className="text-xl font-bold">$1,250.00</h4>
                  <p className="text-xs text-slate-500">Exp 09/24</p>
               </div>
             </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 dark:text-white">Quick Settings</h3>
          <div className="space-y-4">
            <CardSettingItem icon={Shield} title="Freeze Card" desc="Temporarily disable your card" active={false} />
            <CardSettingItem icon={Globe} title="International Use" desc="Enable payments abroad" active={true} />
            <CardSettingItem icon={Eye} title="Hide Details" desc="Mask card numbers in UI" active={true} />
            <CardSettingItem icon={Settings} title="Set Limits" desc="Control your spending habits" active={false} />
          </div>
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
             <button className="w-full py-3 bg-rose-50 text-rose-600 rounded-xl font-bold text-sm hover:bg-rose-100 transition-colors">Report Stolen Card</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CardSettingItem = ({ icon: Icon, title, desc, active }: { icon: any, title: string, desc: string, active: boolean }) => (
  <div className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer group">
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 group-hover:text-indigo-600 transition-colors">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-sm font-semibold dark:text-white">{title}</p>
        <p className="text-[10px] text-slate-500">{desc}</p>
      </div>
    </div>
    <div className={`w-10 h-5 rounded-full p-1 transition-colors ${active ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}>
      <div className={`w-3 h-3 bg-white rounded-full transition-transform ${active ? 'translate-x-5' : 'translate-x-0'}`}></div>
    </div>
  </div>
);
