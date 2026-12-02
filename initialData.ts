import { Medicine, Patient, RefillReminder, User, DecisionTreeNode, FeatureImportance } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: "USR-001",
    name: "Dr. Sarah Mitchell",
    email: "admin@prr-health.org",
    role: "administrator",
    department: "Chief Medical Operations",
    phone: "+91 98765 43210"
  },
  {
    id: "USR-002",
    name: "Pharmacist Vignesh Raman",
    email: "staff@prr-health.org",
    role: "medical_staff",
    department: "Central Pharmacy Dispensary",
    phone: "+91 98401 23456"
  },
  {
    id: "USR-003",
    name: "Rajesh Kumar",
    email: "patient@prr-health.org",
    role: "patient",
    patientId: "PAT-2001",
    phone: "+91 94432 10987"
  }
];

export const INITIAL_MEDICINES: Medicine[] = [
  {
    id: "MED-1001",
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
    status: "LOW_STOCK",
    clinicalStatus: "LOW_STOCK", dmtClassification: "LOW_STOCK",
    dmtPriority: "HIGH",
    daysToExpiry: 171,
    estimatedDaysOfSupply: 3
  },
  {
    id: "MED-1002",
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
    status: "NEARING_EXPIRY",
    clinicalStatus: "NEARING_EXPIRY", dmtClassification: "NEARING_EXPIRY",
    dmtPriority: "HIGH",
    daysToExpiry: 18,
    estimatedDaysOfSupply: 29
  },
  {
    id: "MED-1003",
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
    status: "OUT_OF_STOCK",
    clinicalStatus: "OUT_OF_STOCK", dmtClassification: "OUT_OF_STOCK",
    dmtPriority: "EMERGENCY",
    daysToExpiry: 82,
    estimatedDaysOfSupply: 0
  },
  {
    id: "MED-1004",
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
    status: "ADEQUATE",
    clinicalStatus: "ADEQUATE", dmtClassification: "ADEQUATE",
    dmtPriority: "NORMAL",
    daysToExpiry: 628,
    estimatedDaysOfSupply: 45
  },
  {
    id: "MED-1005",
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
    status: "EXPIRED",
    clinicalStatus: "EXPIRED", dmtClassification: "EXPIRED",
    dmtPriority: "CRITICAL",
    daysToExpiry: -26,
    estimatedDaysOfSupply: 17
  },
  {
    id: "MED-1006",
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
    status: "ADEQUATE",
    clinicalStatus: "ADEQUATE", dmtClassification: "ADEQUATE",
    dmtPriority: "NORMAL",
    daysToExpiry: 781,
    estimatedDaysOfSupply: 35
  },
  {
    id: "MED-1007",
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
    status: "LOW_STOCK",
    clinicalStatus: "LOW_STOCK", dmtClassification: "LOW_STOCK",
    dmtPriority: "HIGH",
    daysToExpiry: 294,
    estimatedDaysOfSupply: 6
  },
  {
    id: "MED-1008",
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
    status: "NEARING_EXPIRY",
    clinicalStatus: "NEARING_EXPIRY", dmtClassification: "NEARING_EXPIRY",
    dmtPriority: "HIGH",
    daysToExpiry: 35,
    estimatedDaysOfSupply: 20
  },
  {
    id: "MED-1009",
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
    status: "ADEQUATE",
    clinicalStatus: "ADEQUATE", dmtClassification: "ADEQUATE",
    dmtPriority: "NORMAL",
    daysToExpiry: 475,
    estimatedDaysOfSupply: 52
  },
  {
    id: "MED-1010",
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
    status: "LOW_STOCK",
    clinicalStatus: "LOW_STOCK", dmtClassification: "LOW_STOCK",
    dmtPriority: "HIGH",
    daysToExpiry: 232,
    estimatedDaysOfSupply: 5
  }
];

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: "PAT-2001",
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
];

export const INITIAL_REMINDERS: RefillReminder[] = [
  {
    id: "REM-3001",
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
    patientId: "PAT-2003",
    patientName: "Priya Sharma",
    phone: "+91 97890 12345",
    medicineName: "Levothyroxine Sodium 50mcg",
    dueDate: "2026-11-18",
    daysDelta: 8,
    status: "DUE_SOON",
    urgency: "LOW",
    message: "UPCOMING REFILL: Priya, your Levothyroxine 50mcg is scheduled for refill on 18-Nov-2026 (8 days remaining).",
    channel: "Email",
    lastSent: null
  }
];

