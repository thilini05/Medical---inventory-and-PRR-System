import express from 'express';
import { store } from '../data/store.js';

const router = express.Router();

// GET all patients
router.get('/', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId || 'DEMO';
  const patients = store.getUserPatients(userId);
  const { search } = req.query;

  let list = patients;
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.phone.includes(q)
    );
  }

  res.json({
    total: list.length,
    patients: list
  });
});

// GET patient by ID
router.get('/:id', (req, res) => {
  const patients = store.get('patients');
  const patient = patients.find(p => p.id === req.params.id);
  if (!patient) return res.status(404).json({ error: 'Patient not found' });
  res.json(patient);
});

// POST add patient
router.post('/', (req, res) => {
  const { name, age, gender, phone, email, address, bloodGroup, prescriptions } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ error: 'Patient name and phone number are required' });
  }

  const userId = req.headers['x-user-id'] || req.body.userId || 'DEMO';
  const patients = store.get('patients');
  const newPatientId = `PAT-${2000 + patients.length + 1}`;

  const newPatient = {
    id: newPatientId,
    ownerId: userId,
    name: name.trim(),
    age: parseInt(age, 10) || 45,
    gender: gender || 'Other',
    phone: phone.trim(),
    email: email || '',
    address: address || 'Tiruchirappalli, TN',
    bloodGroup: bloodGroup || 'O+',
    registeredDate: new Date().toISOString().substring(0, 10),
    adherenceRate: 100,
    prescriptions: prescriptions || []
  };

  patients.push(newPatient);
  store.set('patients', patients);
  store.addAuditLog(req.body.user || 'Staff', 'ADD_PATIENT', `Registered patient ${newPatient.name} (${newPatient.id})`);

  res.status(201).json({ message: 'Patient registered successfully', patient: newPatient });
});

// PUT update patient
router.put('/:id', (req, res) => {
  const patients = store.get('patients');
  const index = patients.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Patient not found' });

  patients[index] = {
    ...patients[index],
    ...req.body,
    id: patients[index].id
  };

  store.set('patients', patients);
  res.json({ message: 'Patient updated successfully', patient: patients[index] });
});

// POST add prescription to patient
router.post('/:id/prescriptions', (req, res) => {
  const patients = store.get('patients');
  const patient = patients.find(p => p.id === req.params.id);
  if (!patient) return res.status(404).json({ error: 'Patient not found' });

  const {
    medicineId,
    medicineName,
    dosage,
    frequency,
    dailyUnits,
    quantityDispensed,
    daysDuration
  } = req.body;

  if (!medicineName) {
    return res.status(400).json({ error: 'Medicine name is required' });
  }

  const durationDays = parseInt(daysDuration, 10) || 30;
  const unitsDispensed = parseInt(quantityDispensed, 10) || 30;
  const today = new Date();
  const nextDate = new Date(Date.now() + durationDays * 86400000).toISOString().substring(0, 10);

  const newRx = {
    id: `RX-${Math.floor(100 + Math.random() * 900)}`,
    medicineId: medicineId || 'MED-GEN',
    medicineName,
    dosage: dosage || '1 tablet daily',
    frequency: frequency || 'Once daily',
    dailyUnits: parseInt(dailyUnits, 10) || 1,
    quantityDispensed: unitsDispensed,
    quantityRemaining: unitsDispensed,
    dispenseDate: today.toISOString().substring(0, 10),
    lastRefillDate: today.toISOString().substring(0, 10),
    nextRefillDate: nextDate,
    status: 'SCHEDULED'
  };

  if (!patient.prescriptions) patient.prescriptions = [];
  patient.prescriptions.push(newRx);

  store.set('patients', patients);
  store.addAuditLog(req.body.user || 'Staff', 'ADD_PRESCRIPTION', `Prescription for ${medicineName} added to ${patient.name}`);

  res.status(201).json({ message: 'Prescription added successfully', prescription: newRx });
});

// Fulfill refill / dispense medication
router.post('/:id/prescriptions/:rxId/dispense', (req, res) => {
  const patients = store.get('patients');
  const patient = patients.find(p => p.id === req.params.id);
  if (!patient) return res.status(404).json({ error: 'Patient not found' });

  const rx = (patient.prescriptions || []).find(r => r.id === req.params.rxId);
  if (!rx) return res.status(404).json({ error: 'Prescription not found' });

  const refillQty = parseInt(req.body.quantity, 10) || rx.quantityDispensed || 30;
  const daysExtension = parseInt(req.body.days, 10) || 30;

  rx.quantityRemaining = refillQty;
  rx.lastRefillDate = new Date().toISOString().substring(0, 10);
  rx.nextRefillDate = new Date(Date.now() + daysExtension * 86400000).toISOString().substring(0, 10);
  rx.status = 'SCHEDULED';

  // Deduct from medical inventory stock if medicineId matches
  if (rx.medicineId) {
    const medicines = store.get('medicines');
    const med = medicines.find(m => m.id === rx.medicineId);
    if (med && med.availableQuantity >= refillQty) {
      med.availableQuantity -= refillQty;
      store.set('medicines', medicines);
    }
  }

  store.set('patients', patients);
  store.addAuditLog(req.body.user || 'Staff', 'DISPENSE_MEDICATION', `Dispensed ${refillQty} units of ${rx.medicineName} to ${patient.name}`);

  res.json({ message: `Refill dispensed successfully for ${rx.medicineName}`, prescription: rx });
});

export default router;
