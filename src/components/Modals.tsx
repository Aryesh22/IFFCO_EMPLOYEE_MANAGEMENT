import React, { useState } from 'react';
import { 
  X, 
  User, 
  Building2, 
  Briefcase, 
  CalendarCheck, 
  IndianRupee, 
  Printer, 
  CheckCircle2, 
  Mail, 
  Phone, 
  MapPin, 
  FileText,
  Sprout,
  ShieldCheck
} from 'lucide-react';
import { Employee, Department, Position, AttendanceRecord, SalaryRecord } from '../types';
import { IffcoLogo } from './IffcoLogo';

interface ModalsProps {
  // Modal visibility states
  activeModal: 
    | 'addEmployee' 
    | 'editEmployee' 
    | 'addDepartment' 
    | 'editDepartment' 
    | 'addPosition' 
    | 'editPosition' 
    | 'markAttendance' 
    | 'processSalary' 
    | 'viewProfile' 
    | 'viewPayslip' 
    | null;
  onClose: () => void;
  
  // Selected items for editing / viewing
  selectedEmployee: Employee | null;
  selectedDepartment: Department | null;
  selectedPosition: Position | null;
  selectedSalary: SalaryRecord | null;

  // Data collections
  departments: Department[];
  positions: Position[];
  employees: Employee[];

  // Save callbacks
  onSaveEmployee: (empData: Partial<Employee>) => void;
  onSaveDepartment: (deptData: Partial<Department>) => void;
  onSavePosition: (posData: Partial<Position>) => void;
  onSaveAttendance: (attData: Partial<AttendanceRecord>) => void;
  onSaveSalary: (salData: Partial<SalaryRecord>) => void;

  isDarkMode: boolean;
}

export const Modals: React.FC<ModalsProps> = ({
  activeModal,
  onClose,
  selectedEmployee,
  selectedDepartment,
  selectedPosition,
  selectedSalary,
  departments,
  positions,
  employees,
  onSaveEmployee,
  onSaveDepartment,
  onSavePosition,
  onSaveAttendance,
  onSaveSalary,
  isDarkMode,
}) => {
  if (!activeModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      {activeModal === 'addEmployee' || activeModal === 'editEmployee' ? (
        <EmployeeFormModal
          isEdit={activeModal === 'editEmployee'}
          employee={selectedEmployee}
          departments={departments}
          positions={positions}
          onSave={onSaveEmployee}
          onClose={onClose}
          isDarkMode={isDarkMode}
        />
      ) : activeModal === 'addDepartment' || activeModal === 'editDepartment' ? (
        <DepartmentFormModal
          isEdit={activeModal === 'editDepartment'}
          department={selectedDepartment}
          onSave={onSaveDepartment}
          onClose={onClose}
          isDarkMode={isDarkMode}
        />
      ) : activeModal === 'addPosition' || activeModal === 'editPosition' ? (
        <PositionFormModal
          isEdit={activeModal === 'editPosition'}
          position={selectedPosition}
          departments={departments}
          onSave={onSavePosition}
          onClose={onClose}
          isDarkMode={isDarkMode}
        />
      ) : activeModal === 'markAttendance' ? (
        <AttendanceFormModal
          employees={employees}
          onSave={onSaveAttendance}
          onClose={onClose}
          isDarkMode={isDarkMode}
        />
      ) : activeModal === 'processSalary' ? (
        <SalaryFormModal
          employees={employees}
          onSave={onSaveSalary}
          onClose={onClose}
          isDarkMode={isDarkMode}
        />
      ) : activeModal === 'viewProfile' && selectedEmployee ? (
        <EmployeeProfileModal
          employee={selectedEmployee}
          onClose={onClose}
          isDarkMode={isDarkMode}
        />
      ) : activeModal === 'viewPayslip' && selectedSalary ? (
        <PayslipModal
          salary={selectedSalary}
          employee={employees.find((e) => e.empID === selectedSalary.empID) || null}
          onClose={onClose}
          isDarkMode={isDarkMode}
        />
      ) : null}
    </div>
  );
};

