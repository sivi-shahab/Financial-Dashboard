
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, toggleTheme, toggleLanguage } from '../store';
import { User, Shield, Bell, Globe, Moon, Sun, Lock, ChevronRight } from 'lucide-react';

export const Settings: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { theme, language } = useSelector((state: RootState) => state.ui);
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Account Settings</h2>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-64 space-y-1">
          <SettingsTab icon={User} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
          <SettingsTab icon={Shield} label="Security" active={activeTab === 'security'} onClick={() => setActiveTab('security')} />
          <SettingsTab icon={Bell} label="Notifications" active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')} />
          <SettingsTab icon={Globe} label="Localization" active={activeTab === 'local'} onClick={() => setActiveTab('local')} />
        </div>

        <div className="flex-1 bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          {activeTab === 'profile' && (
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <img src={user?.avatar} alt="Avatar" className="w-20 h-20 rounded-2xl object-cover border-4 border-slate-100 dark:border-slate-800 shadow-lg" />
                <div>
                  <h3 className="text-lg font-bold dark:text-white">Alex Johnson</h3>
                  <p className="text-sm text-slate-500">Member since May 2021</p>
                  <button className="mt-2 text-indigo-600 text-sm font-semibold">Change Photo</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputGroup label="Full Name" value="Alex Johnson" />
                <InputGroup label="Email Address" value={user?.email || ''} />
                <InputGroup label="Phone Number" value="+1 (555) 234-5678" />
                <InputGroup label="Address" value="San Francisco, CA" />
              </div>
              <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm">Save Changes</button>
            </div>
          )}

          {activeTab === 'local' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between p-4 border border-slate-100 dark:border-slate-800 rounded-xl">
                 <div className="flex items-center gap-4">
                    <Moon className="w-5 h-5 text-slate-500" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Dark Mode</p>
                      <p className="text-xs text-slate-500">Toggle the application appearance</p>
                    </div>
                 </div>
                 <button onClick={() => dispatch(toggleTheme())} className={`w-12 h-6 rounded-full p-1 transition-colors ${theme === 'dark' ? 'bg-indigo-600' : 'bg-slate-200'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}`}></div>
                 </button>
              </div>

              <div className="flex items-center justify-between p-4 border border-slate-100 dark:border-slate-800 rounded-xl">
                 <div className="flex items-center gap-4">
                    <Globe className="w-5 h-5 text-slate-500" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Language</p>
                      <p className="text-xs text-slate-500">Switch between English and Arabic</p>
                    </div>
                 </div>
                 <button onClick={() => dispatch(toggleLanguage())} className="text-indigo-600 font-bold text-sm uppercase">
                   {language === 'en' ? 'Arabic' : 'English'}
                 </button>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
             <div className="space-y-6">
                <SecurityAction icon={Lock} title="Change Password" desc="Last changed 3 months ago" />
                <SecurityAction icon={Shield} title="Two-Factor Auth" desc="SMS Verification is enabled" />
                <SecurityAction icon={Activity} title="Login Activity" desc="Review active sessions" />
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SettingsTab = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: any }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
    <Icon className="w-5 h-5" />
    <span className="font-semibold">{label}</span>
  </button>
);

const InputGroup = ({ label, value }: { label: string, value: string }) => (
  <div className="space-y-1.5">
    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</label>
    <input type="text" defaultValue={value} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-none rounded-xl outline-none text-sm font-medium dark:text-white" />
  </div>
);

const SecurityAction = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl hover:ring-2 hover:ring-indigo-500/20 transition-all cursor-pointer group">
    <div className="flex items-center gap-4">
      <div className="p-3 bg-white dark:bg-slate-800 rounded-xl text-indigo-600 shadow-sm">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="font-bold text-slate-900 dark:text-white">{title}</p>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
    </div>
    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 transition-colors" />
  </div>
);

const Activity = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
);
