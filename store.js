import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'db.json');

export function isDemoUser(userId) {
  if (!userId) return true;
  return userId === 'DEMO' || userId === 'USR-001' || userId === 'USR-002' || userId === 'USR-003';
}

const defaultCleanState = {
  users: [
    {
      id: "USR-001",
      name: "Dr. Sarah Mitchell",
      email: "admin@prr-health.org",
      password: "admin",
      role: "administrator",
      department: "Chief Medical Operations",
      phone: "+91 98765 43210"
    },
    {
      id: "USR-002",
      name: "Pharmacist Vignesh Raman",
      email: "staff@prr-health.org",
      password: "staff",
      role: "medical_staff",
      department: "Central Pharmacy Dispensary",
      phone: "+91 98401 23456"
    },
    {
      id: "USR-003",
      name: "Rajesh Kumar",
      email: "patient@prr-health.org",
      password: "patient",
      role: "patient",
      patientId: "PAT-2001",
      phone: "+91 94432 10987"
    }
  ],
  medicines: [
    {
      id: "MED-1001",
      ownerId: "DEMO",
      name: "Metformin Hydrochloride",
      genericName: "Metformin",
      strength: "500mg",
      category: "Antidiabetic",
      batchNumber: "BCH-2026-M44",
      availableQuantity: 18,
      minimumStockLevel: 50,
      dailyConsumptionRate: 6.2,
      unitPrice: 4.50,
      mfgDate: "2025-05-10",
      expiryDate: "2027-04-30",
      supplierId: "SUP-01",
      supplierName: "Apex Pharma Distributors",
      supplierContact: "+91 98111 22334",
      storageCondition: "Room Temperature (15-25°C)",
      rackLocation: "Rack A-04",
      status: "LOW_STOCK"
    },
    {
      id: "MED-1002",
      ownerId: "DEMO",
      name: "Amoxicillin Trihydrate",
      genericName: "Amoxicillin",
      strength: "500mg",
      category: "Antibiotic",
      batchNumber: "BCH-2025-A12",
      availableQuantity: 140,
      minimumStockLevel: 40,
      dailyConsumptionRate: 4.8,
      unitPrice: 8.75,
      mfgDate: "2024-11-20",
      expiryDate: "2026-11-28",
      supplierId: "SUP-02",
      supplierName: "Medisurge Life Sciences",
      supplierContact: "+91 98222 33445",
      storageCondition: "Dry place below 25°C",
      rackLocation: "Rack B-02",
      status: "NEARING_EXPIRY"
    },
    {
      id: "MED-1003",
      ownerId: "DEMO",
      name: "Atorvastatin Calcium",
      genericName: "Atorvastatin",
      strength: "20mg",
      category: "Cardiovascular",
      batchNumber: "BCH-2026-C89",
      availableQuantity: 0,
      minimumStockLevel: 30,
      dailyConsumptionRate: 3.5,
      unitPrice: 14.20,
      mfgDate: "2025-02-15",
      expiryDate: "2027-01-31",
      supplierId: "SUP-01",
      supplierName: "Apex Pharma Distributors",
      supplierContact: "+91 98111 22334",
      storageCondition: "Protect from light and moisture",
      rackLocation: "Rack C-01",
      status: "OUT_OF_STOCK"
    },
    {
      id: "MED-1004",
      ownerId: "DEMO",
      name: "Amlodipine Besylate",
      genericName: "Amlodipine",
      strength: "5mg",
      category: "Antihypertensive",
      batchNumber: "BCH-2026-H77",
      availableQuantity: 320,
      minimumStockLevel: 60,
      dailyConsumptionRate: 7.1,
      unitPrice: 3.80,
      mfgDate: "2025-08-01",
      expiryDate: "2028-07-31",
      supplierId: "SUP-03",
      supplierName: "CareBio Formulations",
      supplierContact: "+91 98333 44556",
      storageCondition: "Room Temperature (15-25°C)",
      rackLocation: "Rack A-02",
      status: "ADEQUATE"
    },
    {
      id: "MED-1005",
      ownerId: "DEMO",
      name: "Omeprazole Gastro-resistant",
      genericName: "Omeprazole",
      strength: "20mg",
      category: "Gastrointestinal",
      batchNumber: "BCH-2024-G30",
      availableQuantity: 85,
      minimumStockLevel: 45,
      dailyConsumptionRate: 5.0,
      unitPrice: 6.50,
      mfgDate: "2024-08-10",
      expiryDate: "2026-10-15",
      supplierId: "SUP-02",
      supplierName: "Medisurge Life Sciences",
      supplierContact: "+91 98222 33445",
      storageCondition: "Protect from moisture",
      rackLocation: "Rack D-03",
      status: "EXPIRED"
    },
    {
      id: "MED-1006",
      ownerId: "DEMO",
      name: "Paracetamol Tablet IP",
      genericName: "Paracetamol",
      strength: "650mg",
      category: "Analgesic & Antipyretic",
      batchNumber: "BCH-2026-P09",
      availableQuantity: 520,
      minimumStockLevel: 100,
      dailyConsumptionRate: 15.0,
      unitPrice: 2.10,
      mfgDate: "2026-01-10",
      expiryDate: "2028-12-31",
      supplierId: "SUP-03",
      supplierName: "CareBio Formulations",
      supplierContact: "+91 98333 44556",
      storageCondition: "Room Temperature (15-25°C)",
      rackLocation: "Rack A-01",
      status: "ADEQUATE"
    },
    {
      id: "MED-1007",
      ownerId: "DEMO",
      name: "Insulin Glargine Pen",
      genericName: "Insulin Glargine",
      strength: "100 IU/mL",
      category: "Antidiabetic",
      batchNumber: "BCH-2026-I55",
      availableQuantity: 12,
      minimumStockLevel: 25,
      dailyConsumptionRate: 2.1,
      unitPrice: 480.00,
      mfgDate: "2026-03-01",
      expiryDate: "2027-08-31",
      supplierId: "SUP-04",
      supplierName: "NovoBio Health Logix",
      supplierContact: "+91 98444 55667",
      storageCondition: "Refrigerate (2°C to 8°C)",
      rackLocation: "Cold Storage #1",
      status: "LOW_STOCK"
    },
    {
      id: "MED-1008",
      ownerId: "DEMO",
      name: "Azithromycin Tablets",
      genericName: "Azithromycin",
      strength: "500mg",
      category: "Antibiotic",
      batchNumber: "BCH-2025-Z21",
      availableQuantity: 65,
      minimumStockLevel: 30,
      dailyConsumptionRate: 3.2,
      unitPrice: 22.00,
      mfgDate: "2025-06-15",
      expiryDate: "2026-12-15",
      supplierId: "SUP-02",
      supplierName: "Medisurge Life Sciences",
      supplierContact: "+91 98222 33445",
      storageCondition: "Below 30°C",
      rackLocation: "Rack B-04",
      status: "NEARING_EXPIRY"
    },
    {
      id: "MED-1009",
      ownerId: "DEMO",
      name: "Levothyroxine Sodium",
      genericName: "Levothyroxine",
      strength: "50mcg",
      category: "Endocrine",
      batchNumber: "BCH-2026-T11",
      availableQuantity: 210,
      minimumStockLevel: 50,
      dailyConsumptionRate: 4.0,
      unitPrice: 3.20,
      mfgDate: "2026-02-10",
      expiryDate: "2028-02-28",
      supplierId: "SUP-01",
      supplierName: "Apex Pharma Distributors",
      supplierContact: "+91 98111 22334",
      storageCondition: "Room Temperature (15-25°C)",
      rackLocation: "Rack C-03",
      status: "ADEQUATE"
    },
    {
      id: "MED-1010",
      ownerId: "DEMO",
      name: "Salbutamol Inhaler CFC-Free",
      genericName: "Salbutamol",
      strength: "100mcg/dose",
      category: "Respiratory",
      batchNumber: "BCH-2026-S90",
      availableQuantity: 15,
      minimumStockLevel: 35,
      dailyConsumptionRate: 2.8,
      unitPrice: 145.00,
      mfgDate: "2025-09-01",
      expiryDate: "2027-06-30",
      supplierId: "SUP-04",
      supplierName: "NovoBio Health Logix",
      supplierContact: "+91 98444 55667",
      storageCondition: "Below 30°C, avoid direct sunlight",
      rackLocation: "Rack D-01",
      status: "LOW_STOCK"
    }
  ],
  patients: [
    {
      id: "PAT-2001",
      ownerId: "DEMO",
      name: "Rajesh Kumar",
      age: 58,
      gender: "Male",
      phone: "+91 94432 10987",
      email: "rajesh.k@gmail.com",
      address: "No. 14, Gandhi Road, Tiruchirappalli, TN",
      bloodGroup: "B+",
      registeredDate: "2025-04-12",
      adherenceRate: 92,
      prescriptions: [
        {
          id: "RX-501",
          medicineId: "MED-1001",
          medicineName: "Metformin Hydrochloride 500mg",
          dosage: "1 tablet with meals",
          frequency: "Twice daily",
          dailyUnits: 2,
          quantityDispensed: 60,
          quantityRemaining: 4,
          dispenseDate: "2026-10-14",
          lastRefillDate: "2026-10-14",
          nextRefillDate: "2026-11-12",
          status: "DUE_SOON"
        },
        {
          id: "RX-502",
          medicineId: "MED-1004",
          medicineName: "Amlodipine Besylate 5mg",
          dosage: "1 tablet in morning",
          frequency: "Once daily",
          dailyUnits: 1,
          quantityDispensed: 30,
          quantityRemaining: 12,
          dispenseDate: "2026-10-23",
          lastRefillDate: "2026-10-23",
          nextRefillDate: "2026-11-22",
          status: "SCHEDULED"
        }
      ]
    },
    {
      id: "PAT-2002",
      ownerId: "DEMO",
      name: "Lakshmi Narayanan",
      age: 64,
      gender: "Female",
      phone: "+91 98421 54321",
      email: "lakshmi.n@outlook.com",
      address: "24-B, Thillai Nagar, Trichy, TN",
      bloodGroup: "O+",
      registeredDate: "2025-01-20",
      adherenceRate: 85,
      prescriptions: [
        {
          id: "RX-503",
          medicineId: "MED-1003",
          medicineName: "Atorvastatin Calcium 20mg",
          dosage: "1 tablet at bedtime",
          frequency: "Once daily",
          dailyUnits: 1,
          quantityDispensed: 30,
          quantityRemaining: 0,
          dispenseDate: "2026-10-08",
          lastRefillDate: "2026-10-08",
          nextRefillDate: "2026-11-07",
          status: "OVERDUE"
        }
      ]
    },
    {
      id: "PAT-2003",
      ownerId: "DEMO",
      name: "Priya Sharma",
      age: 42,
      gender: "Female",
      phone: "+91 97890 12345",
      email: "priya.sharma99@yahoo.com",
      address: "7/108, K.K. Nagar, Trichy, TN",
      bloodGroup: "A+",
      registeredDate: "2025-07-15",
      adherenceRate: 98,
      prescriptions: [
        {
          id: "RX-504",
          medicineId: "MED-1009",
          medicineName: "Levothyroxine Sodium 50mcg",
          dosage: "1 tablet empty stomach",
          frequency: "Once daily",
          dailyUnits: 1,
          quantityDispensed: 100,
          quantityRemaining: 8,
          dispenseDate: "2026-08-10",
          lastRefillDate: "2026-08-10",
          nextRefillDate: "2026-11-18",
          status: "DUE_SOON"
        }
      ]
    },
    {
      id: "PAT-2004",
      ownerId: "DEMO",
      name: "Mohamed Farooq",
      age: 51,
      gender: "Male",
      phone: "+91 99402 77889",
      email: "farooq.m@gmail.com",
      address: "31, Cantonment Main Rd, Trichy, TN",
      bloodGroup: "AB+",
      registeredDate: "2025-09-02",
      adherenceRate: 78,
      prescriptions: [
        {
          id: "RX-505",
          medicineId: "MED-1007",
          medicineName: "Insulin Glargine Pen 100 IU/mL",
          dosage: "24 units subcutaneous bedtime",
          frequency: "Once daily",
          dailyUnits: 1,
          quantityDispensed: 3,
          quantityRemaining: 0,
          dispenseDate: "2026-10-10",
          lastRefillDate: "2026-10-10",
          nextRefillDate: "2026-11-10",
          status: "DUE_TODAY"
        }
      ]
    },
    {
      id: "PAT-2005",
      ownerId: "DEMO",
      name: "Ananya Sundaram",
      age: 35,
      gender: "Female",
      phone: "+91 96555 44332",
      email: "ananya.s@healthnet.org",
      address: "12, Srirangam North St, Trichy, TN",
      bloodGroup: "B+",
      registeredDate: "2026-02-18",
      adherenceRate: 95,
      prescriptions: [
        {
          id: "RX-506",
          medicineId: "MED-1010",
          medicineName: "Salbutamol Inhaler CFC-Free 100mcg",
          dosage: "2 puffs as needed / twice daily",
          frequency: "Twice daily",
          dailyUnits: 2,
          quantityDispensed: 1,
          quantityRemaining: 1,
          dispenseDate: "2026-10-25",
          lastRefillDate: "2026-10-25",
          nextRefillDate: "2026-11-25",
          status: "SCHEDULED"
        }
      ]
    }
  ],
  reminders: [
    {
      id: "REM-3001",
      ownerId: "DEMO",
      patientId: "PAT-2002",
      patientName: "Lakshmi Narayanan",
      phone: "+91 98421 54321",
      medicineName: "Atorvastatin Calcium 20mg",
      dueDate: "2026-11-07",
      daysDelta: -3,
      status: "OVERDUE",
      urgency: "HIGH",
      message: "URGENT: Your Atorvastatin 20mg refill was due on 07-Nov-2026. Please visit PRR Pharmacy or request delivery to avoid cardiovascular risk.",
      channel: "SMS",
      lastSent: "2026-11-08 09:30 AM"
    },
    {
      id: "REM-3002",
      ownerId: "DEMO",
      patientId: "PAT-2004",
      patientName: "Mohamed Farooq",
      phone: "+91 99402 77889",
      medicineName: "Insulin Glargine Pen 100 IU/mL",
      dueDate: "2026-11-10",
      daysDelta: 0,
      status: "DUE_TODAY",
      urgency: "CRITICAL",
      message: "TODAY'S REFILL: Mohamed, your Insulin Glargine pen is due for refill today (10-Nov-2026). Ensure continuous glycemic control.",
      channel: "SMS + WhatsApp",
      lastSent: "2026-11-10 08:00 AM"
    },
    {
      id: "REM-3003",
      ownerId: "DEMO",
      patientId: "PAT-2001",
      patientName: "Rajesh Kumar",
      phone: "+91 94432 10987",
      medicineName: "Metformin Hydrochloride 500mg",
      dueDate: "2026-11-12",
      daysDelta: 2,
      status: "UPCOMING",
      urgency: "MEDIUM",
      message: "REFILL REMINDER: Rajesh, you have 4 tablets (~2 days supply) remaining of Metformin 500mg. Scheduled refill date: 12-Nov-2026.",
      channel: "SMS",
      lastSent: "2026-11-09 11:15 AM"
    },
    {
      id: "REM-3004",
      ownerId: "DEMO",
      patientId: "PAT-2003",
      patientName: "Priya Sharma",
      phone: "+91 97890 12345",
      medicineName: "Levothyroxine Sodium 50mcg",
      dueDate: "2026-11-18",
      daysDelta: 8,
      status: "SCHEDULED",
      urgency: "LOW",
      message: "UPCOMING REFILL: Priya, your Levothyroxine 50mcg is scheduled for refill on 18-Nov-2026 (8 days remaining).",
      channel: "Email",
      lastSent: null
    }
  ],
  suppliers: [
    {
      id: "SUP-01",
      name: "Apex Pharma Distributors",
      contactPerson: "K. Murali",
      phone: "+91 98111 22334",
      email: "orders@apexpharma.in",
      address: "Trichy Central Logistics Park, TN",
      leadTimeDays: 2,
      reliabilityScore: 97
    },
    {
      id: "SUP-02",
      name: "Medisurge Life Sciences",
      contactPerson: "Dr. Deepa Nair",
      phone: "+91 98222 33445",
      email: "supply@medisurge.com",
      address: "SIDCO Industrial Estate, Trichy, TN",
      leadTimeDays: 3,
      reliabilityScore: 92
    },
    {
      id: "SUP-03",
      name: "CareBio Formulations",
      contactPerson: "P. Rengarajan",
      phone: "+91 98333 44556",
      email: "carebio.tn@gmail.com",
      address: "Pudur Ring Road, Trichy, TN",
      leadTimeDays: 1,
      reliabilityScore: 99
    },
    {
      id: "SUP-04",
      name: "NovoBio Health Logix",
      contactPerson: "S. Anand",
      phone: "+91 98444 55667",
      email: "dispatch@novobio.org",
      address: "Cold Chain Hub, Thuvakudi, Trichy, TN",
      leadTimeDays: 4,
      reliabilityScore: 95
    }
  ],
  rawUnprocessedData: [
    {
      rawId: "RAW-01",
      medicineName: "metformin hcl   500mg ",
      quantity: "18",
      minLevel: "50",
      batch: "BCH-2026-M44",
      expiry: "2027/04/30",
      patientName: " Rajesh  Kumar ",
      dosage: "500mg",
      refillDate: "12-11-2026",
      anomaly: "Inconsistent whitespace, slash date format"
    },
    {
      rawId: "RAW-02",
      medicineName: "Amoxicillin 500mg",
      quantity: "140",
      minLevel: "40",
      batch: "BCH-2025-A12",
      expiry: "2026-11-28",
      patientName: "N/A",
      dosage: "N/A",
      refillDate: "",
      anomaly: "Missing patient dosage fields"
    },
    {
      rawId: "RAW-03",
      medicineName: "Amoxicillin 500mg",
      quantity: "140",
      minLevel: "40",
      batch: "BCH-2025-A12",
      expiry: "2026-11-28",
      patientName: "N/A",
      dosage: "N/A",
      refillDate: "",
      anomaly: "Duplicate raw transaction batch"
    },
    {
      rawId: "RAW-04",
      medicineName: "atorvastatin  calcium",
      quantity: "-5",
      minLevel: "30",
      batch: "BCH-2026-C89",
      expiry: "2027-01-31",
      patientName: "Lakshmi Narayanan",
      dosage: "20mg",
      refillDate: "2026-11-07",
      anomaly: "Negative quantity recorded in manual entry (-5)"
    },
    {
      rawId: "RAW-05",
      medicineName: "Insulin Glargine Pen",
      quantity: "12",
      minLevel: "25",
      batch: "",
      expiry: "2027-08-31",
      patientName: "Mohamed Farooq",
      dosage: "100 IU/mL",
      refillDate: "2026-11-10",
      anomaly: "Missing batch number"
    }
  ],
  restockOrders: [
    {
      orderId: "PO-2026-001",
      ownerId: "DEMO",
      medicineId: "MED-1003",
      medicineName: "Atorvastatin Calcium 20mg",
      orderedQuantity: 100,
      supplierName: "Apex Pharma Distributors",
      status: "ORDERED",
      orderDate: "2026-11-09",
      expectedDelivery: "2026-11-12",
      urgency: "CRITICAL"
    },
    {
      orderId: "PO-2026-002",
      ownerId: "DEMO",
      medicineId: "MED-1001",
      medicineName: "Metformin Hydrochloride 500mg",
      orderedQuantity: 150,
      supplierName: "Apex Pharma Distributors",
      status: "APPROVED",
      orderDate: "2026-11-10",
      expectedDelivery: "2026-11-13",
      urgency: "HIGH"
    }
  ],
  auditLogs: [
    {
      id: "LOG-01",
      timestamp: "2026-11-10 08:00:15",
      user: "System Daemon",
      action: "DECISION_TREE_CLASSIFICATION_RUN",
      details: "Evaluated 10 medicines: 1 Out of Stock, 4 Low Stock, 2 Nearing Expiry, 1 Expired, 3 Adequate"
    },
    {
      id: "LOG-02",
      timestamp: "2026-11-10 08:30:22",
      user: "System Daemon",
      action: "PATIENT_REFILL_SCHEDULE_CHECK",
      details: "Triggered 4 reminder alerts: 1 Overdue, 1 Due Today, 1 Upcoming in 2 days, 1 Scheduled"
    }
  ]
};

