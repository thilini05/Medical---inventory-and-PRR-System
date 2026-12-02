export interface User {
  id: string;
  name: string;
  email: string;
  role: 'administrator' | 'medical_staff' | 'patient';
  department?: string;
  phone?: string;
  patientId?: string;
}

export interface Medicine {
  id: string;
  name: string;
  genericName?: string;
  strength?: string;
  category: string;
  batchNumber: string;
  availableQuantity: number;
  minimumStockLevel: number;
  dailyConsumptionRate: number;
  unitPrice: number;
  mfgDate?: string;
  expiryDate: string;
  supplierId?: string;
  supplierName: string;
  supplierContact?: string;
  storageCondition?: string;
  rackLocation?: string;
  status: 'ADEQUATE' | 'LOW_STOCK' | 'OUT_OF_STOCK' | 'NEARING_EXPIRY' | 'EXPIRED' | 'QUARANTINED' | string;
  clinicalStatus?: string;
  clinicalPriority?: string;
  dmtClassification?: string;
  dmtPriority?: string;
  daysToExpiry?: number;
  estimatedDaysOfSupply?: number;
}

export interface Prescription {
  id: string;
  medicineId: string;
  medicineName: string;
  dosage: string;
  frequency: string;
  dailyUnits: number;
  quantityDispensed: number;
  quantityRemaining: number;
  dispenseDate?: string;
  lastRefillDate: string;
  nextRefillDate: string;
  status: 'SCHEDULED' | 'DUE_SOON' | 'DUE_TODAY' | 'OVERDUE' | 'REFILLED';
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email?: string;
  address?: string;
  bloodGroup?: string;
  registeredDate?: string;
  adherenceRate?: number;
  prescriptions: Prescription[];
}

export interface RefillReminder {
  id: string;
  patientId: string;
  patientName: string;
  phone: string;
  medicineName: string;
  dueDate: string;
  daysDelta: number;
  status: 'UPCOMING' | 'DUE_SOON' | 'DUE_TODAY' | 'OVERDUE' | 'REMINDER_SENT' | 'OVERDUE_ALERTED' | 'REFILLED';
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  message: string;
  channel: string;
  lastSent?: string | null;
  completedAt?: string;
}

export interface DecisionTreeNode {
  name: string;
  condition?: string;
  attribute?: string;
  threshold?: string | number;
  samples?: number;
  entropy?: number;
  classification?: string;
  action?: string;
  badgeColor?: string;
  confidence?: string;
  children?: DecisionTreeNode[];
}

export interface FeatureImportance {
  feature: string;
  displayName: string;
  importanceScore: number;
  percentage: string;
  category: string;
  description: string;
}

export interface PreprocessingSummary {
  rawRecordsCount: number;
  cleanedRecordsCount: number;
  duplicatesRemoved: number;
  missingValuesFixed: number;
  negativeValuesFixed: number;
  formatNormalized: number;
  dataQualityScoreBefore: string;
  dataQualityScoreAfter: string;
  processedTimestamp: string;
}

export interface DashboardMetrics {
  totalMedicines: number;
  totalPatients: number;
  lowStockAlerts: number;
  outOfStockCount: number;
  lowStockCount: number;
  expiryAlerts: number;
  expiredCount: number;
  nearingExpiryCount: number;
  refillRemindersCount: number;
  overdueRefills: number;
  dueTodayRefills: number;
  upcomingRefills: number;
  pendingRestockOrders: number;
  totalInventoryValuationINR: number;
}
