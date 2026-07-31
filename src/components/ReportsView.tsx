import React from 'react';
import { 
  BarChart3, 
  PieChart, 
  Download, 
  Building2, 
  FileSpreadsheet,
  GitBranch,
  Database,
  Sprout
} from 'lucide-react';
import { Employee, Department, AttendanceRecord, SalaryRecord } from '../types';

interface ReportsViewProps {
  employees: Employee[];
  departments: Department[];
  attendanceRecords: AttendanceRecord[];
  salaries: SalaryRecord[];
  isDarkMode: boolean;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  employees,
  departments,
  attendanceRecords,
  salaries,
  isDarkMode,
}) => {
  // Department employee counts
  const deptCounts = departments.map((d) => ({
    name: d.deptName,
    code: d.code,
    count: employees.filter((e) => e.deptName === d.deptName).length,
  }));

  // Attendance breakdown
  const totalAtt = attendanceRecords.length || 1;
  const presentPct = Math.round((attendanceRecords.filter((a) => a.status === 'Present').length / totalAtt) * 100);
  const latePct = Math.round((attendanceRecords.filter((a) => a.status === 'Late').length / totalAtt) * 100);
  const leavePct = Math.round((attendanceRecords.filter((a) => a.status === 'Leave').length / totalAtt) * 100);
  const absentPct = Math.round((attendanceRecords.filter((a) => a.status === 'Absent').length / totalAtt) * 100);

  const exportFullReport = () => {
    alert('IFFCO EMS Full Cooperative Analytics & HR Report exported successfully.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-[#006633] text-amber-400 shadow-md">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-100">Cooperative Analytics & Reports</h1>
            <p className="text-xs text-slate-400">Headcount distribution, plant attendance metrics, and system schema architecture</p>
          </div>
        </div>

        <button
          onClick={exportFullReport}
          id="export-full-report-btn"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#006633] hover:bg-[#0B7A3E] text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-emerald-950/60 border border-emerald-400/30 cursor-pointer"
        >
          <Download className="w-4 h-4 text-amber-400" />
          <span>Export Summary Report</span>
        </button>
      </div>

      {/* Grid of Analytical Visualizers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Distribution Bar Progress */}
        <div className={`p-6 rounded-2xl border ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-emerald-900/40">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-slate-100 text-base">Plant Division Headcount</h3>
            </div>
            <span className="text-xs text-emerald-400 font-semibold">Distribution</span>
          </div>

          <div className="space-y-4">
            {deptCounts.map((dept) => {
              const pct = employees.length > 0 ? Math.round((dept.count / employees.length) * 100) : 0;
              return (
                <div key={dept.code} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-200">{dept.name} ({dept.code})</span>
                    <span className="text-amber-400 font-bold">{dept.count} officers ({pct}%)</span>
                  </div>
                  <div className="w-full bg-emerald-950 h-2.5 rounded-full overflow-hidden border border-emerald-800/40">
                    <div
                      className="bg-gradient-to-r from-[#006633] via-[#0B7A3E] to-amber-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(pct, 6)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Attendance Breakdown */}
        <div className={`p-6 rounded-2xl border ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-emerald-900/40">
            <div className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-slate-100 text-base">Plant Shift Attendance Breakdown</h3>
            </div>
            <span className="text-xs text-amber-400 font-semibold">Aug 2025</span>
          </div>

          <div className="grid grid-cols-2 gap-4 my-2">
            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/60">
              <p className="text-xs text-emerald-400 font-bold">Present Rate</p>
              <p className="text-2xl font-black text-emerald-300 mt-1">{presentPct}%</p>
              <div className="w-full bg-emerald-900/50 h-1.5 rounded-full mt-2">
                <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${presentPct}%` }} />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/60">
              <p className="text-xs text-amber-400 font-bold">Late Arrivals</p>
              <p className="text-2xl font-black text-amber-400 mt-1">{latePct}%</p>
              <div className="w-full bg-emerald-900/50 h-1.5 rounded-full mt-2">
                <div className="bg-amber-400 h-full rounded-full" style={{ width: `${latePct}%` }} />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/60">
              <p className="text-xs text-teal-400 font-bold">Approved Leave</p>
              <p className="text-2xl font-black text-teal-300 mt-1">{leavePct}%</p>
              <div className="w-full bg-emerald-900/50 h-1.5 rounded-full mt-2">
                <div className="bg-teal-400 h-full rounded-full" style={{ width: `${leavePct}%` }} />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/60">
              <p className="text-xs text-rose-400 font-bold">Absent Rate</p>
              <p className="text-2xl font-black text-rose-400 mt-1">{absentPct}%</p>
              <div className="w-full bg-emerald-900/50 h-1.5 rounded-full mt-2">
                <div className="bg-rose-400 h-full rounded-full" style={{ width: `${absentPct}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System ER Diagram & Flowchart Reference */}
      <div className={`p-6 rounded-2xl border ${
        isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-2 pb-4 mb-4 border-b border-emerald-900/40">
          <Database className="w-5 h-5 text-amber-400" />
          <h3 className="font-bold text-slate-100 text-base">IFFCO EMS Entity Relationship (ER) & System Architecture</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-800/60 space-y-3">
            <h4 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-amber-400" />
              ER Schema Mapping
            </h4>
            <ul className="text-xs text-emerald-200/90 space-y-2 list-disc list-inside leading-relaxed">
              <li><strong className="text-amber-300">Department:</strong> (DeptID, DeptName, Code) &rarr; 1-to-Many &rarr; Position</li>
              <li><strong className="text-amber-300">Department:</strong> (DeptID) &rarr; 1-to-Many &rarr; Employee</li>
              <li><strong className="text-amber-300">Position:</strong> (PositionID, Title, PayScale) &rarr; 1-to-Many &rarr; Employee</li>
              <li><strong className="text-amber-300">Employee:</strong> (EmpID, Name, DOB, Address, DeptID, PositionID, BasicPay) &rarr; 1-to-Many &rarr; Attendance & Salary</li>
              <li><strong className="text-amber-300">Employee:</strong> &rarr; 1-to-1 &rarr; User (UserID, Username, Role, EmpID)</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-800/60 space-y-3">
            <h4 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              Navigation Flow
            </h4>
            <div className="text-xs text-emerald-200/90 space-y-1.5 leading-relaxed">
              <p className="font-bold text-amber-300">Login SSO &rarr; Dashboard Overview</p>
              <p className="text-emerald-300/80 pl-4 border-l-2 border-emerald-500/50">
                &bull; Plant Divisions &rarr; View Officers & Cadres<br />
                &bull; Job Positions & Cadres<br />
                &bull; Staff Directory &rarr; Officer Profile & View/Edit<br />
                &bull; Shift Attendance & Shift Biometric Logs<br />
                &bull; Payroll & Allowances &rarr; View Official Payslip<br />
                &bull; Co-op Analytics & Reports
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