/* ==========================================
   1. Employee Add / Edit Modal
   ========================================== */
interface EmployeeFormModalProps {
  isEdit: boolean;
  employee: Employee | null;
  departments: Department[];
  positions: Position[];
  onSave: (data: Partial<Employee>) => void;
  onClose: () => void;
  isDarkMode: boolean;
}

const EmployeeFormModal: React.FC<EmployeeFormModalProps> = ({
  isEdit,
  employee,
  departments,
  positions,
  onSave,
  onClose,
  isDarkMode,
}) => {
  const [formData, setFormData] = useState<Partial<Employee>>({
    empID: employee?.empID || `IFFCO-${Math.floor(1000 + Math.random() * 9000)}`,
    name: employee?.name || '',
    dob: employee?.dob || '1992-05-15',
    email: employee?.email || '',
    phone: employee?.phone || '',
    address: employee?.address || 'Type-II Colony, Kalol Plant Unit, Gujarat',
    deptID: employee?.deptID || (departments[0]?.deptID || ''),
    deptName: employee?.deptName || (departments[0]?.deptName || ''),
    positionID: employee?.positionID || (positions[0]?.positionID || ''),
    positionName: employee?.positionName || (positions[0]?.positionTitle || ''),
    joinDate: employee?.joinDate || '14 Aug 2025',
    status: employee?.status || 'Active',
    basicPay: employee?.basicPay || 75000,
    allowances: employee?.allowances || 15000,
    deductions: employee?.deductions || 6000,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className={`w-full max-w-2xl rounded-3xl border shadow-2xl overflow-hidden ${
      isDarkMode ? 'bg-[#0A1F15] border-emerald-800 text-slate-100' : 'bg-white border-emerald-200 text-slate-900'
    }`}>
      <div className="bg-gradient-to-r from-[#004D26] to-[#006633] px-6 py-4 flex justify-between items-center text-white border-b border-emerald-700/50">
        <div className="flex items-center gap-2 font-bold text-base">
          <User className="w-5 h-5 text-amber-400" />
          <span>{isEdit ? 'Edit Officer Record' : 'Onboard New IFFCO Officer'}</span>
        </div>
        <button onClick={onClose} className="p-1 rounded-lg hover:bg-emerald-800 transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              IFFCO Employee ID
            </label>
            <input
              type="text"
              value={formData.empID}
              onChange={(e) => setFormData({ ...formData, empID: e.target.value })}
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-amber-300 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              Full Officer Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Dr. Rajesh Kumar"
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              Official Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="name@iffco.in"
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              Contact Phone
            </label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              Plant Division
            </label>
            <select
              value={formData.deptName}
              onChange={(e) => {
                const selected = departments.find((d) => d.deptName === e.target.value);
                setFormData({
                  ...formData,
                  deptName: e.target.value,
                  deptID: selected?.deptID || '',
                });
              }}
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {departments.map((d) => (
                <option key={d.deptID} value={d.deptName}>
                  {d.deptName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              Designation / Cadre Title
            </label>
            <input
              type="text"
              value={formData.positionName}
              onChange={(e) => setFormData({ ...formData, positionName: e.target.value })}
              placeholder="e.g. Chief Plant Engineer"
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              Basic Pay (₹)
            </label>
            <input
              type="number"
              value={formData.basicPay}
              onChange={(e) => setFormData({ ...formData, basicPay: Number(e.target.value) })}
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Plant Unit Address / Township Location
          </label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="Address"
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
        </div>

        <div className="pt-4 border-t border-emerald-900/60 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-emerald-900/40 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-[#006633] hover:bg-[#0B7A3E] text-amber-300 font-bold rounded-xl text-xs border border-emerald-400/30 transition-all shadow-md"
          >
            Save Officer Record
          </button>
        </div>
      </form>
    </div>
  );
};

/* ==========================================
   2. Department Add / Edit Modal
   ========================================== */
interface DepartmentFormModalProps {
  isEdit: boolean;
  department: Department | null;
  onSave: (data: Partial<Department>) => void;
  onClose: () => void;
  isDarkMode: boolean;
}

const DepartmentFormModal: React.FC<DepartmentFormModalProps> = ({
  isEdit,
  department,
  onSave,
  onClose,
  isDarkMode,
}) => {
  const [code, setCode] = useState(department?.code || '');
  const [deptName, setDeptName] = useState(department?.deptName || '');
  const [description, setDescription] = useState(department?.description || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      deptID: department?.deptID || `DEPT${Math.floor(100 + Math.random() * 900)}`,
      code,
      deptName,
      description,
      employeeCount: department?.employeeCount || 0,
    });
    onClose();
  };

  return (
    <div className={`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden ${
      isDarkMode ? 'bg-[#0A1F15] border-emerald-800 text-slate-100' : 'bg-white border-emerald-200 text-slate-900'
    }`}>
      <div className="bg-gradient-to-r from-[#004D26] to-[#006633] px-6 py-4 flex justify-between items-center text-white border-b border-emerald-700/50">
        <div className="flex items-center gap-2 font-bold text-base">
          <Building2 className="w-5 h-5 text-amber-400" />
          <span>{isEdit ? 'Edit Plant Division' : 'Add New Plant Division'}</span>
        </div>
        <button onClick={onClose} className="p-1 rounded-lg hover:bg-emerald-800 transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Division Code
          </label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g. NANO, OPS, HR"
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-amber-300 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Plant Division Name
          </label>
          <input
            type="text"
            value={deptName}
            onChange={(e) => setDeptName(e.target.value)}
            placeholder="e.g. Nano Fertilizer & Bio-Tech Division"
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Operational Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe operations and plant unit responsibilities..."
            rows={3}
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
        </div>

        <div className="pt-4 border-t border-emerald-900/60 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-emerald-900/40 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-[#006633] hover:bg-[#0B7A3E] text-amber-300 font-bold rounded-xl text-xs border border-emerald-400/30 transition-all shadow-md"
          >
            Save Division
          </button>
        </div>
      </form>
    </div>
  );
};

/* ==========================================
   3. Position Add / Edit Modal
   ========================================== */
interface PositionFormModalProps {
  isEdit: boolean;
  position: Position | null;
  departments: Department[];
  onSave: (data: Partial<Position>) => void;
  onClose: () => void;
  isDarkMode: boolean;
}

const PositionFormModal: React.FC<PositionFormModalProps> = ({
  isEdit,
  position,
  departments,
  onSave,
  onClose,
  isDarkMode,
}) => {
  const [positionTitle, setPositionTitle] = useState(position?.positionTitle || '');
  const [deptName, setDeptName] = useState(position?.deptName || (departments[0]?.deptName || ''));
  const [description, setDescription] = useState(position?.description || '');
  const [salaryMin, setSalaryMin] = useState(position?.salaryMin || 60000);
  const [salaryMax, setSalaryMax] = useState(position?.salaryMax || 95000);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      positionID: position?.positionID || `POS${Math.floor(100 + Math.random() * 900)}`,
      positionTitle,
      deptName,
      description,
      salaryMin: Number(salaryMin),
      salaryMax: Number(salaryMax),
      requirementsCount: position?.requirementsCount || 3,
    });
    onClose();
  };

  return (
    <div className={`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden ${
      isDarkMode ? 'bg-[#0A1F15] border-emerald-800 text-slate-100' : 'bg-white border-emerald-200 text-slate-900'
    }`}>
      <div className="bg-gradient-to-r from-[#004D26] to-[#006633] px-6 py-4 flex justify-between items-center text-white border-b border-emerald-700/50">
        <div className="flex items-center gap-2 font-bold text-base">
          <Briefcase className="w-5 h-5 text-amber-400" />
          <span>{isEdit ? 'Edit Designation Cadre' : 'Add New Cadre Role'}</span>
        </div>
        <button onClick={onClose} className="p-1 rounded-lg hover:bg-emerald-800 transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Designation Title
          </label>
          <input
            type="text"
            value={positionTitle}
            onChange={(e) => setPositionTitle(e.target.value)}
            placeholder="e.g. Chief Plant Operations Engineer"
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Plant Division
          </label>
          <select
            value={deptName}
            onChange={(e) => setDeptName(e.target.value)}
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {departments.map((d) => (
              <option key={d.deptID} value={d.deptName}>
                {d.deptName}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              Min Salary (₹)
            </label>
            <input
              type="number"
              value={salaryMin}
              onChange={(e) => setSalaryMin(Number(e.target.value))}
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>
          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              Max Salary (₹)
            </label>
            <input
              type="number"
              value={salaryMax}
              onChange={(e) => setSalaryMax(Number(e.target.value))}
              className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Cadre Job Summary
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
        </div>

        <div className="pt-4 border-t border-emerald-900/60 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-emerald-900/40 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-[#006633] hover:bg-[#0B7A3E] text-amber-300 font-bold rounded-xl text-xs border border-emerald-400/30 transition-all shadow-md"
          >
            Save Cadre Role
          </button>
        </div>
      </form>
    </div>
  );
};

/* ==========================================
   4. Mark Attendance Modal
   ========================================== */
interface AttendanceFormModalProps {
  employees: Employee[];
  onSave: (data: Partial<AttendanceRecord>) => void;
  onClose: () => void;
  isDarkMode: boolean;
}

const AttendanceFormModal: React.FC<AttendanceFormModalProps> = ({
  employees,
  onSave,
  onClose,
  isDarkMode,
}) => {
  const [selectedEmpID, setSelectedEmpID] = useState(employees[0]?.empID || '');
  const [status, setStatus] = useState<'Present' | 'Absent' | 'Late' | 'Leave'>('Present');
  const [checkIn, setCheckIn] = useState('08:45 AM');
  const [checkOut, setCheckOut] = useState('05:30 PM');
  const [notes, setNotes] = useState('Kalol Plant shift');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find((e) => e.empID === selectedEmpID);
    onSave({
      attendanceID: `ATT-${Math.floor(1000 + Math.random() * 9000)}`,
      empID: selectedEmpID,
      empName: emp?.name || 'Officer',
      deptName: emp?.deptName || 'Plant Operations',
      date: 'Aug 14, 2025',
      status,
      checkIn: status === 'Absent' || status === 'Leave' ? '-' : checkIn,
      checkOut: status === 'Absent' || status === 'Leave' ? '-' : checkOut,
      hours: status === 'Present' ? '8.5h' : status === 'Late' ? '7.5h' : '0h',
      notes,
    });
    onClose();
  };

  return (
    <div className={`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden ${
      isDarkMode ? 'bg-[#0A1F15] border-emerald-800 text-slate-100' : 'bg-white border-emerald-200 text-slate-900'
    }`}>
      <div className="bg-gradient-to-r from-[#004D26] to-[#006633] px-6 py-4 flex justify-between items-center text-white border-b border-emerald-700/50">
        <div className="flex items-center gap-2 font-bold text-base">
          <CalendarCheck className="w-5 h-5 text-amber-400" />
          <span>Mark Shift Biometric Attendance</span>
        </div>
        <button onClick={onClose} className="p-1 rounded-lg hover:bg-emerald-800 transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Select Officer / Staff
          </label>
          <select
            value={selectedEmpID}
            onChange={(e) => setSelectedEmpID(e.target.value)}
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {employees.map((e) => (
              <option key={e.empID} value={e.empID}>
                {e.name} ({e.empID}) - {e.deptName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Shift Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="Present">Present</option>
            <option value="Late">Late Arrival</option>
            <option value="Leave">Approved Leave</option>
            <option value="Absent">Absent</option>
          </select>
        </div>

        {status !== 'Absent' && status !== 'Leave' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                Check In Time
              </label>
              <input
                type="text"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                Check Out Time
              </label>
              <input
                type="text"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        )}

        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Shift Notes / Unit Remark
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Ammonia plant shift A"
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="pt-4 border-t border-emerald-900/60 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-emerald-900/40 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-[#006633] hover:bg-[#0B7A3E] text-amber-300 font-bold rounded-xl text-xs border border-emerald-400/30 transition-all shadow-md"
          >
            Save Shift Entry
          </button>
        </div>
      </form>
    </div>
  );
};

/* ==========================================
   5. Process Payroll Modal
   ========================================== */
interface SalaryFormModalProps {
  employees: Employee[];
  onSave: (data: Partial<SalaryRecord>) => void;
  onClose: () => void;
  isDarkMode: boolean;
}

const SalaryFormModal: React.FC<SalaryFormModalProps> = ({
  employees,
  onSave,
  onClose,
  isDarkMode,
}) => {
  const [selectedEmpID, setSelectedEmpID] = useState(employees[0]?.empID || '');
  const [month, setMonth] = useState('August 2025');

  const selectedEmp = employees.find((e) => e.empID === selectedEmpID);
  const basicPay = selectedEmp?.basicPay || 80000;
  const allowances = selectedEmp?.allowances || 16000;
  const deductions = selectedEmp?.deductions || 7000;
  const netPay = basicPay + allowances - deductions;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      salaryID: `SAL-${Math.floor(8000 + Math.random() * 1000)}`,
      empID: selectedEmpID,
      empName: selectedEmp?.name || 'Officer',
      deptName: selectedEmp?.deptName || 'Plant Operations',
      month,
      basicPay,
      allowances,
      deductions,
      netPay,
      status: 'Paid',
      paymentDate: 'Aug 14, 2025',
    });
    onClose();
  };

  return (
    <div className={`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden ${
      isDarkMode ? 'bg-[#0A1F15] border-emerald-800 text-slate-100' : 'bg-white border-emerald-200 text-slate-900'
    }`}>
      <div className="bg-gradient-to-r from-[#004D26] to-[#006633] px-6 py-4 flex justify-between items-center text-white border-b border-emerald-700/50">
        <div className="flex items-center gap-2 font-bold text-base">
          <IndianRupee className="w-5 h-5 text-amber-400" />
          <span>Disburse Monthly Payroll</span>
        </div>
        <button onClick={onClose} className="p-1 rounded-lg hover:bg-emerald-800 transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Officer / Employee
          </label>
          <select
            value={selectedEmpID}
            onChange={(e) => setSelectedEmpID(e.target.value)}
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {employees.map((e) => (
              <option key={e.empID} value={e.empID}>
                {e.name} ({e.empID})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Payroll Month
          </label>
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="w-full bg-emerald-950/40 border border-emerald-800 rounded-xl py-2 px-3 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="August 2025">August 2025</option>
            <option value="July 2025">July 2025</option>
          </select>
        </div>

        {/* Breakdown Card */}
        <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-800/80 space-y-2 text-xs">
          <div className="flex justify-between text-slate-300">
            <span>Basic Pay:</span>
            <span className="font-mono font-bold text-slate-100">₹{basicPay.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-emerald-400">
            <span>DA & Allowances:</span>
            <span className="font-mono font-bold">+₹{allowances.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-rose-400">
            <span>EPF & TDS Deductions:</span>
            <span className="font-mono font-bold">-₹{deductions.toLocaleString()}</span>
          </div>
          <div className="pt-2 border-t border-emerald-800/80 flex justify-between text-amber-400 font-extrabold text-sm">
            <span>Net Disbursed:</span>
            <span className="font-mono">₹{netPay.toLocaleString()}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-emerald-900/60 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-emerald-900/40 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-xs border border-amber-400/30 transition-all shadow-md"
          >
            Confirm Payroll Disbursal
          </button>
        </div>
      </form>
    </div>
  );
};

/* ==========================================
   6. Officer Profile Modal
   ========================================== */
interface EmployeeProfileModalProps {
  employee: Employee;
  onClose: () => void;
  isDarkMode: boolean;
}

const EmployeeProfileModal: React.FC<EmployeeProfileModalProps> = ({
  employee,
  onClose,
  isDarkMode,
}) => {
  return (
    <div className={`w-full max-w-xl rounded-3xl border shadow-2xl overflow-hidden ${
      isDarkMode ? 'bg-[#0A1F15] border-emerald-800 text-slate-100' : 'bg-white border-emerald-200 text-slate-900'
    }`}>
      <div className="bg-gradient-to-r from-[#004D26] via-[#006633] to-[#0A4724] p-6 text-white border-b border-emerald-700/50 relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1 rounded-lg hover:bg-emerald-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border-2 border-amber-400/40 flex items-center justify-center font-black text-2xl text-amber-300 shadow-md">
            {employee.name.charAt(0)}
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/30 inline-block">
              {employee.empID}
            </span>
            <h2 className="text-xl font-black mt-1">{employee.name}</h2>
            <p className="text-xs text-emerald-200 font-medium">{employee.positionName}</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4 text-xs">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-800/60">
            <span className="text-[10px] font-bold text-emerald-400 uppercase block">Division</span>
            <span className="text-slate-100 font-bold mt-1 block">{employee.deptName}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-800/60">
            <span className="text-[10px] font-bold text-emerald-400 uppercase block">Joining Date</span>
            <span className="text-slate-100 font-bold mt-1 block">{employee.joinDate}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-800/60">
            <span className="text-[10px] font-bold text-emerald-400 uppercase block">Contact Email</span>
            <span className="text-slate-100 font-semibold mt-1 block">{employee.email}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-800/60">
            <span className="text-[10px] font-bold text-emerald-400 uppercase block">Phone Number</span>
            <span className="text-slate-100 font-semibold mt-1 block">{employee.phone}</span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-800/60">
          <span className="text-[10px] font-bold text-emerald-400 uppercase block">Plant Unit Address</span>
          <span className="text-slate-100 font-medium mt-1 block">{employee.address}</span>
        </div>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-amber-400 uppercase block">Monthly Base Salary</span>
            <span className="text-lg font-black text-amber-300 font-mono">₹{employee.basicPay.toLocaleString()}</span>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            {employee.status} Officer
          </span>
        </div>
      </div>
    </div>
  );
};

/* ==========================================
   7. Official IFFCO Payslip Modal
   ========================================== */
interface PayslipModalProps {
  salary: SalaryRecord;
  employee: Employee | null;
  onClose: () => void;
  isDarkMode: boolean;
}

const PayslipModal: React.FC<PayslipModalProps> = ({
  salary,
  employee,
  onClose,
  isDarkMode,
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={`w-full max-w-2xl rounded-3xl border shadow-2xl overflow-hidden ${
      isDarkMode ? 'bg-[#0A1F15] border-emerald-800 text-slate-100' : 'bg-white border-emerald-200 text-slate-900'
    }`}>
      {/* Modal Actions Bar */}
      <div className="bg-emerald-950 px-6 py-3 border-b border-emerald-800 flex justify-between items-center text-xs">
        <span className="font-bold text-amber-400 uppercase tracking-widest flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Official IFFCO Monthly Salary Slip
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            id="print-payslip-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#006633] hover:bg-[#0B7A3E] text-white font-bold rounded-lg border border-emerald-400/30 transition-colors shadow-sm cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Payslip</span>
          </button>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-emerald-900 text-slate-300">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Printable Payslip Container */}
      <div id="printable-payslip" className="p-8 space-y-6 bg-white text-slate-900">
        {/* Official Header */}
        <div className="flex items-start justify-between border-b-2 border-[#006633] pb-4">
          <IffcoLogo size="md" isLightMode={true} />

          <div className="text-right text-[11px] leading-tight text-slate-700">
            <p className="font-bold text-[#006633]">IFFCO SADAN</p>
            <p>C-1, District Centre, Saket</p>
            <p>New Delhi - 110017, India</p>
            <p className="font-mono text-[10px] text-slate-500 mt-1">GSTIN: 07AAAAC0239P1ZB</p>
          </div>
        </div>

        {/* Title */}
        <div className="text-center py-2 bg-emerald-50 rounded-lg border border-emerald-200">
          <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#006633]">
            SALARY SLIP FOR THE MONTH OF {salary.month.toUpperCase()}
          </h3>
        </div>

        {/* Officer Details Grid */}
        <div className="grid grid-cols-2 gap-4 text-xs font-medium border p-4 rounded-xl border-slate-200 bg-slate-50/50">
          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">Officer Name</span>
            <span className="font-extrabold text-slate-900 text-sm">{salary.empName}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">Employee ID</span>
            <span className="font-bold text-amber-600 font-mono text-sm">{salary.empID}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">Plant Division</span>
            <span className="text-slate-800">{salary.deptName}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-bold">Disbursement Status</span>
            <span className="font-bold text-emerald-700 uppercase">{salary.status} ({salary.paymentDate || 'Aug 01, 2025'})</span>
          </div>
        </div>

        {/* Earnings & Deductions Table */}
        <div className="border rounded-xl overflow-hidden text-xs">
          <div className="grid grid-cols-2 bg-[#006633] text-white font-bold p-2.5 text-center">
            <div>EARNINGS & ALLOWANCES</div>
            <div>DEDUCTIONS & TAXES</div>
          </div>

          <div className="grid grid-cols-2 divide-x divide-slate-200">
            {/* Earnings column */}
            <div className="p-4 space-y-2">
              <div className="flex justify-between">
                <span>Basic Pay:</span>
                <span className="font-mono font-bold">₹{salary.basicPay.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Dearness Allowance (DA):</span>
                <span className="font-mono font-bold">₹{Math.round(salary.allowances * 0.6).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>House Rent Allowance (HRA):</span>
                <span className="font-mono font-bold">₹{Math.round(salary.allowances * 0.4).toLocaleString()}</span>
              </div>
              <div className="pt-2 border-t flex justify-between font-extrabold text-emerald-700">
                <span>Gross Earnings:</span>
                <span className="font-mono">₹{(salary.basicPay + salary.allowances).toLocaleString()}</span>
              </div>
            </div>

            {/* Deductions column */}
            <div className="p-4 space-y-2">
              <div className="flex justify-between text-rose-700">
                <span>Contributory PF (CPF):</span>
                <span className="font-mono font-bold">₹{Math.round(salary.deductions * 0.7).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-rose-700">
                <span>Income Tax (TDS):</span>
                <span className="font-mono font-bold">₹{Math.round(salary.deductions * 0.3).toLocaleString()}</span>
              </div>
              <div className="pt-8 border-t flex justify-between font-extrabold text-rose-700">
                <span>Total Deductions:</span>
                <span className="font-mono">₹{salary.deductions.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Net Payable Row */}
          <div className="bg-amber-50 border-t-2 border-[#006633] p-4 flex justify-between items-center text-sm font-extrabold text-slate-900">
            <span>NET DISBURSED AMOUNT:</span>
            <span className="text-xl font-mono text-[#006633]">₹{salary.netPay.toLocaleString()}</span>
          </div>
        </div>

        {/* Footer Stamp */}
        <div className="pt-6 border-t flex justify-between items-end text-[10px] text-slate-500">
          <div>
            <p className="font-bold text-slate-700">Indian Farmers Fertiliser Cooperative Ltd.</p>
            <p>Computer generated salary slip &bull; No physical signature required</p>
          </div>
          <div className="text-right border-t border-slate-300 pt-2 px-4">
            <p className="font-bold text-slate-800">Finance & Payroll Officer</p>
            <p className="text-emerald-700 font-semibold">IFFCO Central Treasury</p>
          </div>
        </div>
      </div>
    </div>
  );
};
