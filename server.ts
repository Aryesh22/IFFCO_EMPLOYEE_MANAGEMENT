import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import mongoose from 'mongoose';

// MongoDB / Mongoose Schemas Definition
const EmployeeSchema = new mongoose.Schema({
  empID: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  dob: String,
  email: String,
  phone: String,
  address: String,
  deptID: String,
  deptName: String,
  positionID: String,
  positionName: String,
  joinDate: String,
  status: { type: String, default: 'Active' },
  basicPay: { type: Number, default: 75000 },
  allowances: { type: Number, default: 15000 },
  deductions: { type: Number, default: 6000 },
}, { timestamps: true });

const DepartmentSchema = new mongoose.Schema({
  deptID: { type: String, required: true, unique: true },
  code: String,
  deptName: { type: String, required: true },
  description: String,
  employeeCount: { type: Number, default: 0 },
}, { timestamps: true });

const PositionSchema = new mongoose.Schema({
  positionID: { type: String, required: true, unique: true },
  positionTitle: { type: String, required: true },
  deptID: String,
  deptName: String,
  description: String,
  salaryMin: Number,
  salaryMax: Number,
  requirementsCount: Number,
  requirements: [String],
}, { timestamps: true });

const AttendanceSchema = new mongoose.Schema({
  attendanceID: String,
  empID: String,
  empName: String,
  deptName: String,
  date: String,
  status: String,
  checkIn: String,
  checkOut: String,
  hours: String,
  notes: String,
}, { timestamps: true });

const SalarySchema = new mongoose.Schema({
  salaryID: String,
  empID: String,
  empName: String,
  deptName: String,
  month: String,
  basicPay: Number,
  allowances: Number,
  deductions: Number,
  netPay: Number,
  status: String,
  paymentDate: String,
}, { timestamps: true });

const ActivitySchema = new mongoose.Schema({
  id: String,
  type: String,
  title: String,
  description: String,
  timestamp: String,
}, { timestamps: true });

const UserSchema = new mongoose.Schema({
  userID: String,
  username: { type: String, required: true },
  name: String,
  role: String,
  empID: String,
  avatarUrl: String,
}, { timestamps: true });

const EmployeeModel = mongoose.models.Employee || mongoose.model('Employee', EmployeeSchema);
const DepartmentModel = mongoose.models.Department || mongoose.model('Department', DepartmentSchema);
const PositionModel = mongoose.models.Position || mongoose.model('Position', PositionSchema);
const AttendanceModel = mongoose.models.Attendance || mongoose.model('Attendance', AttendanceSchema);
const SalaryModel = mongoose.models.Salary || mongoose.model('Salary', SalarySchema);
const ActivityModel = mongoose.models.Activity || mongoose.model('Activity', ActivitySchema);
const UserModel = mongoose.models.User || mongoose.model('User', UserSchema);

// Initial Seed Datasets
let departments = [
  {
    deptID: 'DEPT001',
    code: 'NANO',
    deptName: 'Nano Fertilizer & Bio-Tech Division',
    description: 'Pioneering Nano Urea & Nano DAP technology, bio-fertilizer production, and soil health innovation',
    employeeCount: 28,
  },
  {
    deptID: 'DEPT002',
    code: 'OPS',
    deptName: 'Plant Operations & Chemical Engineering',
    description: 'Urea and NPK manufacturing, plant engineering, industrial safety across Kalol, Phulpur, Kandla & Paradeep units',
    employeeCount: 45,
  },
  {
    deptID: 'DEPT003',
    code: 'FWES',
    deptName: 'Farmer Welfare & Extension Services',
    description: 'Cooperative network, Kisan Sewa Kendras, farmer training workshops, and rural agricultural development',
    employeeCount: 32,
  },
  {
    deptID: 'DEPT004',
    code: 'IT',
    deptName: 'Information Technology & Digital Co-op',
    description: 'IFFCO Bazar e-commerce, ERP infrastructure, cyber security, and smart cooperative portals',
    employeeCount: 22,
  },
  {
    deptID: 'DEPT005',
    code: 'FIN',
    deptName: 'Finance & Cooperative Accounts',
    description: 'Subsidy accounting, corporate treasury, auditing compliance, EPF management, and payroll',
    employeeCount: 18,
  },
  {
    deptID: 'DEPT006',
    code: 'HR',
    deptName: 'Human Resources & Corporate Governance',
    description: 'Employee relations, cooperative welfare schemes, talent acquisition, and safety compliance',
    employeeCount: 15,
  }
];