export const INITIAL_DECISION_TREE: DecisionTreeNode = {
  name: "Root: Medical Inventory Classification",
  condition: "Evaluate daysToExpiry <= 0",
  attribute: "daysToExpiry",
  threshold: 0,
  samples: 100,
  entropy: 1.84,
  children: [
    {
      name: "Leaf: Expired Medicine",
      condition: "TRUE",
      classification: "EXPIRED",
      action: "Quarantine & Safe Disposal",
      badgeColor: "danger",
      samples: 10,
      confidence: "100%"
    },
    {
      name: "Node 1: Stock Quantity Check",
      condition: "FALSE -> Check availableQuantity <= 0",
      attribute: "availableQuantity",
      threshold: 0,
      samples: 90,
      entropy: 1.45,
      children: [
        {
          name: "Leaf: Out of Stock",
          condition: "TRUE",
          classification: "OUT_OF_STOCK",
          action: "Emergency Supplier Reorder",
          badgeColor: "critical",
          samples: 12,
          confidence: "99%"
        },
        {
          name: "Node 2: Min Stock Buffer Check",
          condition: "FALSE -> Check availableQuantity <= minimumStockLevel",
          attribute: "availableQuantity vs minStockLevel",
          threshold: "minStockLevel",
          samples: 78,
          entropy: 1.12,
          children: [
            {
              name: "Leaf: Low Stock",
              condition: "TRUE",
              classification: "LOW_STOCK",
              action: "Generate Restock Purchase Order",
              badgeColor: "warning",
              samples: 28,
              confidence: "93%"
            },
            {
              name: "Node 3: Expiry Proximity Check",
              condition: "FALSE -> Check daysToExpiry <= 30",
              attribute: "daysToExpiry",
              threshold: 30,
              samples: 50,
              entropy: 0.76,
              children: [
                {
                  name: "Leaf: Nearing Expiry",
                  condition: "TRUE",
                  classification: "NEARING_EXPIRY",
                  action: "FIFO Priority Dispense / Discount",
                  badgeColor: "amber",
                  samples: 15,
                  confidence: "91%"
                },
                {
                  name: "Leaf: Adequate Stock",
                  condition: "FALSE",
                  classification: "ADEQUATE",
                  action: "Maintain Standard Routine",
                  badgeColor: "success",
                  samples: 35,
                  confidence: "96%"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

export const INITIAL_FEATURES: FeatureImportance[] = [
  {
    feature: "availableQuantity",
    displayName: "Available Stock Quantity",
    importanceScore: 0.38,
    percentage: "38%",
    category: "Inventory Core",
    description: "Primary determinant for immediate stock out & low stock classification"
  },
  {
    feature: "minimumStockLevel",
    displayName: "Minimum Stock Buffer Level",
    importanceScore: 0.24,
    percentage: "24%",
    category: "Threshold Metric",
    description: "Safety threshold baseline configured per medicine category"
  },
  {
    feature: "daysToExpiry",
    displayName: "Days Remaining to Expiry",
    importanceScore: 0.19,
    percentage: "19%",
    category: "Shelf-Life Metric",
    description: "Crucial for preventing administration of expired pharmaceuticals"
  },
  {
    feature: "dailyConsumptionRate",
    displayName: "Average Daily Consumption Rate",
    importanceScore: 0.12,
    percentage: "12%",
    category: "Usage Pattern",
    description: "Historical velocity of prescriptions dispensing per day"
  },
  {
    feature: "patientAdherenceRate",
    displayName: "Patient Refill Adherence Rate",
    importanceScore: 0.07,
    percentage: "7%",
    category: "Patient Metric",
    description: "Compliance history used to weight refill urgency and reminder channels"
  }
];

export const INITIAL_RAW_DATA = [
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
];

export const INITIAL_RULES = [
  {
    id: "R-01",
    name: "Out of Stock Rule",
    condition: "availableQuantity == 0",
    target: "Medical Inventory",
    action: "Emergency Supplier Reorder Notification",
    severity: "CRITICAL"
  },
  {
    id: "R-02",
    name: "Low Stock Buffer Rule",
    condition: "availableQuantity <= minimumStockLevel",
    target: "Medical Inventory",
    action: "Generate Restock Purchase Order",
    severity: "HIGH"
  },
  {
    id: "R-03",
    name: "Expired Pharmaceuticals Rule",
    condition: "daysToExpiry <= 0",
    target: "Quality & Safety",
    action: "Immediate Quarantine & Safe Disposal Protocol",
    severity: "CRITICAL"
  },
  {
    id: "R-04",
    name: "Nearing Expiry Alert Rule",
    condition: "daysToExpiry > 0 AND daysToExpiry <= 30",
    target: "Medical Inventory",
    action: "First-In-First-Out (FIFO) Priority Dispensing",
    severity: "MEDIUM"
  },
  {
    id: "R-05",
    name: "Patient Refill Overdue Rule",
    condition: "daysUntilRefill < 0",
    target: "Patient Adherence",
    action: "Critical SMS/Call Refill Intervention",
    severity: "CRITICAL"
  },
  {
    id: "R-06",
    name: "Patient Upcoming Refill Rule",
    condition: "daysUntilRefill >= 0 AND daysUntilRefill <= 3",
    target: "Patient Adherence",
    action: "Automated Patient Refill Reminder (SMS / WhatsApp)",
    severity: "HIGH"
  }
];

