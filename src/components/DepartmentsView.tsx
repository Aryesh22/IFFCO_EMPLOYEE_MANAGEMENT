import React, { useState } from 'react';
import { Building2, Plus, Search, Edit3, Trash2, Users, Sprout } from 'lucide-react';
import { Department } from '../types';

interface DepartmentsViewProps {
  departments: Department[];
  onAddDepartment: () => void;
  onEditDepartment: (dept: Department) => void;
  onDeleteDepartment: (deptID: string) => void;
  isDarkMode: boolean;
}

export const DepartmentsView: React.FC<DepartmentsViewProps> = ({
  departments,
  onAddDepartment,
  onEditDepartment,
  onDeleteDepartment,
  isDarkMode,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDepts = departments.filter(
    (d) =>
      d.deptName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-[#006633] text-amber-400 shadow-md">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-100">Cooperative Plant Divisions</h1>
            <p className="text-xs text-slate-400">Manage plant divisions, Nano Technology centers, and administrative departments</p>
          </div>
        </div>

        <button
          onClick={onAddDepartment}
          id="add-dept-btn"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#006633] hover:bg-[#0B7A3E] text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-emerald-950/60 border border-emerald-400/30 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Add New Division</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className={`p-4 rounded-2xl border flex items-center justify-between gap-4 ${
        isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
      }`}>
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-3 text-emerald-500" />
          <input
            type="text"
            placeholder="Search divisions or units..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-200 placeholder-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            id="search-dept-input"
          />
        </div>

        <div className="text-xs text-emerald-400 font-semibold">
          Total Divisions: <span className="text-amber-400 font-bold">{filteredDepts.length}</span>
        </div>
      </div>

      {/* Departments Table */}
      <div className={`rounded-2xl border overflow-hidden ${
        isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className={`border-b text-[11px] font-bold uppercase tracking-wider ${
              isDarkMode ? 'bg-emerald-950/80 border-emerald-900/60 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}>
              <tr>
                <th className="py-3.5 px-4">Division Code</th>
                <th className="py-3.5 px-4">Plant Division Name</th>
                <th className="py-3.5 px-4">Operational Scope & Description</th>
                <th className="py-3.5 px-4">Active Headcount</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-900/40 font-medium">
              {filteredDepts.map((dept) => (
                <tr key={dept.deptID} className="hover:bg-emerald-900/20 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-amber-400 font-mono">{dept.code}</td>
                  <td className="py-3.5 px-4 text-slate-100 font-bold">{dept.deptName}</td>
                  <td className="py-3.5 px-4 text-emerald-200 max-w-md leading-relaxed">{dept.description}</td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      {dept.employeeCount} Officers
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onEditDepartment(dept)}
                        title="Edit Division"
                        className="p-1.5 rounded-lg text-amber-400 hover:text-amber-300 hover:bg-emerald-800/50 transition-colors"
                        id={`edit-dept-${dept.deptID}`}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteDepartment(dept.deptID)}
                        title="Delete Division"
                        className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-900/30 transition-colors"
                        id={`delete-dept-${dept.deptID}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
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
