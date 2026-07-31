import React, { useState } from 'react';
import { Briefcase, Plus, Search, Edit3, Trash2, CheckSquare } from 'lucide-react';
import { Position } from '../types';

interface PositionsViewProps {
  positions: Position[];
  onAddPosition: () => void;
  onEditPosition: (pos: Position) => void;
  onDeletePosition: (posID: string) => void;
  isDarkMode: boolean;
}

export const PositionsView: React.FC<PositionsViewProps> = ({
  positions,
  onAddPosition,
  onEditPosition,
  onDeletePosition,
  isDarkMode,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPositions = positions.filter(
    (p) =>
      p.positionTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.deptName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-[#006633] text-amber-400 shadow-md">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-100">Job Positions & Cadres</h1>
            <p className="text-xs text-slate-400">Manage plant engineering, research scientists, agronomy officers, and managerial roles</p>
          </div>
        </div>

        <button
          onClick={onAddPosition}
          id="add-position-btn"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#006633] hover:bg-[#0B7A3E] text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-emerald-950/60 border border-emerald-400/30 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Add New Cadre Role</span>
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
            placeholder="Search roles or divisions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-200 placeholder-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            id="search-position-input"
          />
        </div>

        <div className="text-xs text-emerald-400 font-semibold">
          Active Positions: <span className="text-amber-400 font-bold">{filteredPositions.length}</span>
        </div>
      </div>

      {/* Positions Table */}
      <div className={`rounded-2xl border overflow-hidden ${
        isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className={`border-b text-[11px] font-bold uppercase tracking-wider ${
              isDarkMode ? 'bg-emerald-950/80 border-emerald-900/60 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}>
              <tr>
                <th className="py-3.5 px-4">Designation Title</th>
                <th className="py-3.5 px-4">Division</th>
                <th className="py-3.5 px-4">Role Description</th>
                <th className="py-3.5 px-4">Pay Scale Range</th>
                <th className="py-3.5 px-4">Eligibility Criteria</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-900/40 font-medium">
              {filteredPositions.map((pos) => (
                <tr key={pos.positionID} className="hover:bg-emerald-900/20 transition-colors">
                  <td className="py-3.5 px-4 text-slate-100 font-bold text-sm">{pos.positionTitle}</td>
                  <td className="py-3.5 px-4 text-emerald-300 font-semibold">{pos.deptName}</td>
                  <td className="py-3.5 px-4 text-emerald-200/90 max-w-xs leading-relaxed">{pos.description}</td>
                  <td className="py-3.5 px-4 font-bold text-amber-400 font-mono">
                    ₹{pos.salaryMin.toLocaleString()} - ₹{pos.salaryMax.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      <CheckSquare className="w-3.5 h-3.5 text-amber-400" />
                      {pos.requirementsCount} Requirements
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onEditPosition(pos)}
                        title="Edit Position"
                        className="p-1.5 rounded-lg text-amber-400 hover:text-amber-300 hover:bg-emerald-800/50 transition-colors"
                        id={`edit-position-${pos.positionID}`}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeletePosition(pos.positionID)}
                        title="Delete Position"
                        className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-900/30 transition-colors"
                        id={`delete-position-${pos.positionID}`}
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
