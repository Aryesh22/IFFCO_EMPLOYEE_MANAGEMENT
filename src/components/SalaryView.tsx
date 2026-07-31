import React, { useState } from 'react';
import { IndianRupee, CreditCard, Search, FileText, CheckCircle2, Clock, Sprout } from 'lucide-react';
import { SalaryRecord } from '../types';

interface SalaryViewProps {
  salaries: SalaryRecord[];
  onProcessPayroll: () => void;
  onViewPayslip: (salary: SalaryRecord) => void;
  isDarkMode: boolean;
}

export const SalaryView: React.FC<SalaryViewProps> = ({
  salaries,
  onProcessPayroll,
  onViewPayslip,
  isDarkMode,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('August 2025');

  const filteredSalaries = salaries.filter((sal) => {
    const matchesSearch =
      sal.empName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sal.deptName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sal.empID.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMonth = selectedMonth === 'All Months' || sal.month === selectedMonth;
    return matchesSearch && matchesMonth;
  });

  // Dynamic calculations
  const totalBasic = filteredSalaries.reduce((sum, s) => sum + s.basicPay, 0);
  const totalAllowances = filteredSalaries.reduce((sum, s) => sum + s.allowances, 0);
  const totalDeductions = filteredSalaries.reduce((sum, s) => sum + s.deductions, 0);
  const totalNet = filteredSalaries.reduce((sum, s) => sum + s.netPay, 0);

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-[#006633] text-amber-400 shadow-md">
            <IndianRupee className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-100">Cooperative Payroll & Allowances</h1>
            <p className="text-xs text-slate-400">Track basic pay, Dearness Allowance (DA), EPF deductions, and net monthly disbursement</p>
          </div>
        </div>

        <button
          onClick={onProcessPayroll}
          id="process-payroll-btn"
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-amber-950/60 border border-amber-400/30 cursor-pointer"
        >
          <CreditCard className="w-4 h-4" />
          <span>Process Monthly Payroll</span>
        </button>
      </div>

      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`p-4 rounded-2xl border ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200'
        }`}>
          <p className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">Total Basic Pay</p>
          <h3 className="text-2xl font-black text-slate-100 mt-1">₹{totalBasic.toLocaleString()}</h3>
        </div>

        <div className={`p-4 rounded-2xl border ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200'
        }`}>
          <p className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">DA & Allowances</p>
          <h3 className="text-2xl font-black text-emerald-300 mt-1">+₹{totalAllowances.toLocaleString()}</h3>
        </div>

        <div className={`p-4 rounded-2xl border ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200'
        }`}>
          <p className="text-[11px] font-bold text-rose-400 uppercase tracking-wider">EPF & Deductions</p>
          <h3 className="text-2xl font-black text-rose-400 mt-1">-₹{totalDeductions.toLocaleString()}</h3>
        </div>

        <div className={`p-4 rounded-2xl border ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200'
        }`}>
          <p className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">Net Monthly Disbursed</p>
          <h3 className="text-2xl font-black text-amber-400 mt-1">₹{totalNet.toLocaleString()}</h3>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
        isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-3 text-emerald-500" />
            <input
              type="text"
              placeholder="Search employee or division..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-200 placeholder-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              id="search-salary-input"
            />
          </div>

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="August 2025">August 2025</option>
            <option value="July 2025">July 2025</option>
            <option value="All Months">All Months</option>
          </select>
        </div>

        <div className="text-xs text-emerald-400 font-semibold">
          Payroll Records: <span className="text-amber-400 font-bold">{filteredSalaries.length}</span>
        </div>
      </div>

      {/* Salary Table */}
      <div className={`rounded-2xl border overflow-hidden ${
        isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className={`border-b text-[11px] font-bold uppercase tracking-wider ${
              isDarkMode ? 'bg-emerald-950/80 border-emerald-900/60 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}>
              <tr>
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Division</th>
                <th className="py-3.5 px-4">Month</th>
                <th className="py-3.5 px-4">Basic Pay</th>
                <th className="py-3.5 px-4">Allowances</th>
                <th className="py-3.5 px-4">Deductions</th>
                <th className="py-3.5 px-4">Net Payable</th>
                <th className="py-3.5 px-4">Disbursement</th>
                <th className="py-3.5 px-4 text-right">Official Payslip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-900/40 font-medium">
              {filteredSalaries.map((sal) => (
                <tr key={sal.salaryID} className="hover:bg-emerald-900/20 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-100">{sal.empName}</td>
                  <td className="py-3.5 px-4 text-emerald-300">{sal.deptName}</td>
                  <td className="py-3.5 px-4 text-slate-300">{sal.month}</td>
                  <td className="py-3.5 px-4 text-slate-200 font-mono">₹{sal.basicPay.toLocaleString()}</td>
                  <td className="py-3.5 px-4 text-emerald-300 font-mono">+₹{sal.allowances.toLocaleString()}</td>
                  <td className="py-3.5 px-4 text-rose-400 font-mono">-₹{sal.deductions.toLocaleString()}</td>
                  <td className="py-3.5 px-4 text-amber-400 font-black text-sm font-mono">₹{sal.netPay.toLocaleString()}</td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      sal.status === 'Paid'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    }`}>
                      {sal.status === 'Paid' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {sal.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => onViewPayslip(sal)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#006633] hover:bg-[#0B7A3E] text-amber-300 hover:text-amber-200 rounded-lg text-xs font-bold border border-emerald-400/30 transition-colors cursor-pointer shadow-sm"
                      id={`view-payslip-${sal.salaryID}`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View Payslip</span>
                    </button>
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
