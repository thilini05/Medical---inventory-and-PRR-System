import express from 'express';
import { store } from '../data/store.js';
import { DataMiningService } from '../services/dataMiningService.js';

const router = express.Router();

// GET Stock Monitoring Health overview
router.get('/stock-health', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId || 'DEMO';
  const medicines = store.getUserMedicines(userId);
  const enriched = medicines.map(m => {
    const classification = DataMiningService.classifyStockStatus(m);
    return {
      ...m,
      classification: classification.predictedClass,
      priority: classification.priority,
      daysOfSupply: classification.features.estimatedDaysOfSupply
    };
  });

  const outOfStock = enriched.filter(m => m.availableQuantity <= 0);
  const lowStock = enriched.filter(m => m.availableQuantity > 0 && m.availableQuantity <= m.minimumStockLevel);
  const runoutWarning = enriched.filter(m => m.availableQuantity > m.minimumStockLevel && m.daysOfSupply < 14);
  const adequate = enriched.filter(m => m.availableQuantity > m.minimumStockLevel && m.daysOfSupply >= 14 && m.classification !== 'EXPIRED');

  res.json({
    summary: {
      totalMedicines: medicines.length,
      outOfStockCount: outOfStock.length,
      lowStockCount: lowStock.length,
      runoutWarningCount: runoutWarning.length,
      adequateStockCount: adequate.length
    },
    criticalAlerts: [...outOfStock, ...lowStock],
    allStock: enriched
  });
});

// GET Expiry Monitoring overview
router.get('/expiry-health', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId || 'DEMO';
  const medicines = store.getUserMedicines(userId);
  const enriched = medicines.map(m => {
    const days = DataMiningService.getDaysToExpiry(m.expiryDate);
    let expiryCategory = 'SAFE';
    let alertLevel = 'INFO';

    if (days <= 0) {
      expiryCategory = 'EXPIRED';
      alertLevel = 'CRITICAL';
    } else if (days <= 30) {
      expiryCategory = 'CRITICAL_30_DAYS';
      alertLevel = 'HIGH';
    } else if (days <= 90) {
      expiryCategory = 'APPROACHING_90_DAYS';
      alertLevel = 'MEDIUM';
    }

    return {
      ...m,
      daysToExpiry: days,
      expiryCategory,
      alertLevel
    };
  });

  const expired = enriched.filter(m => m.expiryCategory === 'EXPIRED');
  const critical = enriched.filter(m => m.expiryCategory === 'CRITICAL_30_DAYS');
  const approaching = enriched.filter(m => m.expiryCategory === 'APPROACHING_90_DAYS');
  const safe = enriched.filter(m => m.expiryCategory === 'SAFE');

  res.json({
    summary: {
      totalMonitored: medicines.length,
      expiredCount: expired.length,
      critical30DaysCount: critical.length,
      approaching90DaysCount: approaching.length,
      safeCount: safe.length
    },
    expired,
    critical30Days: critical,
    approaching90Days: approaching,
    safe
  });
});

// POST Quarantine an expired medicine batch
router.post('/quarantine/:id', (req, res) => {
  const medicines = store.get('medicines');
  const med = medicines.find(m => m.id === req.params.id);
  if (!med) return res.status(404).json({ error: 'Medicine not found' });

  med.status = 'QUARANTINED';
  med.rackLocation = 'Quarantine Area Q-01 (Awaiting Safe Destruction)';
  store.set('medicines', medicines);
  store.addAuditLog(req.body.user || 'Pharmacist', 'MEDICINE_QUARANTINED', `Batch ${med.batchNumber} of ${med.name} quarantined`);

  res.json({ message: `Medicine ${med.name} (${med.batchNumber}) safely quarantined.`, medicine: med });
});

export default router;
