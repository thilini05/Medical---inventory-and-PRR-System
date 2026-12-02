import express from 'express';
import { store } from '../data/store.js';
import { DataMiningService } from '../services/dataMiningService.js';

const router = express.Router();

// GET Decision Tree Structure
router.get('/decision-tree', (req, res) => {
  const tree = DataMiningService.getDecisionTreeHierarchy();
  res.json({
    algorithm: "Supervised Decision Tree Classifier (CART/ID3)",
    targetVariable: "StockStatus",
    classes: ["EXPIRED", "OUT_OF_STOCK", "LOW_STOCK", "NEARING_EXPIRY", "ADEQUATE", "RUNOUT_WARNING"],
    tree
  });
});

// GET Feature Importances
router.get('/feature-importance', (req, res) => {
  const features = DataMiningService.getFeatureImportances();
  res.json({
    technique: "Gini Impurity & Information Gain",
    totalFeatures: features.length,
    features
  });
});

// GET Classify all current medicines
router.get('/classify-all', (req, res) => {
  const medicines = store.get('medicines');
  const classifications = medicines.map(m => DataMiningService.classifyStockStatus(m));

  // Summary aggregation
  const classBreakdown = {
    ADEQUATE: 0,
    LOW_STOCK: 0,
    OUT_OF_STOCK: 0,
    NEARING_EXPIRY: 0,
    EXPIRED: 0,
    RUNOUT_WARNING: 0
  };

  classifications.forEach(c => {
    classBreakdown[c.predictedClass] = (classBreakdown[c.predictedClass] || 0) + 1;
  });

  res.json({
    totalClassified: classifications.length,
    breakdown: classBreakdown,
    results: classifications
  });
});

// POST Real-time Decision Tree Prediction for user-provided attributes
router.post('/predict', (req, res) => {
  const { availableQuantity, minimumStockLevel, expiryDate, dailyConsumptionRate, medicineName } = req.body;

  const sampleMedicine = {
    id: "SAMPLE-PREDICT",
    name: medicineName || "Test Formulation",
    availableQuantity: parseFloat(availableQuantity) || 0,
    minimumStockLevel: parseFloat(minimumStockLevel) || 30,
    expiryDate: expiryDate || "2027-01-01",
    dailyConsumptionRate: parseFloat(dailyConsumptionRate) || 2.0
  };

  const prediction = DataMiningService.classifyStockStatus(sampleMedicine);
  res.json(prediction);
});

// GET Rule-based evaluation definitions & active triggers
router.get('/rules', (req, res) => {
  const medicines = store.get('medicines');
  const patients = store.get('patients');

  const evaluatedPatients = DataMiningService.evaluatePatientRefills(patients);
  const activeTriggers = evaluatedPatients.filter(r => r.reminderTriggered);

  const rulesCatalog = [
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

  res.json({
    rulesCount: rulesCatalog.length,
    rules: rulesCatalog,
    activePatientTriggersCount: activeTriggers.length,
    activePatientTriggers: activeTriggers
  });
});

export default router;
