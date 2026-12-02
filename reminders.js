import express from 'express';
import { store } from '../data/store.js';
import { DataMiningService } from '../services/dataMiningService.js';

const router = express.Router();

// GET all reminders
router.get('/', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId || 'DEMO';
  const reminders = store.getUserReminders(userId);
  const { status, urgency } = req.query;

  let list = reminders;
  if (status && status !== 'ALL') {
    list = list.filter(r => r.status === status);
  }
  if (urgency && urgency !== 'ALL') {
    list = list.filter(r => r.urgency === urgency);
  }

  const overdueCount = reminders.filter(r => r.status === 'OVERDUE').length;
  const dueTodayCount = reminders.filter(r => r.status === 'DUE_TODAY').length;
  const upcomingCount = reminders.filter(r => r.status === 'UPCOMING' || r.status === 'DUE_SOON').length;

  res.json({
    summary: {
      total: reminders.length,
      overdueCount,
      dueTodayCount,
      upcomingCount
    },
    reminders: list
  });
});

// POST Trigger dynamic evaluation & generation of reminders from patient database
router.post('/generate', (req, res) => {
  const userId = req.headers['x-user-id'] || req.body.userId || 'DEMO';
  const patients = store.getUserPatients(userId);
  const evaluated = DataMiningService.evaluatePatientRefills(patients);

  const newReminders = evaluated.map((item, index) => ({
    id: `REM-${3100 + index}`,
    ownerId: userId,
    patientId: item.patientId,
    patientName: item.patientName,
    phone: item.phone,
    medicineName: item.medicineName,
    dueDate: item.nextRefillDate,
    daysDelta: item.daysDelta,
    status: item.status,
    urgency: item.urgency,
    message: item.message,
    channel: item.urgency === 'CRITICAL' ? 'SMS + WhatsApp' : 'SMS',
    lastSent: null
  }));

  store.set('reminders', newReminders);
  store.addAuditLog(req.body.user || 'System', 'REFILL_REMINDERS_GENERATED', `Evaluated ${patients.length} patients and updated reminders`);

  res.json({
    message: "Reminders successfully recalculated from patient refill schedules",
    count: newReminders.length,
    reminders: newReminders
  });
});

// POST Dispatch reminder notification (SMS/WhatsApp/Email)
router.post('/:id/send', (req, res) => {
  const reminders = store.get('reminders');
  const reminder = reminders.find(r => r.id === req.params.id);
  if (!reminder) return res.status(404).json({ error: 'Reminder not found' });

  const channel = req.body.channel || reminder.channel || 'SMS';
  const now = new Date().toISOString().replace('T', ' ').substring(0, 19);

  reminder.lastSent = now;
  reminder.status = reminder.status === 'OVERDUE' ? 'OVERDUE_ALERTED' : 'REMINDER_SENT';

  store.set('reminders', reminders);
  store.addAuditLog(
    req.body.user || 'System Daemon',
    'REMINDER_DISPATCHED',
    `Sent ${channel} reminder to ${reminder.patientName} for ${reminder.medicineName}`
  );

  res.json({
    message: `Reminder sent successfully via ${channel} to ${reminder.phone || reminder.patientName}`,
    reminder
  });
});

// POST Fulfill refill from reminder
router.post('/:id/fulfill', (req, res) => {
  const reminders = store.get('reminders');
  const reminder = reminders.find(r => r.id === req.params.id);
  if (!reminder) return res.status(404).json({ error: 'Reminder not found' });

  reminder.status = 'REFILLED';
  reminder.completedAt = new Date().toISOString();

  // Also update corresponding prescription in patient record
  const patients = store.get('patients');
  const patient = patients.find(p => p.id === reminder.patientId);
  if (patient && patient.prescriptions) {
    const rx = patient.prescriptions.find(p => p.medicineName.toLowerCase().includes(reminder.medicineName.toLowerCase()) || reminder.medicineName.toLowerCase().includes(p.medicineName.toLowerCase()));
    if (rx) {
      rx.lastRefillDate = new Date().toISOString().substring(0, 10);
      rx.nextRefillDate = new Date(Date.now() + 30 * 86400000).toISOString().substring(0, 10);
      rx.status = 'SCHEDULED';
      rx.quantityRemaining = rx.quantityDispensed || 30;
    }
  }

  store.set('patients', patients);
  store.set('reminders', reminders);
  store.addAuditLog(req.body.user || 'Pharmacist', 'REFILL_COMPLETED', `Refill completed for ${reminder.patientName} (${reminder.medicineName})`);

  res.json({
    message: `Refill completed and dispensed for ${reminder.patientName}`,
    reminder
  });
});

export default router;
