import React from 'react';
import { 
  Users, 
  Building2, 
  IndianRupee, 
  CalendarCheck, 
  TrendingUp, 
  UserPlus, 
  Clock, 
  CreditCard, 
  FolderPlus,
  CheckCircle2,
  Sprout,
  ShieldAlert,
  Award,
  Clock3
} from 'lucide-react';
import { Department, Employee, ActivityItem, NavigationTab } from '../types';

interface DashboardViewProps {
  employees: Employee[];
  departments: Department[];
  activities: ActivityItem[];
  onNavigateTab: (tab: NavigationTab) => void;
  onOpenAddEmployee: () => void;
  onOpenMarkAttendance: () => void;
  onOpenProcessSalary: () => void;
  onOpenAddDepartment: () => void;
  isDarkMode: boolean;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  employees,
  departments,
  activities,
  onNavigateTab,
  onOpenAddEmployee,
  onOpenMarkAttendance,
  onOpenProcessSalary,
  onOpenAddDepartment,
  isDarkMode,
}) => {
  // Calculate dynamic stats
  const totalEmployees = employees.length;
  const totalDepartments = departments.length;
  
  // Calculate total monthly payroll in Lakhs (L)
  const totalPayroll = employees.reduce(
    (sum, emp) => sum + (emp.basicPay + emp.allowances - emp.deductions),
    0
  );
  const payrollInLakhs = (totalPayroll / 100000).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Welcome Banner with IFFCO Forest Green & Wheat Gold Aesthetics */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-[#004D26] via-[#006633] to-[#0A4724] text-white shadow-2xl relative overflow-hidden border border-emerald-500/30">
        {/* Subtle background crop pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Sprout className="w-3.5 h-3.5" />
              <span>COOPERATIVE EMPLOYEE MANAGEMENT SYSTEM</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight">
              Welcome back, HR Manager!
            </h1>
            <p className="text-emerald-100/80 text-xs md:text-sm max-w-xl leading-relaxed">
              Managing workforce operations across Kalol, Phulpur, Kandla, Paradeep Units, and Corporate HQ Saket.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-emerald-950/60 backdrop-blur border border-emerald-400/30 p-3.5 rounded-2xl text-center min-w-[120px]">
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider block">Plant Units</span>
              <span className="text-xl font-extrabold text-amber-400">6 Active</span>
            </div>
            <div className="bg-emerald-950/60 backdrop-blur border border-emerald-400/30 p-3.5 rounded-2xl text-center min-w-[120px]">
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider block">Staff Count</span>
              <span className="text-xl font-extrabold text-white">{totalEmployees} Officers</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Primary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Employees */}
        <div 
          onClick={() => onNavigateTab('Employees')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer hover:scale-[1.02] ${
            isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60 hover:border-emerald-500/50' : 'bg-white border-emerald-200 shadow-sm hover:border-emerald-400'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-emerald-500 tracking-wider">Total Staff</p>
              <h2 className="text-3xl font-black text-slate-100 mt-1">{totalEmployees}</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#006633]/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Active Permanent & Contractual Staff</span>
          </div>
        </div>

        {/* Divisions / Departments */}
        <div 
          onClick={() => onNavigateTab('Departments')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer hover:scale-[1.02] ${
            isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60 hover:border-emerald-500/50' : 'bg-white border-emerald-200 shadow-sm hover:border-emerald-400'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-emerald-500 tracking-wider">Divisions</p>
              <h2 className="text-3xl font-black text-slate-100 mt-1">{totalDepartments}</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-amber-400 font-semibold">
            <Award className="w-3.5 h-3.5" />
            <span>Includes Nano Tech & Plants</span>
          </div>
        </div>

        {/* Monthly Payroll */}
        <div 
          onClick={() => onNavigateTab('Salary')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer hover:scale-[1.02] ${
            isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60 hover:border-emerald-500/50' : 'bg-white border-emerald-200 shadow-sm hover:border-emerald-400'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-emerald-500 tracking-wider">Monthly Payroll</p>
              <h2 className="text-3xl font-black text-slate-100 mt-1">₹{payrollInLakhs}L</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center">
              <IndianRupee className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>DA, HRA & EPF Disbursed</span>
          </div>
        </div>

        {/* Attendance Rate */}
        <div 
          onClick={() => onNavigateTab('Attendance')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer hover:scale-[1.02] ${
            isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60 hover:border-emerald-500/50' : 'bg-white border-emerald-200 shadow-sm hover:border-emerald-400'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-emerald-500 tracking-wider">Shift Attendance</p>
              <h2 className="text-3xl font-black text-slate-100 mt-1">96.8%</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center justify-center">
              <CalendarCheck className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-teal-400 font-semibold">
            <Clock className="w-3.5 h-3.5" />
            <span>Biometric Shift Logs</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Activities & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities (2/3 width) */}
        <div className={`lg:col-span-2 p-6 rounded-2xl border ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-emerald-900/40">
            <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
              <Clock3 className="w-5 h-5 text-amber-400" />
              <span>Recent Cooperative Activities</span>
            </h3>
            <button 
              onClick={() => onNavigateTab('Reports')}
              className="text-xs text-amber-400 hover:underline font-bold"
            >
              View All Logs
            </button>
          </div>

          <div className="space-y-3.5">
            {activities.map((act) => (
              <div 
                key={act.id} 
                className={`flex items-start gap-3.5 p-3.5 rounded-xl border transition-colors ${
                  isDarkMode 
                    ? 'bg-emerald-950/40 border-emerald-900/40 hover:bg-emerald-900/30' 
                    : 'bg-emerald-50/50 border-emerald-100 hover:bg-emerald-50'
                }`}
              >
                <div className="mt-0.5 p-2 rounded-xl bg-[#006633] text-amber-400 shadow-sm">
                  {act.type === 'Employee Added' && <UserPlus className="w-4 h-4" />}
                  {act.type === 'Salary Processed' && <CreditCard className="w-4 h-4" />}
                  {act.type === 'Department Updated' && <Building2 className="w-4 h-4" />}
                  {act.type === 'Attendance Marked' && <CheckCircle2 className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-100">{act.title}</p>
                  <p className="text-xs text-slate-300 mt-0.5">{act.description}</p>
                  <p className="text-[10px] text-emerald-400/80 font-mono mt-1 flex items-center gap-1">
                    <Clock3 className="w-3 h-3 text-amber-400" />
                    {act.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions (1/3 width) */}
        <div className={`p-6 rounded-2xl border ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
        }`}>
          <h3 className="font-bold text-slate-100 text-base pb-4 mb-4 border-b border-emerald-900/40 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-emerald-400" />
            <span>Quick HR Actions</span>
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onOpenAddEmployee}
              id="quick-add-employee"
              className="p-4 rounded-xl bg-emerald-950/80 hover:bg-[#006633] border border-emerald-800 text-slate-200 flex flex-col items-center justify-center gap-2 transition-all group cursor-pointer shadow-sm hover:shadow-emerald-900/50"
            >
              <UserPlus className="w-6 h-6 text-emerald-400 group-hover:text-amber-400 transition-colors" />
              <span className="text-xs font-bold">Add Staff</span>
            </button>

            <button
              onClick={onOpenMarkAttendance}
              id="quick-mark-attendance"
              className="p-4 rounded-xl bg-emerald-950/80 hover:bg-[#006633] border border-emerald-800 text-slate-200 flex flex-col items-center justify-center gap-2 transition-all group cursor-pointer shadow-sm hover:shadow-emerald-900/50"
            >
              <Clock className="w-6 h-6 text-emerald-400 group-hover:text-amber-400 transition-colors" />
              <span className="text-xs font-bold">Shift Attendance</span>
            </button>

            <button
              onClick={onOpenProcessSalary}
              id="quick-process-salary"
              className="p-4 rounded-xl bg-emerald-950/80 hover:bg-[#006633] border border-emerald-800 text-slate-200 flex flex-col items-center justify-center gap-2 transition-all group cursor-pointer shadow-sm hover:shadow-emerald-900/50"
            >
              <CreditCard className="w-6 h-6 text-amber-400 group-hover:text-white transition-colors" />
              <span className="text-xs font-bold">Process Payroll</span>
            </button>

            <button
              onClick={onOpenAddDepartment}
              id="quick-add-department"
              className="p-4 rounded-xl bg-emerald-950/80 hover:bg-[#006633] border border-emerald-800 text-slate-200 flex flex-col items-center justify-center gap-2 transition-all group cursor-pointer shadow-sm hover:shadow-emerald-900/50"
            >
              <FolderPlus className="w-6 h-6 text-teal-400 group-hover:text-white transition-colors" />
              <span className="text-xs font-bold">Add Division</span>
            </button>
          </div>

          {/* IFFCO Plant Safety Bar */}
          <div className="mt-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-amber-400">
              <ShieldAlert className="w-4 h-4" />
              <span>Plant Safety & Standard</span>
            </div>
            <p className="text-[11px] leading-relaxed text-amber-200/80">
              Zero-Accident Safety Compliance active across all Ammonia & Urea synthesis plants.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
