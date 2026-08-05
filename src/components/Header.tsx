import React, { useState } from 'react';
import { Sun, Moon, Bell, LogOut, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';
import { User } from '../types';
import { IffcoLogo } from './IffcoLogo';

interface HeaderProps {
  currentUser: User | null;
  onLogout: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onNavigateTab: (tab: any) => void;
  onClearData?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  onLogout,
  isDarkMode,
  onToggleTheme,
  onNavigateTab,
  onClearData,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, title: 'Nano Urea Plant Safety Circular Published', time: '10 mins ago', unread: true },
    { id: 2, title: 'August 2025 Payroll Disbursed', time: '2 hours ago', unread: true },
    { id: 3, title: 'New Employee Joined (Dr. Ramesh Patel)', time: 'Yesterday', unread: false },
  ];

  return (
    <header
      className={`h-16 px-6 border-b flex items-center justify-between transition-colors z-30 ${
        isDarkMode
          ? 'bg-[#0A1A12] border-emerald-900/40 text-slate-100'
          : 'bg-white border-emerald-100 text-slate-800 shadow-sm'
      }`}
    >
      {/* Left Logo and Unit Badge */}
      <div className="flex items-center gap-4">
        <IffcoLogo size="sm" isLightMode={!isDarkMode} />

        {/* IFFCO Plant/Unit Badge */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <span>Kalol R&D & Phulpur Unit</span>
        </div>

        {/* MERN Stack Active Badge */}
        <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>MERN Stack Online</span>
        </div>

        {/* Clear Data for Real Data Testing */}
        {onClearData && (
          <button
            onClick={onClearData}
            className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-medium transition-colors"
            title="Clear all sample entries to enter pure real data from scratch"
            id="clear-db-btn"
          >
            <span>Purge Seed Data</span>
          </button>
        )}
      </div>

      {/* Right Action Controls */}
      <div className="flex items-center gap-3.5">
        {/* Cooperative Notice Tag */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
          <span>In Service of Farmers Since 1967</span>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className={`p-2 rounded-xl transition-all ${
            isDarkMode
              ? 'hover:bg-emerald-900/30 text-emerald-300 hover:text-white'
              : 'hover:bg-emerald-50 text-emerald-700 hover:text-emerald-900'
          }`}
          title="Toggle Light/Dark Theme"
          id="theme-toggle-btn"
        >
          {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-2 rounded-xl relative transition-all ${
              isDarkMode
                ? 'hover:bg-emerald-900/30 text-emerald-300 hover:text-white'
                : 'hover:bg-emerald-50 text-emerald-700 hover:text-emerald-900'
            }`}
            title="Notifications & Circulars"
            id="notifications-btn"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          </button>

          {showNotifications && (
            <div
              className={`absolute right-0 mt-2 w-80 rounded-2xl shadow-2xl border py-2 z-50 transition-all ${
                isDarkMode
                  ? 'bg-[#0D261B] border-emerald-800/80 text-slate-200'
                  : 'bg-white border-emerald-200 text-slate-800 shadow-emerald-900/10'
              }`}
            >
              <div className="px-4 py-2 border-b border-emerald-800/40 flex justify-between items-center">
                <span className="font-bold text-xs uppercase tracking-wider text-emerald-400">
                  IFFCO Circulars & Alerts
                </span>
                <span className="text-[11px] text-amber-400 font-medium cursor-pointer hover:underline">
                  Mark all read
                </span>
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-emerald-800/20">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 hover:bg-emerald-800/20 text-xs transition-colors cursor-pointer"
                  >
                    <div className="flex justify-between font-semibold text-xs text-slate-200">
                      <span>{n.title}</span>
                      {n.unread && <span className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0 mt-1" />}
                    </div>
                    <span className="text-emerald-400/70 text-[10px] mt-1 block font-mono">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        {currentUser && (
          <div className="flex items-center gap-3 pl-3 border-l border-emerald-800/40">
            <div className="flex items-center gap-2.5">
              {currentUser.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-emerald-500/50 shadow-md"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-[#006633] text-white flex items-center justify-center font-bold text-sm shadow-md">
                  {currentUser.name.charAt(0)}
                </div>
              )}
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold leading-tight text-slate-100">{currentUser.name}</div>
                <div className="text-[10px] text-emerald-400 font-medium flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3 h-3 text-amber-400" />
                  {currentUser.role}
                </div>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors ml-1"
              title="Logout"
              id="logout-btn"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
