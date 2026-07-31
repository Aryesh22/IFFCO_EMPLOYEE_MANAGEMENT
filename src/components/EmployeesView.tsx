import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Eye, 
  Edit3, 
  Trash2, 
  Mail, 
  Phone,
  Sprout,
  MapPin
} from 'lucide-react';
import { Employee, Department } from '../types';

interface EmployeesViewProps {
  employees: Employee[];
  departments: Department[];
  onAddEmployee: () => void;
  onEditEmployee: (emp: Employee) => void;
  onDeleteEmployee: (empID: string) => void;
  onViewProfile: (emp: Employee) => void;
  isDarkMode: boolean;
}

export const EmployeesView: React.FC<EmployeesViewProps> = ({
  employees,
  departments,
  onAddEmployee,
  onEditEmployee,
  onDeleteEmployee,
  onViewProfile,
  isDarkMode,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All Divisions');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.empID.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.positionName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.address.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept =
      selectedDepartment === 'All Divisions' || emp.deptName === selectedDepartment;

    const matchesStatus =
      selectedStatus === 'All Status' || emp.status === selectedStatus;

    return matchesSearch && matchesDept && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-[#006633] text-amber-400 shadow-md">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-100">Cooperative Staff Directory</h1>
            <p className="text-xs text-slate-400">Manage officer records, plant assignments, and employee details</p>
          </div>
        </div>

        <button
          onClick={onAddEmployee}
          id="add-employee-btn"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#006633] hover:bg-[#0B7A3E] text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-emerald-950/60 border border-emerald-400/30 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Add New Employee</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className={`p-4 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-4 ${
        isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
      }`}>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto flex-1">
          {/* Search box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-3 text-emerald-500" />
            <input
              type="text"
              placeholder="Search by name, ID, plant..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-200 placeholder-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              id="search-employees-input"
            />
          </div>

          {/* Division Filter */}
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="w-full sm:w-56 bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            id="dept-filter-dropdown"
          >
            <option value="All Divisions">All Divisions</option>
            {departments.map((d) => (
              <option key={d.deptID} value={d.deptName}>
                {d.deptName}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full sm:w-40 bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            id="status-filter-dropdown"
          >
            <option value="All Status">All Status</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {/* Count badge */}
        <div className="text-xs text-emerald-400 font-semibold whitespace-nowrap">
          Active Staff: <span className="text-amber-400 font-bold">{filteredEmployees.length}</span> records
        </div>
      </div>

      {/* Employees Table */}
      <div className={`rounded-2xl border overflow-hidden ${
        isDarkMode ? 'bg-[#0B1E15] border-emerald-900/60' : 'bg-white border-emerald-200 shadow-sm'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className={`border-b text-[11px] font-bold uppercase tracking-wider ${
              isDarkMode ? 'bg-emerald-950/80 border-emerald-900/60 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}>
              <tr>
                <th className="py-3.5 px-4">IFFCO ID</th>
                <th className="py-3.5 px-4">Employee Name</th>
                <th className="py-3.5 px-4">Division</th>
                <th className="py-3.5 px-4">Designation</th>
                <th className="py-3.5 px-4">Contact Info</th>
                <th className="py-3.5 px-4">Join Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-900/40 font-medium">
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-emerald-400/70 text-sm">
                    No employees found matching the filters.
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => (
                  <tr 
                    key={emp.empID} 
                    className="hover:bg-emerald-900/20 transition-colors"
                  >
                    <td className="py-3.5 px-4 text-amber-400 font-bold font-mono">{emp.empID}</td>
                    <td className="py-3.5 px-4 text-slate-100 font-bold">
                      {emp.name}
                      <span className="block text-[10px] text-emerald-400/70 font-normal flex items-center gap-1 mt-0.5">
                        <MapPin className="w-2.5 h-2.5 text-amber-400" />
                        {emp.address.split(',')[1] || emp.address}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-emerald-200">{emp.deptName}</td>
                    <td className="py-3.5 px-4 text-slate-300 font-semibold">{emp.positionName}</td>
                    <td className="py-3.5 px-4">
                      <div className="space-y-0.5 text-[11px]">
                        <div className="flex items-center gap-1 text-slate-300">
                          <Mail className="w-3 h-3 text-emerald-500" />
                          <span>{emp.email}</span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-400">
                          <Phone className="w-3 h-3 text-amber-500" />
                          <span>{emp.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">{emp.joinDate}</td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        emp.status === 'Active' 
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                          : emp.status === 'On Leave'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      }`}>
                        {emp.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onViewProfile(emp)}
                          title="View Officer Profile"
                          className="p-1.5 rounded-lg text-emerald-400 hover:text-white hover:bg-emerald-800/50 transition-colors"
                          id={`view-profile-${emp.empID}`}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onEditEmployee(emp)}
                          title="Edit Record"
                          className="p-1.5 rounded-lg text-amber-400 hover:text-amber-300 hover:bg-emerald-800/50 transition-colors"
                          id={`edit-employee-${emp.empID}`}
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDeleteEmployee(emp.empID)}
                          title="Delete Record"
                          className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-900/30 transition-colors"
                          id={`delete-employee-${emp.empID}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