let positions = [
  {
    positionID: 'POS001',
    positionTitle: 'Nano Bio-Tech Research Scientist',
    deptID: 'DEPT001',
    deptName: 'Nano Fertilizer & Bio-Tech Division',
    description: 'Researches and formulates liquid Nano Urea and Bio-NPK solutions for optimal soil absorption',
    salaryMin: 75000,
    salaryMax: 110000,
    requirementsCount: 3,
    requirements: ['Ph.D / M.Sc in Agricultural Bio-Technology', '5+ years in fertilizer R&D', 'Nanotechnology patents experience']
  },
  {
    positionID: 'POS002',
    positionTitle: 'Chief Plant Operations Engineer',
    deptID: 'DEPT002',
    deptName: 'Plant Operations & Chemical Engineering',
    description: 'Oversees ammonia-urea synthesis plants, chemical reactors, machinery safety, and environmental emission standards',
    salaryMin: 85000,
    salaryMax: 130000,
    requirementsCount: 4,
    requirements: ['B.E. Chemical Engineering', 'Industrial Safety Specialist Certification', '8+ years plant leadership', 'Hazmat management']
  },
  {
    positionID: 'POS003',
    positionTitle: 'Farmer Extension & Agronomy Officer',
    deptID: 'DEPT003',
    deptName: 'Farmer Welfare & Extension Services',
    description: 'Conducts field soil testing drives, farmer advisory sessions, and coordinates Kisan Sewa Kendra distribution',
    salaryMin: 55000,
    salaryMax: 85000,
    requirementsCount: 3,
    requirements: ['B.Sc / M.Sc Agriculture', 'Agronomy & Soil Science expertise', 'Fluency in regional languages']
  },
  {
    positionID: 'POS004',
    positionTitle: 'Senior HR Manager - Employee Welfare',
    deptID: 'DEPT006',
    deptName: 'Human Resources & Corporate Governance',
    description: 'Manages industrial labor relations, staff health insurance, EPF, training workshops, and performance appraisals',
    salaryMin: 70000,
    salaryMax: 105000,
    requirementsCount: 3,
    requirements: ['MBA in HR Management', '6+ years in PSU/Cooperative sector HR', 'Industrial Disputes Act knowledge']
  },
  {
    positionID: 'POS005',
    positionTitle: 'Lead Software Architect',
    deptID: 'DEPT004',
    deptName: 'Information Technology & Digital Co-op',
    description: 'Architects enterprise ERP microservices, IFFCO Kisan mobile app backend, and supply chain portal',
    salaryMin: 80000,
    salaryMax: 120000,
    requirementsCount: 3,
    requirements: ['B.Tech / M.Tech Computer Science', 'React, Node.js & Cloud Infrastructure', '5+ years enterprise dev']
  }
];