class Store {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      if (fs.existsSync(DB_PATH)) {
        const raw = fs.readFileSync(DB_PATH, 'utf-8');
        const parsed = JSON.parse(raw);
        return {
          ...defaultCleanState,
          ...parsed,
          users: parsed.users?.length ? parsed.users : defaultCleanState.users,
          medicines: parsed.medicines || defaultCleanState.medicines,
          patients: parsed.patients || defaultCleanState.patients,
          reminders: parsed.reminders || defaultCleanState.reminders,
          suppliers: parsed.suppliers || defaultCleanState.suppliers,
          restockOrders: parsed.restockOrders || defaultCleanState.restockOrders,
          auditLogs: parsed.auditLogs || defaultCleanState.auditLogs
        };
      }
    } catch (e) {
      console.warn("Could not read db.json, using default clean state:", e.message);
    }
    this.save(defaultCleanState);
    return defaultCleanState;
  }

  save(newData) {
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(newData || this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error("Error saving db.json:", e.message);
    }
  }

  get(key) {
    return this.data[key] || [];
  }

  set(key, val) {
    this.data[key] = val;
    this.save();
  }

  getUserMedicines(userId) {
    const list = this.data.medicines || [];
    if (isDemoUser(userId)) {
      return list.filter(m => !m.ownerId || m.ownerId === 'DEMO');
    }
    return list.filter(m => m.ownerId === userId);
  }

  getUserPatients(userId) {
    const list = this.data.patients || [];
    if (isDemoUser(userId)) {
      return list.filter(p => !p.ownerId || p.ownerId === 'DEMO');
    }
    return list.filter(p => p.ownerId === userId);
  }

  getUserReminders(userId) {
    const list = this.data.reminders || [];
    if (isDemoUser(userId)) {
      return list.filter(r => !r.ownerId || r.ownerId === 'DEMO');
    }
    return list.filter(r => r.ownerId === userId);
  }

  getUserRestockOrders(userId) {
    const list = this.data.restockOrders || [];
    if (isDemoUser(userId)) {
      return list.filter(o => !o.ownerId || o.ownerId === 'DEMO');
    }
    return list.filter(o => o.ownerId === userId);
  }

  addAuditLog(user, action, details) {
    const logs = this.data.auditLogs || [];
    const newLog = {
      id: `LOG-${String(logs.length + 1).padStart(3, '0')}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: user || 'System',
      action,
      details
    };
    logs.unshift(newLog);
    if (logs.length > 50) logs.pop();
    this.data.auditLogs = logs;
    this.save();
  }
}

export const store = new Store();
