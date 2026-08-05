import React from 'react';
import { 
  LayoutDashboard, 
  Building2, 
  Briefcase, 
  Users, 
  CalendarCheck, 
  IndianRupee, 
  BarChart3,
  Award,
  Sprout
} from 'lucide-react';
import { NavigationTab } from '../types';

interface SidebarProps {
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  isDarkMode: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  isDarkMode,
}) => {
  const menuItems: { id: NavigationTab; label: string; icon: React.ReactNode; isNew?: boolean }[] = [
    { id: 'Dashboard', label: 'Dashboard Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'Departments', label: 'Plant Divisions', icon: <Building2 className="w-4 h-4" /> },
    { id: 'Positions', label: 'Job Positions', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'Employees', label: 'Staff Directory', icon: <Users className="w-4 h-4" /> },
    { id: 'Attendance', label: 'Shift Attendance', icon: <CalendarCheck className="w-4 h-4" /> },
    { id: 'Salary', label: 'Payroll & Allowances', icon: <IndianRupee className="w-4 h-4" /> },
    { id: 'Reports', label: 'Co-op Analytics', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <aside
      className={`w-64 flex-shrink-0 border-r flex flex-col justify-between transition-colors z-20 ${
        isDarkMode
          ? 'bg-[#06140D] border-emerald-900/40 text-slate-300'
          : 'bg-[#0B2317] border-emerald-900 text-slate-200 shadow-xl'
      }`}
    >
      <div>
        {/* Navigation Section */}
        <div className="p-4 border-b border-emerald-900/40">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-500/80 px-3 py-1">
            Cooperative Portal Navigation
          </p>
        </div>

        {/* Navigation Menu Links */}
        <nav className="p-3 space-y-1.5 mt-1">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                id={`nav-tab-${item.id.toLowerCase()}`}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-[#006633] to-[#0B7A3E] text-white shadow-lg shadow-emerald-950/60 border border-emerald-400/30'
                    : 'text-emerald-200/70 hover:text-white hover:bg-emerald-900/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-amber-400' : 'text-emerald-400/80 group-hover:text-amber-400 transition-colors'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.isNew && !isActive && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    PDF
                  </span>
                )}
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-sm shadow-amber-400/50" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info Badge */}
      <div className="p-4 m-3 rounded-2xl bg-gradient-to-b from-emerald-950/80 to-[#03130A] border border-emerald-800/40 text-xs space-y-2">
        <div className="flex items-center gap-2 text-amber-400 font-bold">
          <Sprout className="w-4 h-4 text-emerald-400" />
          <span className="tracking-wide">IFFCO Innovation</span>
        </div>
        <p className="text-[11px] text-emerald-200/70 leading-relaxed">
          Pioneering Liquid Nano Urea & Nano DAP for sustainable Indian agriculture.
        </p>
        <div className="pt-2 border-t border-emerald-900/60 flex items-center justify-between text-[10px] text-emerald-400 font-mono">
          <span>ISO 9001 Certified</span>
          <Award className="w-3.5 h-3.5 text-amber-400" />
        </div>
      </div>
    </aside>
  );
};