let employees = [
  {
    empID: 'IFFCO-1024',
    name: 'Dr. Ramesh Chandra Patel',
    dob: '1984-06-15',
    email: 'rc.patel@iffco.in',
    phone: '+91 98765 12340',
    address: 'Block A-4, IFFCO Township, Kalol Unit, Gandhinagar, Gujarat',
    deptID: 'DEPT001',
    deptName: 'Nano Fertilizer & Bio-Tech Division',
    positionID: 'POS001',
    positionName: 'Nano Bio-Tech Research Scientist',
    joinDate: '12 Mar 2018',
    status: 'Active',
    basicPay: 88000,
    allowances: 18000,
    deductions: 7500,
  },
  {
    empID: 'IFFCO-2048',
    name: 'Vikram Singh Shekhawat',
    dob: '1982-11-20',
    email: 'vikram.shekhawat@iffco.in',
    phone: '+91 98123 45678',
    address: 'Type-IV Officers Colony, Phulpur Plant Complex, Prayagraj, UP',
    deptID: 'DEPT002',
    deptName: 'Plant Operations & Chemical Engineering',
    positionID: 'POS002',
    positionName: 'Chief Plant Operations Engineer',
    joinDate: '05 Jan 2016',
    status: 'Active',
    basicPay: 95000,
    allowances: 22000,
    deductions: 8200,
  },
  {
    empID: 'IFFCO-3088',
    name: 'Ananya Sharma',
    dob: '1990-08-14',
    email: 'ananya.sharma@iffco.in',
    phone: '+91 97654 32109',
    address: 'IFFCO Sadan, C-1 District Centre, Saket, New Delhi',
    deptID: 'DEPT006',
    deptName: 'Human Resources & Corporate Governance',
    positionID: 'POS004',
    positionName: 'Senior HR Manager - Employee Welfare',
    joinDate: '18 Jul 2020',
    status: 'Active',
    basicPay: 78000,
    allowances: 15000,
    deductions: 6200,
  },
  {
    empID: 'IFFCO-4012',
    name: 'Suresh Kumar Verma',
    dob: '1989-03-25',
    email: 'suresh.verma@iffco.in',
    phone: '+91 96543 21098',
    address: 'Kisan Sewa Hub, Aonla Unit, Bareilly, Uttar Pradesh',
    deptID: 'DEPT003',
    deptName: 'Farmer Welfare & Extension Services',
    positionID: 'POS003',
    positionName: 'Farmer Extension & Agronomy Officer',
    joinDate: '10 Feb 2021',
    status: 'Active',
    basicPay: 68000,
    allowances: 12500,
    deductions: 5100,
  },
  {
    empID: 'IFFCO-5034',
    name: 'Rajeshwari Sundaram',
    dob: '1993-09-10',
    email: 'r.sundaram@iffco.in',
    phone: '+91 95432 10987',
    address: 'IFFCO Marine Complex, Paradeep Port, Jagatsinghpur, Odisha',
    deptID: 'DEPT005',
    deptName: 'Finance & Cooperative Accounts',
    positionID: 'POS005',
    positionName: 'Lead Software Architect',
    joinDate: '01 Jun 2022',
    status: 'On Leave',
    basicPay: 82000,
    allowances: 16000,
    deductions: 6800,
  },
  {
    empID: 'IFFCO-6078',
    name: 'Pankaj Kumar Mishra',
    dob: '1995-12-05',
    email: 'pankaj.mishra@iffco.in',
    phone: '+91 94321 09876',
    address: 'IFFCO Township, Kandla Unit, Gandhidham, Kutch, Gujarat',
    deptID: 'DEPT004',
    deptName: 'Information Technology & Digital Co-op',
    positionID: 'POS005',
    positionName: 'Software Engineer',
    joinDate: '15 Aug 2023',
    status: 'Active',
    basicPay: 64000,
    allowances: 11000,
    deductions: 4800,
  }
];

let attendance = [
  {
    attendanceID: 'ATT-1001',
    empID: 'IFFCO-1024',
    empName: 'Dr. Ramesh Chandra Patel',
    deptName: 'Nano Fertilizer & Bio-Tech Division',
    date: 'Aug 14, 2025',
    status: 'Present',
    checkIn: '08:45 AM',
    checkOut: '05:30 PM',
    hours: '8.75h',
    notes: 'Kalol R&D Lab shift',
  },
  {
    attendanceID: 'ATT-1002',
    empID: 'IFFCO-2048',
    empName: 'Vikram Singh Shekhawat',
    deptName: 'Plant Operations & Chemical Engineering',
    date: 'Aug 14, 2025',
    status: 'Present',
    checkIn: '08:00 AM',
    checkOut: '04:30 PM',
    hours: '8.50h',
    notes: 'Phulpur Ammonia Unit 1 inspection',
  },
  {
    attendanceID: 'ATT-1003',
    empID: 'IFFCO-3088',
    empName: 'Ananya Sharma',
    deptName: 'Human Resources & Corporate Governance',
    date: 'Aug 14, 2025',
    status: 'Present',
    checkIn: '09:00 AM',
    checkOut: '06:00 PM',
    hours: '9.00h',
    notes: 'Saket Corporate HQ',
  }
];

let salaries = [
  {
    salaryID: 'SAL-8001',
    empID: 'IFFCO-1024',
    empName: 'Dr. Ramesh Chandra Patel',
    deptName: 'Nano Fertilizer & Bio-Tech Division',
    month: 'August 2025',
    basicPay: 88000,
    allowances: 18000,
    deductions: 7500,
    netPay: 98500,
    status: 'Paid',
    paymentDate: 'Aug 01, 2025',
  },
  {
    salaryID: 'SAL-8002',
    empID: 'IFFCO-2048',
    empName: 'Vikram Singh Shekhawat',
    deptName: 'Plant Operations & Chemical Engineering',
    month: 'August 2025',
    basicPay: 95000,
    allowances: 22000,
    deductions: 8200,
    netPay: 108800,
    status: 'Paid',
    paymentDate: 'Aug 01, 2025',
  }
];

