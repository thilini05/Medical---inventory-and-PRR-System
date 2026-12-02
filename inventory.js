import express from 'express';
import { store } from '../data/store.js';
import { DataMiningService } from '../services/dataMiningService.js';

const router = express.Router();

// GET all medicines with optional search, category, status filter
router.get('/', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId || 'DEMO';
  let medicines = store.getUserMedicines(userId);
  const { search, category, status } = req.query;

  // Enhance each medicine with live classification from DMT
  const enriched = medicines.map(med => {
    const classification = DataMiningService.classifyStockStatus(med);
    return {
      ...med,
      clinicalStatus: classification.predictedClass,
      clinicalPriority: classification.priority,
      dmtClassification: classification.predictedClass,
      dmtPriority: classification.priority,
      daysToExpiry: classification.features.daysToExpiry,
      estimatedDaysOfSupply: classification.features.estimatedDaysOfSupply
    };
  });

  let filtered = enriched;
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(m =>
      m.name.toLowerCase().includes(q) ||
      m.genericName.toLowerCase().includes(q) ||
      m.id.toLowerCase().includes(q) ||
      m.batchNumber.toLowerCase().includes(q)
    );
  }

  if (category && category !== 'ALL') {
    filtered = filtered.filter(m => m.category === category);
  }

  if (status && status !== 'ALL') {
    filtered = filtered.filter(m => m.dmtClassification === status || m.status === status);
  }

  res.json({
    total: filtered.length,
    medicines: filtered
  });
});

// GET medicine by ID
router.get('/:id', (req, res) => {
  const medicines = store.get('medicines');
  const med = medicines.find(m => m.id === req.params.id);
  if (!med) return res.status(404).json({ error: 'Medicine not found' });

  const dmt = DataMiningService.classifyStockStatus(med);
  res.json({ ...med, dmtAnalysis: dmt });
});

// POST add medicine
router.post('/', (req, res) => {
  const {
    name,
    genericName,
    strength,
    category,
    batchNumber,
    availableQuantity,
    minimumStockLevel,
    dailyConsumptionRate,
    unitPrice,
    mfgDate,
    expiryDate,
    supplierName,
    supplierContact,
    storageCondition,
    rackLocation
  } = req.body;

  if (!name || !batchNumber || !expiryDate) {
    return res.status(400).json({ error: 'Medicine name, batch number, and expiry date are required.' });
  }

  const userId = req.headers['x-user-id'] || req.body.userId || 'DEMO';
  const medicines = store.get('medicines');
  const newId = `MED-${1000 + medicines.length + 1}`;

  const newMedicine = {
    id: newId,
    ownerId: userId,
    name: name.trim(),
    genericName: (genericName || name).trim(),
    strength: strength || '500mg',
    category: category || 'General Medicine',
    batchNumber: batchNumber.trim().toUpperCase(),
    availableQuantity: Math.max(0, parseInt(availableQuantity, 10) || 0),
    minimumStockLevel: Math.max(1, parseInt(minimumStockLevel, 10) || 30),
    dailyConsumptionRate: parseFloat(dailyConsumptionRate) || 2.0,
    unitPrice: parseFloat(unitPrice) || 10.00,
    mfgDate: mfgDate || new Date().toISOString().substring(0, 10),
    expiryDate: expiryDate.trim(),
    supplierId: 'SUP-01',
    supplierName: supplierName || 'Apex Pharma Distributors',
    supplierContact: supplierContact || '+91 98111 22334',
    storageCondition: storageCondition || 'Room Temperature (15-25°C)',
    rackLocation: rackLocation || 'Rack A-01',
    status: 'ADEQUATE'
  };

  // Classify with DMT
  const dmt = DataMiningService.classifyStockStatus(newMedicine);
  newMedicine.status = dmt.predictedClass;

  medicines.push(newMedicine);
  store.set('medicines', medicines);
  store.addAuditLog(req.body.user || 'Admin', 'ADD_MEDICINE', `Added medicine ${newMedicine.name} (${newMedicine.id})`);

  res.status(201).json({ message: 'Medicine added successfully', medicine: newMedicine });
});

// PUT update medicine
router.put('/:id', (req, res) => {
  const medicines = store.get('medicines');
  const index = medicines.findIndex(m => m.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Medicine not found' });

  const updated = {
    ...medicines[index],
    ...req.body,
    id: medicines[index].id // preserve ID
  };

  const dmt = DataMiningService.classifyStockStatus(updated);
  updated.status = dmt.predictedClass;

  medicines[index] = updated;
  store.set('medicines', medicines);
  store.addAuditLog(req.body.user || 'Staff', 'UPDATE_MEDICINE', `Updated ${updated.name} (${updated.id})`);

  res.json({ message: 'Medicine updated successfully', medicine: updated });
});

// DELETE medicine
router.delete('/:id', (req, res) => {
  let medicines = store.get('medicines');
  const target = medicines.find(m => m.id === req.params.id);
  if (!target) return res.status(404).json({ error: 'Medicine not found' });

  medicines = medicines.filter(m => m.id !== req.params.id);
  store.set('medicines', medicines);
  store.addAuditLog(req.body.user || 'Admin', 'DELETE_MEDICINE', `Removed ${target.name} (${target.id})`);

  res.json({ message: `Medicine ${target.name} deleted successfully` });
});

// POST quick restock order
router.post('/:id/restock', (req, res) => {
  const { quantity, supplierName } = req.body;
  const medicines = store.get('medicines');
  const med = medicines.find(m => m.id === req.params.id);
  if (!med) return res.status(404).json({ error: 'Medicine not found' });

  const orderQty = parseInt(quantity, 10) || 100;
  const restockOrders = store.get('restockOrders');
  const newOrder = {
    orderId: `PO-2026-${String(restockOrders.length + 1).padStart(3, '0')}`,
    medicineId: med.id,
    medicineName: med.name,
    orderedQuantity: orderQty,
    supplierName: supplierName || med.supplierName,
    status: 'ORDERED',
    orderDate: new Date().toISOString().substring(0, 10),
    expectedDelivery: new Date(Date.now() + 3 * 86400000).toISOString().substring(0, 10),
    urgency: med.availableQuantity === 0 ? 'CRITICAL' : 'HIGH'
  };

  restockOrders.push(newOrder);
  store.set('restockOrders', restockOrders);
  store.addAuditLog(req.body.user || 'Staff', 'PURCHASE_ORDER_ISSUED', `PO for ${orderQty} units of ${med.name}`);

  res.json({ message: `Purchase order ${newOrder.orderId} created for ${med.name}`, order: newOrder });
});

export default router;
