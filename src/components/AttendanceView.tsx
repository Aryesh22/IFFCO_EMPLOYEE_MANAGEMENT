import React, { useState } from 'react';
import { 
  CalendarCheck, 
  Download, 
  Plus, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Info,
  Calendar as CalendarIcon,
  Search,
  Sprout
} from 'lucide-react';
import { AttendanceRecord } from '../types';

interface AttendanceViewProps {
  attendanceRecords: AttendanceRecord[];
  onOpenMarkAttendance: () => void;
  isDarkMode: boolean;
}

export const AttendanceView: React.FC<AttendanceViewProps> = ({
  attendanceRecords,
  onOpenMarkAttendance,
  isDarkMode,
}) => {
  const [selectedMonth, setSelectedMonth] = useState('August 2025');
  const [selectedView, setSelectedView] = useState('Monthly');
  const [searchEmployee, setSearchEmployee] = useState('');

  // Calculate summary counts
  const totalCount = attendanceRecords.length;
  const presentCount = attendanceRecords.filter((a) => a.status === 'Present').length;
  const absentCount = attendanceRecords.filter((a) => a.status === 'Absent').length;
  const lateCount = attendanceRecords.filter((a) => a.status === 'Late').length;
  const leaveCount = attendanceRecords.filter((a) => a.status === 'Leave').length;

  const filteredRecords = attendanceRecords.filter((rec) => {
    const matchesSearch =
      rec.empName.toLowerCase().includes(searchEmployee.toLowerCase()) ||
      rec.deptName.toLowerCase().includes(searchEmployee.toLowerCase()) ||
      rec.empID.toLowerCase().includes(searchEmployee.toLowerCase());
    return matchesSearch;
  });

  const exportCSV = () => {
    const headers = ['IFFCO ID', 'Employee', 'Plant Division', 'Date', 'Status', 'Check In', 'Check Out', 'Hours', 'Shift Notes'];
    const rows = filteredRecords.map((r) => [
      r.empID,
      r.empName,
      r.deptName,
      r.date,
      r.status,
      r.checkIn,
      r.checkOut,
      r.hours,
      r.notes,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `IFFCO_Plant_Attendance_${selectedMonth.replace(' ', '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-[#006633] text-amber-400 shadow-md">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-100">Shift & Biometric Attendance</h1>
            <p className="text-xs text-slate-400">Track plant shift attendance and biometric check-ins across units</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMarkAttendance}
            id="mark-attendance-btn"
            className="flex items-center gap-2 px-4 py-2.5 bg-[#006633] hover:bg-[#0B7A3E] text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-emerald-950/60 border border-emerald-400/30 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Mark Daily Attendance</span>
          </button>

          <button
            onClick={exportCSV}
            id="export-attendance-btn"
            className="flex items-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-amber-950/60 border border-amber-400/30 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Stat Summary Row Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {/* Total */}
        <div className={`p-4 rounded-2xl border flex items-center justify-between ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200'
        }`}>
          <div>
            <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Total Shift Logs</p>
            <h3 className="text-2xl font-black text-slate-100 mt-0.5">{totalCount}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center justify-center">
            <CalendarIcon className="w-5 h-5" />
          </div>
        </div>

        {/* Present */}
        <div className={`p-4 rounded-2xl border flex items-center justify-between ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200'
        }`}>
          <div>
            <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Present</p>
            <h3 className="text-2xl font-black text-emerald-300 mt-0.5">{presentCount}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        {/* Absent */}
        <div className={`p-4 rounded-2xl border flex items-center justify-between ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200'
        }`}>
          <div>
            <p className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">Absent</p>
            <h3 className="text-2xl font-black text-rose-400 mt-0.5">{absentCount}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">
            <XCircle className="w-5 h-5" />
          </div>
        </div>

        {/* Late */}
        <div className={`p-4 rounded-2xl border flex items-center justify-between ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200'
        }`}>
          <div>
            <p className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Late Shift</p>
            <h3 className="text-2xl font-black text-amber-400 mt-0.5">{lateCount}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Leave */}
        <div className={`p-4 rounded-2xl border flex items-center justify-between ${
          isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200'
        }`}>
          <div>
            <p className="text-[10px] font-bold text-teal-400 uppercase tracking-wider">Approved Leave</p>
            <h3 className="text-2xl font-black text-teal-300 mt-0.5">{leaveCount}</h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center justify-center">
            <Info className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* View controls */}
      <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
        isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
      }`}>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <span className="text-xs text-emerald-400 font-semibold">View:</span>
            <select
              value={selectedView}
              onChange={(e) => setSelectedView(e.target.value)}
              className="bg-emerald-950/40 border border-emerald-800 rounded-xl py-1.5 px-3 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Monthly">Monthly</option>
              <option value="Daily">Daily Shift</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-emerald-400 font-semibold">Month:</span>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-emerald-950/40 border border-emerald-800 rounded-xl py-1.5 px-3 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="August 2025">August 2025</option>
              <option value="July 2025">July 2025</option>
              <option value="June 2025">June 2025</option>
            </select>
          </div>

          <div className="relative flex-1 sm:w-48 ml-2">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-emerald-500" />
            <input
              type="text"
              placeholder="Search staff or unit..."
              value={searchEmployee}
              onChange={(e) => setSearchEmployee(e.target.value)}
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-1.5 pl-8 pr-3 text-xs text-slate-200 placeholder-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="text-xs text-emerald-400 font-semibold">
          Showing <span className="text-amber-400 font-bold">{filteredRecords.length}</span> shift logs
        </div>
      </div>

      {/* Attendance Table */}
      <div className={`rounded-2xl border overflow-hidden ${
        isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className={`border-b text-[11px] font-bold uppercase tracking-wider ${
              isDarkMode ? 'bg-emerald-950/80 border-emerald-900/60 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}>
              <tr>
                <th className="py-3.5 px-4">Officer / Staff</th>
                <th className="py-3.5 px-4">Plant Division</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Shift Status</th>
                <th className="py-3.5 px-4">Check In</th>
                <th className="py-3.5 px-4">Check Out</th>
                <th className="py-3.5 px-4">Total Hours</th>
                <th className="py-3.5 px-4">Unit Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-900/40 font-medium">
              {filteredRecords.map((record) => (
                <tr key={record.attendanceID} className="hover:bg-emerald-900/20 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-100">{record.empName}</div>
                    <div className="text-[10px] text-amber-400 font-mono">{record.empID}</div>
                  </td>
                  <td className="py-3.5 px-4 text-emerald-200">{record.deptName}</td>
                  <td className="py-3.5 px-4 text-slate-300">{record.date}</td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      record.status === 'Present'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : record.status === 'Late'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : record.status === 'Leave'
                        ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    }`}>
                      {record.status === 'Present' && <CheckCircle2 className="w-3 h-3" />}
                      {record.status === 'Late' && <Clock className="w-3 h-3" />}
                      {record.status === 'Leave' && <Info className="w-3 h-3" />}
                      {record.status === 'Absent' && <XCircle className="w-3 h-3" />}
                      {record.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300 font-mono">{record.checkIn}</td>
                  <td className="py-3.5 px-4 text-slate-300 font-mono">{record.checkOut}</td>
                  <td className="py-3.5 px-4 text-amber-400 font-semibold">{record.hours}</td>
                  <td className="py-3.5 px-4 text-emerald-300/80 italic">{record.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
