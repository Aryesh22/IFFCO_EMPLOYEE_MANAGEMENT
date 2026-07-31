export type UserRole = 'HR Manager' | 'Admin' | 'Employee';

export interface User {
  userID: string;
  username: string;
  name: string;
  role: UserRole;
  empID?: string;
  avatarUrl?: string;
}

export interface Department {
  deptID: string;
  code: string;
  deptName: string;
  description: string;
  employeeCount: number;
}

export interface Position {
  positionID: string;
  positionTitle: string;
  deptID: string;
  deptName: string;
  description: string;
  salaryMin: number;
  salaryMax: number;
  requirementsCount: number;
  requirements?: string[];
}

export type EmployeeStatus = 'Active' | 'Inactive' | 'On Leave';

export interface Employee {
  empID: string;
  name: string;
  dob: string;
  email: string;
  phone: string;
  address: string;
  deptID: string;
  deptName: string;
  positionID: string;
  positionName: string;
  joinDate: string;
  status: EmployeeStatus;
  basicPay: number;
  allowances: number;
  deductions: number;
  avatarUrl?: string;
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Leave';

export interface AttendanceRecord {
  attendanceID: string;
  empID: string;
  empName: string;
  deptName: string;
  date: string; // YYYY-MM-DD or formatted 'Aug 14, 2025'
  status: AttendanceStatus;
  checkIn: string;
  checkOut: string;
  hours: string;
  notes: string;
}

export interface SalaryRecord {
  salaryID: string;
  empID: string;
  empName: string;
  deptName: string;
  month: string; // e.g., 'August 2025'
  basicPay: number;
  allowances: number;
  deductions: number;
  netPay: number;
  status: 'Paid' | 'Pending' | 'Processing';
  paymentDate?: string;
}

export interface ActivityItem {
  id: string;
  type: 'Employee Added' | 'Salary Processed' | 'Department Updated' | 'Attendance Marked';
  title: string;
  description: string;
  timestamp: string;
}

export type NavigationTab = 
  | 'Dashboard'
  | 'Departments'
  | 'Positions'
  | 'Employees'
  | 'Attendance'
  | 'Salary'
  | 'Reports';
