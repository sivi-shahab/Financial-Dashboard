
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../store';
import { LogIn, Mail, Lock, ShieldCheck, Github, Chrome } from 'lucide-react';

export const Login: React.FC = () => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('demo@finvue.com');
  const [password, setPassword] = useState('password');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    dispatch(login({
      id: '1',
      name: 'Alex Johnson',
      email,
      avatar: 'https://picsum.photos/seed/alex/200'
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col lg:flex-row">
      {/* Branding Section */}
      <div className="lg:w-1/2 bg-indigo-600 p-12 hidden lg:flex flex-col justify-between text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full translate-y-1/3 -translate-x-1/4 blur-3xl"></div>
        
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 font-bold text-2xl shadow-xl">
            FV
          </div>
          <span className="text-2xl font-bold tracking-tight">FinVue</span>
        </div>

        <div className="relative z-10">
          <h2 className="text-5xl font-extrabold mb-6 leading-tight">Master your finances with intelligence.</h2>
          <p className="text-xl text-indigo-100 max-w-lg mb-8">Join over 100,000+ people tracking their wealth, investments, and daily expenses in one unified, AI-powered dashboard.</p>
          
          <div className="flex items-center gap-8 border-t border-white/20 pt-8">
            <div>
              <p className="text-3xl font-bold">120K+</p>
              <p className="text-indigo-200 text-sm">Active Users</p>
            </div>
            <div>
              <p className="text-3xl font-bold">4.9/5</p>
              <p className="text-indigo-200 text-sm">App Rating</p>
            </div>
            <div>
              <p className="text-3xl font-bold">$2B+</p>
              <p className="text-indigo-200 text-sm">Assets Tracked</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-sm text-indigo-200">
          © 2024 FinVue Financial Inc. All rights reserved.
        </div>
      </div>

      {/* Login Form Section */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Welcome Back</h3>
            <p className="text-slate-500 dark:text-slate-400">Please enter your details to sign in</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all dark:text-white"
                  placeholder="name@company.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1">Password</label>
                <a href="#" className="text-xs text-indigo-600 font-semibold hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all dark:text-white"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" id="remember" />
              <label htmlFor="remember" className="text-sm text-slate-600 dark:text-slate-400 cursor-pointer">Remember me for 30 days</label>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 dark:shadow-none transition-all flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              Sign in
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-slate-50 dark:bg-slate-950 px-2 text-slate-500">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors text-slate-700 dark:text-slate-300 font-medium">
              <Chrome className="w-5 h-5" />
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors text-slate-700 dark:text-slate-300 font-medium">
              <Github className="w-5 h-5" />
              Github
            </button>
          </div>

          <p className="text-center text-sm text-slate-600 dark:text-slate-400">
            Don't have an account? <a href="#" className="text-indigo-600 font-bold hover:underline">Create an account</a>
          </p>
        </div>
      </div>
    </div>
  );
};