let activities = [
  {
    id: 'ACT-9001',
    type: 'Employee Added',
    title: 'New Scientist Onboarded',
    description: 'Dr. Ramesh Chandra Patel joined Nano Bio-Tech Research Lab, Kalol Unit',
    timestamp: 'Aug 14, 2025 11:37 AM',
  },
  {
    id: 'ACT-9002',
    type: 'Salary Processed',
    title: 'Monthly Payroll Disbursed',
    description: 'August 2025 salary & Dearness Allowance disbursed for all active plant employees',
    timestamp: 'Aug 14, 2025 10:20 AM',
  }
];

const users = [
  {
    userID: 'USR-IFFCO-01',
    username: 'admin',
    name: 'Ananya Sharma (HR Head)',
    role: 'HR Manager',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
  },
  {
    userID: 'USR-IFFCO-02',
    username: 'patel',
    name: 'Dr. Ramesh Chandra Patel',
    role: 'Employee',
    empID: 'IFFCO-1024',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
  }
];

let isMongoConnected = false;

async function initMongoDB() {
  let mongoUri = process.env.MONGODB_URI?.trim();

  // Remove surrounding quotes if present
  if (mongoUri && ((mongoUri.startsWith('"') && mongoUri.endsWith('"')) || (mongoUri.startsWith("'") && mongoUri.endsWith("'")))) {
    mongoUri = mongoUri.slice(1, -1).trim();
  }

  if (!mongoUri || (!mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://'))) {
    console.log('MONGODB_URI not provided or invalid format. MERN server running with Mongoose schemas & in-memory document store.');
    return;
  }

  try {
    await mongoose.connect(mongoUri);
    isMongoConnected = true;
    console.log('Successfully connected to MongoDB Atlas / Database!');

    // Seed database if empty
    const empCount = await EmployeeModel.countDocuments();
    if (empCount === 0) {
      console.log('Seeding initial MERN datasets into MongoDB collections...');
      await DepartmentModel.insertMany(departments as any);
      await PositionModel.insertMany(positions as any);
      await EmployeeModel.insertMany(employees as any);
      await AttendanceModel.insertMany(attendance as any);
      await SalaryModel.insertMany(salaries as any);
      await ActivityModel.insertMany(activities as any);
      await UserModel.insertMany(users as any);
      console.log('MongoDB successfully seeded.');
    }
  } catch (err) {
    console.warn('MongoDB Connection error (falling back to document store):', err);
  }
}

export const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize DB Connection
initMongoDB();

// API Routes
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    stack: 'MERN (MongoDB, Express, React, Node.js)',
    database: isMongoConnected ? 'MongoDB (Connected via Mongoose)' : 'MongoDB (Mongoose Schemas Ready)',
    timestamp: new Date().toISOString()
  });
});

  // Database Management: Clear All Data (To test pure real data entry)
  app.post('/api/database/clear-all', async (_req, res) => {
    if (isMongoConnected) {
      try {
        await EmployeeModel.deleteMany({});
        await DepartmentModel.deleteMany({});
        await PositionModel.deleteMany({});
        await AttendanceModel.deleteMany({});
        await SalaryModel.deleteMany({});
        await ActivityModel.deleteMany({});
      } catch {}
    }
    employees = [];
    departments = [];
    positions = [];
    attendance = [];
    salaries = [];
    activities = [];
    res.json({ success: true, message: 'All database collections cleared. System ready for real data entry.' });
  });

  // Auth
  app.post('/api/auth/login', async (req, res) => {
    const { username } = req.body;
    try {
      if (isMongoConnected) {
        const found = await UserModel.findOne({ username: new RegExp(`^${username}$`, 'i') } as any);
        if (found) return res.json({ success: true, user: found });
      }
    } catch {}

    const user = users.find((u) => u.username.toLowerCase() === (username || '').toLowerCase());
    if (user) {
      res.json({ success: true, user });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  });

  // Employees API
  app.get('/api/employees', async (_req, res) => {
    if (isMongoConnected) {
      try {
        const docs = await EmployeeModel.find().sort({ createdAt: -1 });
        return res.json(docs);
      } catch {}
    }
    res.json(employees);
  });

  app.post('/api/employees', async (req, res) => {
    const newEmp = req.body;
    if (isMongoConnected) {
      try {
        const created = await EmployeeModel.create(newEmp);
        await DepartmentModel.updateOne({ deptName: newEmp.deptName }, { $inc: { employeeCount: 1 } });
        
        const newSal = {
          salaryID: `SAL-${Math.floor(1000 + Math.random() * 9000)}`,
          empID: newEmp.empID,
          empName: newEmp.name,
          deptName: newEmp.deptName,
          month: 'August 2025',
          basicPay: newEmp.basicPay || 75000,
          allowances: newEmp.allowances || 15000,
          deductions: newEmp.deductions || 6000,
          netPay: (newEmp.basicPay || 75000) + (newEmp.allowances || 15000) - (newEmp.deductions || 6000),
          status: 'Paid',
          paymentDate: 'Aug 14, 2025',
        };
        await SalaryModel.create(newSal);

        await ActivityModel.create({
          id: `ACT-${Math.floor(1000 + Math.random() * 9000)}`,
          type: 'Employee Added',
          title: 'Officer Onboarded',
          description: `New officer ${newEmp.name} joined ${newEmp.deptName}`,
          timestamp: new Date().toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        });

        return res.status(201).json(created);
      } catch (e) {
        console.warn('Mongo create error:', e);
      }
    }

    employees.unshift(newEmp);

    // Increment dept employee count
    departments = departments.map((d) =>
      d.deptName === newEmp.deptName ? { ...d, employeeCount: d.employeeCount + 1 } : d
    );

    // Default salary entry
    const newSal = {
      salaryID: `SAL-${Math.floor(1000 + Math.random() * 9000)}`,
      empID: newEmp.empID,
      empName: newEmp.name,
      deptName: newEmp.deptName,
      month: 'August 2025',
      basicPay: newEmp.basicPay || 75000,
      allowances: newEmp.allowances || 15000,
      deductions: newEmp.deductions || 6000,
      netPay: (newEmp.basicPay || 75000) + (newEmp.allowances || 15000) - (newEmp.deductions || 6000),
      status: 'Paid',
      paymentDate: 'Aug 14, 2025',
    };
    salaries.unshift(newSal);

    // Log Activity
    activities.unshift({
      id: `ACT-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'Employee Added',
      title: 'Officer Onboarded',
      description: `New officer ${newEmp.name} joined ${newEmp.deptName}`,
      timestamp: new Date().toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    });

    res.status(201).json(newEmp);
  });

  app.put('/api/employees/:id', async (req, res) => {
    const { id } = req.params;
    const updated = req.body;
    if (isMongoConnected) {
      try {
        await EmployeeModel.updateOne({ empID: id }, { $set: updated });
        return res.json({ success: true, employee: updated });
      } catch {}
    }

    employees = employees.map((e) => (e.empID === id ? { ...e, ...updated } : e));
    res.json({ success: true, employee: updated });
  });

  app.delete('/api/employees/:id', async (req, res) => {
    const { id } = req.params;
    if (isMongoConnected) {
      try {
        const emp = await EmployeeModel.findOne({ empID: id } as any);
        if (emp) {
          await EmployeeModel.deleteOne({ empID: id } as any);
          await DepartmentModel.updateOne({ deptName: (emp as any).deptName } as any, { $inc: { employeeCount: -1 } } as any);
        }
        return res.json({ success: true });
      } catch {}
    }

    const emp = employees.find((e) => e.empID === id);
    if (emp) {
      employees = employees.filter((e) => e.empID !== id);
      departments = departments.map((d) =>
        d.deptName === emp.deptName ? { ...d, employeeCount: Math.max(0, d.employeeCount - 1) } : d
      );
    }
    res.json({ success: true });
  });

  // Departments API
  app.get('/api/departments', async (_req, res) => {
    if (isMongoConnected) {
      try {
        const docs = await DepartmentModel.find();
        return res.json(docs);
      } catch {}
    }
    res.json(departments);
  });

  app.post('/api/departments', async (req, res) => {
    const newDept = req.body;
    if (isMongoConnected) {
      try {
        const created = await DepartmentModel.create(newDept);
        return res.status(201).json(created);
      } catch {}
    }
    departments.push(newDept);
    res.status(201).json(newDept);
  });

  app.put('/api/departments/:id', async (req, res) => {
    const { id } = req.params;
    const updated = req.body;
    if (isMongoConnected) {
      try {
        await DepartmentModel.updateOne({ deptID: id }, { $set: updated });
        return res.json({ success: true, department: updated });
      } catch {}
    }
    departments = departments.map((d) => (d.deptID === id ? { ...d, ...updated } : d));
    res.json({ success: true, department: updated });
  });

  app.delete('/api/departments/:id', async (req, res) => {
    const { id } = req.params;
    if (isMongoConnected) {
      try {
        await DepartmentModel.deleteOne({ deptID: id });
        return res.json({ success: true });
      } catch {}
    }
    departments = departments.filter((d) => d.deptID !== id);
    res.json({ success: true });
  });

  // Positions API
  app.get('/api/positions', async (_req, res) => {
    if (isMongoConnected) {
      try {
        const docs = await PositionModel.find();
        return res.json(docs);
      } catch {}
    }
    res.json(positions);
  });

  app.post('/api/positions', async (req, res) => {
    const newPos = req.body;
    if (isMongoConnected) {
      try {
        const created = await PositionModel.create(newPos);
        return res.status(201).json(created);
      } catch {}
    }
    positions.push(newPos);
    res.status(201).json(newPos);
  });

  app.put('/api/positions/:id', async (req, res) => {
    const { id } = req.params;
    const updated = req.body;
    if (isMongoConnected) {
      try {
        await PositionModel.updateOne({ positionID: id }, { $set: updated });
        return res.json({ success: true, position: updated });
      } catch {}
    }
    positions = positions.map((p) => (p.positionID === id ? { ...p, ...updated } : p));
    res.json({ success: true, position: updated });
  });

  app.delete('/api/positions/:id', async (req, res) => {
    const { id } = req.params;
    if (isMongoConnected) {
      try {
        await PositionModel.deleteOne({ positionID: id });
        return res.json({ success: true });
      } catch {}
    }
    positions = positions.filter((p) => p.positionID !== id);
    res.json({ success: true });
  });

  // Attendance API
  app.get('/api/attendance', async (_req, res) => {
    if (isMongoConnected) {
      try {
        const docs = await AttendanceModel.find().sort({ createdAt: -1 });
        return res.json(docs);
      } catch {}
    }
    res.json(attendance);
  });

  app.post('/api/attendance', async (req, res) => {
    const record = req.body;
    if (isMongoConnected) {
      try {
        const created = await AttendanceModel.create(record);
        await ActivityModel.create({
          id: `ACT-${Math.floor(1000 + Math.random() * 9000)}`,
          type: 'Attendance Marked',
          title: 'Biometric Shift Logged',
          description: `Marked ${record.status} for ${record.empName}`,
          timestamp: new Date().toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        });
        return res.status(201).json(created);
      } catch {}
    }

    attendance.unshift(record);
    activities.unshift({
      id: `ACT-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'Attendance Marked',
      title: 'Biometric Shift Logged',
      description: `Marked ${record.status} for ${record.empName}`,
      timestamp: new Date().toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    });

    res.status(201).json(record);
  });

  // Salary API
  app.get('/api/salaries', async (_req, res) => {
    if (isMongoConnected) {
      try {
        const docs = await SalaryModel.find().sort({ createdAt: -1 });
        return res.json(docs);
      } catch {}
    }
    res.json(salaries);
  });

  app.post('/api/salaries/process-all', async (_req, res) => {
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    if (isMongoConnected) {
      try {
        await SalaryModel.updateMany({}, { $set: { status: 'Paid', paymentDate: today } });
        const docs = await SalaryModel.find();
        
        const empCount = await EmployeeModel.countDocuments();
        await ActivityModel.create({
          id: `ACT-${Math.floor(1000 + Math.random() * 9000)}`,
          type: 'Salary Processed',
          title: 'Monthly Payroll Disbursed',
          description: `Processed payroll for ${empCount} officers`,
          timestamp: new Date().toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        });

        return res.json({ success: true, salaries: docs });
      } catch {}
    }

    salaries = salaries.map((s) => ({
      ...s,
      status: 'Paid',
      paymentDate: today,
    }));

    activities.unshift({
      id: `ACT-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'Salary Processed',
      title: 'Monthly Payroll Disbursed',
      description: `Processed payroll for ${employees.length} officers`,
      timestamp: new Date().toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    });

    res.json({ success: true, salaries });
  });

  // Activities API
  app.get('/api/activities', async (_req, res) => {
    if (isMongoConnected) {
      try {
        const docs = await ActivityModel.find().sort({ createdAt: -1 });
        return res.json(docs);
      } catch {}
    }
    res.json(activities);
  });

async function startServer() {
  // Vite Integration (for local dev / standalone server)
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MERN Express Backend running on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}
