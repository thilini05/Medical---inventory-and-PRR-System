import express from 'express';
import { store } from '../data/store.js';
import { DataMiningService } from '../services/dataMiningService.js';

const router = express.Router();

// GET High-level Summary / KPI Dashboard data
router.get('/summary', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId || 'DEMO';
  const medicines = store.getUserMedicines(userId);
  const patients = store.getUserPatients(userId);
  const reminders = store.getUserReminders(userId);
  const restockOrders = store.getUserRestockOrders(userId);

  const outOfStockCount = medicines.filter(m => m.availableQuantity <= 0).length;
  const lowStockCount = medicines.filter(m => m.availableQuantity > 0 && m.availableQuantity <= m.minimumStockLevel).length;

  let expiredCount = 0;
  let nearingExpiryCount = 0;
  medicines.forEach(m => {
    const days = DataMiningService.getDaysToExpiry(m.expiryDate);
    if (days <= 0) expiredCount++;
    else if (days <= 30) nearingExpiryCount++;
  });

  const overdueRefills = reminders.filter(r => r.status === 'OVERDUE' || r.status === 'OVERDUE_ALERTED').length;
  const dueTodayRefills = reminders.filter(r => r.status === 'DUE_TODAY').length;
  const upcomingRefills = reminders.filter(r => r.status === 'UPCOMING' || r.status === 'DUE_SOON').length;

  const totalStockValue = medicines.reduce((sum, m) => sum + (m.availableQuantity * (m.unitPrice || 0)), 0);

  res.json({
    timestamp: new Date().toISOString(),
    metrics: {
      totalMedicines: medicines.length,
      totalPatients: patients.length,
      lowStockAlerts: lowStockCount + outOfStockCount,
      outOfStockCount,
      lowStockCount,
      expiryAlerts: expiredCount + nearingExpiryCount,
      expiredCount,
      nearingExpiryCount,
      refillRemindersCount: reminders.length,
      overdueRefills,
      dueTodayRefills,
      upcomingRefills,
      pendingRestockOrders: restockOrders.filter(o => o.status === 'ORDERED' || o.status === 'APPROVED').length,
      totalInventoryValuationINR: Math.round(totalStockValue)
    }
  });
});

// GET Detailed Inventory Report
router.get('/inventory', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId || 'DEMO';
  const medicines = store.getUserMedicines(userId);
  const report = medicines.map(m => {
    const dmt = DataMiningService.classifyStockStatus(m);
    return {
      id: m.id,
      name: m.name,
      category: m.category,
      batchNumber: m.batchNumber,
      availableQuantity: m.availableQuantity,
      minimumStockLevel: m.minimumStockLevel,
      dailyConsumptionRate: m.dailyConsumptionRate,
      estimatedDaysOfSupply: dmt.features.estimatedDaysOfSupply,
      unitPrice: m.unitPrice,
      totalStockValue: (m.availableQuantity * m.unitPrice).toFixed(2),
      status: dmt.predictedClass,
      supplierName: m.supplierName,
      expiryDate: m.expiryDate
    };
  });

  res.json({
    reportTitle: "PRR Comprehensive Medical Inventory Audit Report",
    generatedAt: new Date().toISOString(),
    totalItems: report.length,
    data: report
  });
});

// GET Expiry Report
router.get('/expiry', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId || 'DEMO';
  const medicines = store.getUserMedicines(userId);
  const report = medicines.map(m => {
    const days = DataMiningService.getDaysToExpiry(m.expiryDate);
    let risk = "SAFE";
    if (days <= 0) risk = "EXPIRED";
    else if (days <= 30) risk = "CRITICAL (<30 Days)";
    else if (days <= 90) risk = "WARNING (<90 Days)";

    return {
      id: m.id,
      name: m.name,
      batchNumber: m.batchNumber,
      expiryDate: m.expiryDate,
      daysToExpiry: days,
      stockAffected: m.availableQuantity,
      riskLevel: risk,
      financialExposureINR: (m.availableQuantity * m.unitPrice).toFixed(2),
      actionRecommended: days <= 0 ? "Quarantine & Disposal" : days <= 30 ? "Priority Dispense (FIFO)" : "Routine Monitoring"
    };
  }).sort((a, b) => a.daysToExpiry - b.daysToExpiry);

  res.json({
    reportTitle: "Pharmaceutical Expiry Date Risk & Batch Analysis Report",
    generatedAt: new Date().toISOString(),
    data: report
  });
});

// GET Patient Refill Adherence Report
router.get('/refill', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId || 'DEMO';
  const patients = store.getUserPatients(userId);
  const reminders = store.getUserReminders(userId);

  const report = [];
  patients.forEach(p => {
    (p.prescriptions || []).forEach(rx => {
      const matchRem = reminders.find(r => r.patientId === p.id && r.medicineName.includes(rx.medicineName));
      report.push({
        patientId: p.id,
        patientName: p.name,
        contact: p.phone,
        medicineName: rx.medicineName,
        dosage: rx.dosage,
        adherenceRate: `${p.adherenceRate || 90}%`,
        quantityRemaining: rx.quantityRemaining,
        lastRefillDate: rx.lastRefillDate,
        nextRefillDate: rx.nextRefillDate,
        reminderStatus: matchRem ? matchRem.status : rx.status,
        urgency: matchRem ? matchRem.urgency : 'NORMAL'
      });
    });
  });

  res.json({
    reportTitle: "Patient Medication Refill Compliance & Schedule Audit",
    generatedAt: new Date().toISOString(),
    totalPrescriptions: report.length,
    data: report
  });
});

export default router;
