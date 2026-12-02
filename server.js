import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import authRoutes from './routes/auth.js';
import inventoryRoutes from './routes/inventory.js';
import patientsRoutes from './routes/patients.js';
import dataMiningRoutes from './routes/dataMining.js';
import preprocessingRoutes from './routes/preprocessing.js';
import monitoringRoutes from './routes/monitoring.js';
import remindersRoutes from './routes/reminders.js';
import reportsRoutes from './routes/reports.js';
import { store } from './data/store.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Request Logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/patients', patientsRoutes);
app.use('/api/datamining', dataMiningRoutes);
app.use('/api/preprocessing', preprocessingRoutes);
app.use('/api/monitoring', monitoringRoutes);
app.use('/api/reminders', remindersRoutes);
app.use('/api/reports', reportsRoutes);

// System health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'Medical Inventory Management and Patient Refill Reminder (PRR) Hospital System',
    version: '1.0.0-production-ready',
    timestamp: new Date().toISOString()
  });
});

// System Overview (used by dashboard / health monitor)
app.get('/api/overview', (req, res) => {
  const userId = req.headers['x-user-id'] || req.query.userId || 'DEMO';
  const medicines = store.getUserMedicines(userId);
  const patients = store.getUserPatients(userId);
  const reminders = store.getUserReminders(userId);
  const logs = store.get('auditLogs');

  res.json({
    totalMedicines: medicines.length,
    lowStockMedicines: medicines.filter(m => m.availableQuantity <= m.minimumStockLevel).length,
    totalPatients: patients.length,
    activeReminders: reminders.length,
    auditLogsCount: logs.length
  });
});

// Root API welcome
app.get('/', (req, res) => {
  res.json({
    message: "PRR - Medical Inventory Management & Patient Refill Reminder System API",
    tagline: "Intelligent Hospital Stock & Patient Medication Adherence Platform",
    endpoints: [
      "/api/health",
      "/api/overview",
      "/api/auth/login",
      "/api/auth/register",
      "/api/inventory",
      "/api/patients",
      "/api/datamining/decision-tree",
      "/api/datamining/feature-importance",
      "/api/datamining/classify-all",
      "/api/datamining/predict",
      "/api/datamining/rules",
      "/api/preprocessing/raw-data",
      "/api/preprocessing/run",
      "/api/monitoring/stock-health",
      "/api/monitoring/expiry-health",
      "/api/reminders",
      "/api/reminders/generate",
      "/api/reports/summary",
      "/api/reports/inventory",
      "/api/reports/expiry",
      "/api/reports/refill"
    ]
  });
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` PRR Medical Inventory Backend running on port ${PORT}`);
  console.log(` REST API Health: http://localhost:${PORT}/api/health`);
  console.log(`====================================================`);
});
