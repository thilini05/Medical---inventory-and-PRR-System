import express from 'express';
import { store } from '../data/store.js';
import { PreprocessingService } from '../services/preprocessingService.js';

const router = express.Router();

// GET raw uncleaned dataset
router.get('/raw-data', (req, res) => {
  const raw = store.get('rawUnprocessedData');
  res.json({
    totalRawRecords: raw.length,
    description: "Sample raw batch from legacy records with duplicates, invalid numbers, and whitespace anomalies",
    rawRecords: raw
  });
});

// POST Run automated preprocessing pipeline
router.post('/run', (req, res) => {
  const raw = req.body.rawData || store.get('rawUnprocessedData');
  const result = PreprocessingService.cleanAndValidateData(raw);

  store.addAuditLog(
    req.body.user || 'Admin',
    'DATA_PREPROCESSING_PIPELINE_RUN',
    `Cleaned ${result.pipelineSummary.rawRecordsCount} records. Quality: ${result.pipelineSummary.dataQualityScoreBefore} -> ${result.pipelineSummary.dataQualityScoreAfter}`
  );

  res.json({
    status: "SUCCESS",
    message: "Data Preprocessing pipeline executed successfully",
    ...result
  });
});

export default router;
