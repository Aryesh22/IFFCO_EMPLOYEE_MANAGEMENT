import React, { useState } from 'react';
import { demoUsers } from '../data/mockData';
import { User } from '../types';
import { ShieldCheck, UserCheck, Lock, User as UserIcon, Sprout, Building2 } from 'lucide-react';
import { IffcoLogo } from './IffcoLogo';

interface LoginModalProps {
  onLoginSuccess: (user: User) => void;
  isDarkMode: boolean;
}

export const LoginModal: React.FC<LoginModalProps> = ({ onLoginSuccess, isDarkMode }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const foundUser = demoUsers.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );

    if (foundUser) {
      onLoginSuccess(foundUser);
    } else if (username.trim()) {
      // Default fallback as HR Manager
      onLoginSuccess({
        userID: 'USR-CUSTOM',
        username: username,
        name: username.toUpperCase() + ' (HR Head)',
        role: 'HR Manager',
        avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
      });
    } else {
      setError('Please enter a valid username');
    }
  };

  const handleQuickLogin = (user: User) => {
    setUsername(user.username);
    onLoginSuccess(user);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 transition-colors relative ${
        isDarkMode ? 'bg-[#040D08] text-slate-100' : 'bg-emerald-950/20 text-slate-900'
      }`}
    >
      {/* Background Decorative Gradient Orbs */}
      <div className="absolute w-96 h-96 rounded-full bg-[#006633]/20 blur-3xl -top-10 -left-10 pointer-events-none" />
      <div className="absolute w-96 h-96 rounded-full bg-amber-500/10 blur-3xl -bottom-10 -right-10 pointer-events-none" />

      <div className="w-full max-w-md bg-[#0A1F15] border border-emerald-800/80 rounded-3xl shadow-2xl shadow-emerald-950/80 overflow-hidden relative z-10">
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-[#004D26] via-[#006633] to-[#0A4724] px-6 py-6 border-b border-emerald-700/50 text-center relative overflow-hidden">
          <div className="flex justify-center mb-3">
            <IffcoLogo size="lg" isLightMode={false} />
          </div>
          <div className="inline-block px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[10px] font-bold tracking-widest uppercase mt-1">
            Official Single Sign-On (SSO) Portal
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="p-8 space-y-5">
          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs font-medium">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-emerald-300 block">
              Cooperative Username / Employee ID
            </label>
            <div className="relative">
              <UserIcon className="w-4 h-4 absolute left-3.5 top-3.5 text-emerald-500" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username or IFFCO ID"
                className="w-full bg-emerald-950/60 border border-emerald-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-100 placeholder-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium"
                required
                id="login-username-input"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-emerald-300 block">
              Security Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-emerald-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-emerald-950/60 border border-emerald-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-100 placeholder-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium"
                required
                id="login-password-input"
              />
            </div>
          </div>

          <button
            type="submit"
            id="login-submit-btn"
            className="w-full py-3 px-4 bg-gradient-to-r from-[#006633] to-[#0B7A3E] hover:from-[#0B7A3E] hover:to-[#006633] text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-emerald-950/80 border border-emerald-400/30 cursor-pointer active:scale-[0.98] uppercase tracking-wider"
          >
            Authenticate SSO Login
          </button>

          {/* Demo Login Quick Select */}
          <div className="pt-4 border-t border-emerald-900/60 text-center">
            <p className="text-xs text-emerald-400/80 mb-3 font-semibold">Quick Demo Roles Access:</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin(demoUsers[0])}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-emerald-950 hover:bg-emerald-900 text-xs font-bold text-amber-300 rounded-xl border border-emerald-800 transition-colors shadow-sm"
                id="demo-hr-login"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>HR Manager</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin(demoUsers[1])}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-emerald-950 hover:bg-emerald-900 text-xs font-bold text-emerald-200 rounded-xl border border-emerald-800 transition-colors shadow-sm"
                id="demo-employee-login"
              >
                <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Scientist / Officer</span>
              </button>
            </div>
          </div>
        </form>

        <div className="bg-emerald-950/80 px-6 py-3 border-t border-emerald-900/60 text-center text-[10px] text-emerald-400/70">
          Indian Farmers Fertiliser Cooperative Limited &bull; Saket HQ, New Delhi
        </div>
      </div>
    </div>
  );
};
