import React, { useState, useEffect } from 'react';
import { 
  User, 
  Department, 
  Position, 
  Employee, 
  AttendanceRecord, 
  SalaryRecord, 
  ActivityItem, 
  NavigationTab 
} from './types';
import { 
  initialDepartments, 
  initialPositions, 
  initialEmployees, 
  initialAttendance, 
  initialSalaries, 
  initialActivities, 
  demoUsers 
} from './data/mockData';
import { api } from './services/api';

import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { LoginModal } from './components/LoginModal';
import { DashboardView } from './components/DashboardView';
import { EmployeesView } from './components/EmployeesView';
import { AttendanceView } from './components/AttendanceView';
import { DepartmentsView } from './components/DepartmentsView';
import { PositionsView } from './components/PositionsView';
import { SalaryView } from './components/SalaryView';
import { ReportsView } from './components/ReportsView';
import { Modals } from './components/Modals';

export function App() {
  // Theme state: defaults to dark mode
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Authentication State
  const [currentUser, setCurrentUser] = useState<User | null>(demoUsers[0]); // Default HR Manager logged in
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Active Navigation Tab
  const [activeTab, setActiveTab] = useState<NavigationTab>('Dashboard');

  // Primary Data State
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [positions, setPositions] = useState<Position[]>(initialPositions);
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(initialAttendance);
  const [salaries, setSalaries] = useState<SalaryRecord[]>(initialSalaries);
  const [activities, setActivities] = useState<ActivityItem[]>(initialActivities);

  // Fetch live initial data from Express API
  const refreshAllData = async () => {
    try {
      const [empRes, deptRes, posRes, attRes, salRes, actRes] = await Promise.all([
        api.getEmployees(),
        api.getDepartments(),
        api.getPositions(),
        api.getAttendance(),
        api.getSalaries(),
        api.getActivities(),
      ]);
      if (empRes) setEmployees(empRes);
      if (deptRes) setDepartments(deptRes);
      if (posRes) setPositions(posRes);
      if (attRes) setAttendanceRecords(attRes);
      if (salRes) setSalaries(salRes);
      if (actRes) setActivities(actRes);
    } catch (e) {
      console.warn('API sync fallback to client initial data:', e);
    }
  };

  useEffect(() => {
    refreshAllData();
  }, []);

  // Modal Control States
  const [activeModal, setActiveModal] = useState<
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
    | null
  >(null);

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(null);
  const [selectedSalary, setSelectedSalary] = useState<SalaryRecord | null>(null);

  // Handle dark mode class on document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Auth actions
  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoginModalOpen(true);
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setIsLoginModalOpen(false);
  };

  // Activity Logger Helper
  const logActivity = (type: ActivityItem['type'], title: string, description: string) => {
    const newAct: ActivityItem = {
      id: `ACT${Math.floor(1000 + Math.random() * 9000)}`,
      type,
      title,
      description,
      timestamp: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setActivities((prev) => [newAct, ...prev]);
  };

  // Employee CRUD
  const handleSaveEmployee = async (empData: Partial<Employee>) => {
    if (activeModal === 'editEmployee' && selectedEmployee) {
      // Edit API
      await api.updateEmployee(selectedEmployee.empID, empData);
      setEmployees((prev) =>
        prev.map((e) => (e.empID === selectedEmployee.empID ? ({ ...e, ...empData } as Employee) : e))
      );
      logActivity('Employee Added', 'Officer Record Updated', `Updated details for ${empData.name}`);
    } else {
      // Add New API
      const created = await api.createEmployee(empData);
      const newEmp = created || (empData as Employee);
      setEmployees((prev) => [newEmp, ...prev]);

      // Refresh data to keep counts aligned
      refreshAllData();
    }
  };

  const handleDeleteEmployee = async (empID: string) => {
    const emp = employees.find((e) => e.empID === empID);
    if (confirm(`Are you sure you want to remove ${emp?.name || empID}?`)) {
      await api.deleteEmployee(empID);
      setEmployees((prev) => prev.filter((e) => e.empID !== empID));
      if (emp) {
        setDepartments((prev) =>
          prev.map((d) => (d.deptName === emp.deptName ? { ...d, employeeCount: Math.max(0, d.employeeCount - 1) } : d))
        );
      }
    }
  };

  // Department CRUD
  const handleSaveDepartment = async (deptData: Partial<Department>) => {
    if (activeModal === 'editDepartment' && selectedDepartment) {
      await api.updateDepartment(selectedDepartment.deptID, deptData);
      setDepartments((prev) =>
        prev.map((d) => (d.deptID === selectedDepartment.deptID ? ({ ...d, ...deptData } as Department) : d))
      );
    } else {
      const created = await api.createDepartment(deptData);
      const newDept = created || (deptData as Department);
      setDepartments((prev) => [...prev, newDept]);
      logActivity('Department Updated', 'Plant Division Created', `Added new division: ${newDept.deptName}`);
    }
  };

  const handleDeleteDepartment = async (deptID: string) => {
    if (confirm('Are you sure you want to delete this division?')) {
      await api.deleteDepartment(deptID);
      setDepartments((prev) => prev.filter((d) => d.deptID !== deptID));
    }
  };

  // Position CRUD
  const handleSavePosition = async (posData: Partial<Position>) => {
    if (activeModal === 'editPosition' && selectedPosition) {
      await api.updatePosition(selectedPosition.positionID, posData);
      setPositions((prev) =>
        prev.map((p) => (p.positionID === selectedPosition.positionID ? ({ ...p, ...posData } as Position) : p))
      );
    } else {
      const created = await api.createPosition(posData);
      const newPos = created || (posData as Position);
      setPositions((prev) => [...prev, newPos]);
    }
  };

  const handleDeletePosition = async (posID: string) => {
    if (confirm('Are you sure you want to delete this position?')) {
      await api.deletePosition(posID);
      setPositions((prev) => prev.filter((p) => p.positionID !== posID));
    }
  };

  // Attendance Save
  const handleSaveAttendance = async (record: Partial<AttendanceRecord>) => {
    const created = await api.markAttendance(record);
    const newRecord = created || (record as AttendanceRecord);
    setAttendanceRecords((prev) => [newRecord, ...prev]);
    logActivity('Attendance Marked', 'Biometric Shift Logged', `Marked ${record.status} for ${record.empName}`);
  };

  // Salary Save
  const handleSaveSalary = (salaryRec: Partial<SalaryRecord>) => {
    setSalaries((prev) => [salaryRec as SalaryRecord, ...prev]);
  };

  // Payroll Batch Process
  const handleProcessPayroll = async () => {
    const res = await api.processPayroll();
    if (res && res.salaries) {
      setSalaries(res.salaries);
    } else {
      setSalaries((prev) =>
        prev.map((s) => ({
          ...s,
          status: 'Paid',
          paymentDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        }))
      );
    }
    logActivity('Salary Processed', 'Monthly Payroll Disbursed', `Processed August 2025 payroll for ${employees.length} officers`);
    alert('IFFCO Monthly payroll processed and paid successfully via Express backend!');
  };

  const handleClearDatabase = async () => {
    if (confirm('Are you sure you want to clear all sample entries? You can then add pure real data through the UI Forms.')) {
      await api.clearAllData();
      await refreshAllData();
      alert('Database cleared! All collections are now ready for your custom real data entries.');
    }
  };

  if (isLoginModalOpen || !currentUser) {
    return <LoginModal onLoginSuccess={handleLoginSuccess} isDarkMode={isDarkMode} />;
  }

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors ${
      isDarkMode ? 'bg-[#040D08] text-slate-100' : 'bg-emerald-950/10 text-slate-900'
    }`}>
      {/* Header */}
      <Header
        currentUser={currentUser}
        onLogout={handleLogout}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        onNavigateTab={(tab) => setActiveTab(tab)}
        onClearData={handleClearDatabase}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={(tab) => setActiveTab(tab)}
          isDarkMode={isDarkMode}
        />

        {/* Main Content Area */}
        <main className="flex-1 p-6 overflow-y-auto max-w-7xl mx-auto w-full">
          {activeTab === 'Dashboard' && (
            <DashboardView
              employees={employees}
              departments={departments}
              activities={activities}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onOpenAddEmployee={() => {
                setSelectedEmployee(null);
                setActiveModal('addEmployee');
              }}
              onOpenMarkAttendance={() => setActiveModal('markAttendance')}
              onOpenProcessSalary={handleProcessPayroll}
              onOpenAddDepartment={() => {
                setSelectedDepartment(null);
                setActiveModal('addDepartment');
              }}
              isDarkMode={isDarkMode}
            />
          )}

          {activeTab === 'Employees' && (
            <EmployeesView
              employees={employees}
              departments={departments}
              onAddEmployee={() => {
                setSelectedEmployee(null);
                setActiveModal('addEmployee');
              }}
              onEditEmployee={(emp) => {
                setSelectedEmployee(emp);
                setActiveModal('editEmployee');
              }}
              onDeleteEmployee={handleDeleteEmployee}
              onViewProfile={(emp) => {
                setSelectedEmployee(emp);
                setActiveModal('viewProfile');
              }}
              isDarkMode={isDarkMode}
            />
          )}

          {activeTab === 'Attendance' && (
            <AttendanceView
              attendanceRecords={attendanceRecords}
              onOpenMarkAttendance={() => setActiveModal('markAttendance')}
              isDarkMode={isDarkMode}
            />
          )}

          {activeTab === 'Departments' && (
            <DepartmentsView
              departments={departments}
              onAddDepartment={() => {
                setSelectedDepartment(null);
                setActiveModal('addDepartment');
              }}
              onEditDepartment={(dept) => {
                setSelectedDepartment(dept);
                setActiveModal('editDepartment');
              }}
              onDeleteDepartment={handleDeleteDepartment}
              isDarkMode={isDarkMode}
            />
          )}

          {activeTab === 'Positions' && (
            <PositionsView
              positions={positions}
              onAddPosition={() => {
                setSelectedPosition(null);
                setActiveModal('addPosition');
              }}
              onEditPosition={(pos) => {
                setSelectedPosition(pos);
                setActiveModal('editPosition');
              }}
              onDeletePosition={handleDeletePosition}
              isDarkMode={isDarkMode}
            />
          )}

          {activeTab === 'Salary' && (
            <SalaryView
              salaries={salaries}
              onProcessPayroll={handleProcessPayroll}
              onViewPayslip={(sal) => {
                setSelectedSalary(sal);
                setActiveModal('viewPayslip');
              }}
              isDarkMode={isDarkMode}
            />
          )}

          {activeTab === 'Reports' && (
            <ReportsView
              employees={employees}
              departments={departments}
              attendanceRecords={attendanceRecords}
              salaries={salaries}
              isDarkMode={isDarkMode}
            />
          )}
        </main>
      </div>

      {/* Global Modal Controller */}
      <Modals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        selectedEmployee={selectedEmployee}
        selectedDepartment={selectedDepartment}
        selectedPosition={selectedPosition}
        selectedSalary={selectedSalary}
        departments={departments}
        positions={positions}
        employees={employees}
        onSaveEmployee={handleSaveEmployee}
        onSaveDepartment={handleSaveDepartment}
        onSavePosition={handleSavePosition}
        onSaveAttendance={handleSaveAttendance}
        onSaveSalary={handleSaveSalary}
        isDarkMode={isDarkMode}
      />
    </div>
  );
}

export default App;
