import { Employee, Department, Position, AttendanceRecord, SalaryRecord, ActivityItem, User } from '../types';

export const api = {
  // Check Health
  async getHealth() {
    try {
      const res = await fetch('/api/health');
      return await res.json();
    } catch (e) {
      console.error('API health check failed:', e);
      return { status: 'offline' };
    }
  },

  // Auth
  async login(username: string): Promise<{ success: boolean; user?: User; message?: string }> {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username }),
      });
      return await res.json();
    } catch {
      return { success: false, message: 'Network error' };
    }
  },

  // Employees
  async getEmployees(): Promise<Employee[]> {
    const res = await fetch('/api/employees');
    return await res.json();
  },

  async createEmployee(employee: Partial<Employee>): Promise<Employee> {
    const res = await fetch('/api/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employee),
    });
    return await res.json();
  },

  async updateEmployee(id: string, employee: Partial<Employee>) {
    const res = await fetch(`/api/employees/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employee),
    });
    return await res.json();
  },

  async deleteEmployee(id: string) {
    const res = await fetch(`/api/employees/${id}`, {
      method: 'DELETE',
    });
    return await res.json();
  },

  // Departments
  async getDepartments(): Promise<Department[]> {
    const res = await fetch('/api/departments');
    return await res.json();
  },

  async createDepartment(department: Partial<Department>): Promise<Department> {
    const res = await fetch('/api/departments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(department),
    });
    return await res.json();
  },

  async updateDepartment(id: string, department: Partial<Department>) {
    const res = await fetch(`/api/departments/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(department),
    });
    return await res.json();
  },

  async deleteDepartment(id: string) {
    const res = await fetch(`/api/departments/${id}`, {
      method: 'DELETE',
    });
    return await res.json();
  },

  // Positions
  async getPositions(): Promise<Position[]> {
    const res = await fetch('/api/positions');
    return await res.json();
  },

  async createPosition(position: Partial<Position>): Promise<Position> {
    const res = await fetch('/api/positions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(position),
    });
    return await res.json();
  },

  async updatePosition(id: string, position: Partial<Position>) {
    const res = await fetch(`/api/positions/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(position),
    });
    return await res.json();
  },

  async deletePosition(id: string) {
    const res = await fetch(`/api/positions/${id}`, {
      method: 'DELETE',
    });
    return await res.json();
  },

  // Attendance
  async getAttendance(): Promise<AttendanceRecord[]> {
    const res = await fetch('/api/attendance');
    return await res.json();
  },

  async markAttendance(record: Partial<AttendanceRecord>): Promise<AttendanceRecord> {
    const res = await fetch('/api/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    return await res.json();
  },

  // Salaries
  async getSalaries(): Promise<SalaryRecord[]> {
    const res = await fetch('/api/salaries');
    return await res.json();
  },

  async processPayroll(): Promise<{ success: boolean; salaries: SalaryRecord[] }> {
    const res = await fetch('/api/salaries/process-all', {
      method: 'POST',
    });
    return await res.json();
  },

  // Activities
  async getActivities(): Promise<ActivityItem[]> {
    const res = await fetch('/api/activities');
    return await res.json();
  },

  // Clear Database (For testing pure real data)
  async clearAllData(): Promise<{ success: boolean; message: string }> {
    const res = await fetch('/api/database/clear-all', {
      method: 'POST',
    });
    return await res.json();
  },
};
