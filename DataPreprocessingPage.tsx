import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { PreprocessingSummary } from '../types';

interface DataPreprocessingPageProps {
  showToast: (type: 'success' | 'danger' | 'info', title: string, message: string) => void;
}

export const DataPreprocessingPage: React.FC<DataPreprocessingPageProps> = ({ showToast }) => {
  const [rawRecords, setRawRecords] = useState<any[]>([]);
  const [cleanedRecords, setCleanedRecords] = useState<any[]>([]);
  const [summary, setSummary] = useState<PreprocessingSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'comparison' | 'raw' | 'cleaned'>('comparison');

  const fetchRawData = async () => {
    try {
      setLoading(true);
      const res = await apiClient.getRawData();
      setRawRecords(res.rawRecords || []);
    } catch (err: any) {
      showToast('danger', 'Error loading raw data', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRawData();
  }, []);

  const handleRunPipeline = async () => {
    try {
      setLoading(true);
      const res = await apiClient.runPreprocessingPipeline(rawRecords);
      setSummary(res.pipelineSummary);
      setCleanedRecords(res.cleanedRecords);
      showToast('success', 'Pipeline Complete', `Data cleanliness upgraded from ${res.pipelineSummary.dataQualityScoreBefore} to ${res.pipelineSummary.dataQualityScoreAfter}`);
    } catch (err: any) {
      showToast('danger', 'Preprocessing Failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Intro Card with Cooking Analogy */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
              Data Preprocessing — Cleaning and Preparing the Raw Data (Section 1.3.4 & 3.4)
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', marginTop: '4px' }}>
              Turning messy, human-entered hospital records into clean, spotless numbers that the AI Brain can trust.
            </p>
          </div>

          <button
            className="btn btn-primary"
            onClick={handleRunPipeline}
            disabled={loading}
          >
            ⚡ Run Data Cleaning Pipeline
          </button>
        </div>

        {/* Plain English "Cooking Analogy" Banner */}
        <div
          style={{
            marginTop: '18px',
            backgroundColor: '#f0fdfa',
            border: '1px solid #99f6e4',
            padding: '16px 20px',
            borderRadius: '12px'
          }}
        >
          <h4 style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f766e', margin: '0 0 6px 0' }}>
            💡 Why do we need "Data Preprocessing"? (The Cooking Analogy)
          </h4>
          <p style={{ fontSize: '0.84rem', color: '#334155', margin: 0, lineHeight: 1.6 }}>
            Think of cooking dinner: before you cook, you wash the vegetables, peel away dirt, and throw away rotten pieces. You wouldn't throw dirty unwashed potatoes into a soup!
            <br />
            In hospitals, human staff often make accidental typos (like typing extra spaces in <code>"metformin&nbsp;&nbsp;&nbsp;500mg"</code>), enter impossible negative numbers (like <code>-5</code> bottles), write dates backwards (like <code>12-11-2026</code> vs <code>2026-11-12</code>), or accidentally duplicate an order line. 
            <strong> Preprocessing cleans all of this up so our smart Decision Tree gets 100% spotless data!</strong>
          </p>
        </div>

        {/* Quality Score Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginTop: '20px',
            backgroundColor: '#f8fafc',
            padding: '16px 20px',
            borderRadius: '12px',
            border: '1px solid #e2e8f0'
          }}
        >
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              Cleanliness Score (Before Cleaning)
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#dc2626', fontFamily: 'JetBrains Mono, monospace' }}>
              {summary ? summary.dataQualityScoreBefore : '62% (Messy)'}
            </div>
            <div style={{ fontSize: '0.74rem', color: '#dc2626' }}>Contains typos, duplicates & negative values</div>
          </div>

          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              Cleanliness Score (After Cleaning)
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#059669', fontFamily: 'JetBrains Mono, monospace' }}>
              {summary ? summary.dataQualityScoreAfter : '99% (Spotless)'}
            </div>
            <div style={{ fontSize: '0.74rem', color: '#059669' }}>100% ready for the Decision Tree Brain</div>
          </div>

          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              Duplicates Removed
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0284c7', fontFamily: 'JetBrains Mono, monospace' }}>
              {summary ? summary.duplicatesRemoved : '1 duplicate'}
            </div>
            <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Accidental double-entries eliminated</div>
          </div>

          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              Errors Fixed
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#d97706', fontFamily: 'JetBrains Mono, monospace' }}>
              {summary ? summary.negativeValuesFixed + summary.formatNormalized : '3 issues'}
            </div>
            <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Negative stock set to 0, dates standardized</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          className={`btn ${activeTab === 'comparison' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTab('comparison')}
        >
          🔍 Side-by-Side: Before vs After
        </button>
        <button
          className={`btn ${activeTab === 'raw' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTab('raw')}
        >
          📄 Raw Messy Data ({rawRecords.length} records)
        </button>
        <button
          className={`btn ${activeTab === 'cleaned' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTab('cleaned')}
        >
          ✨ Cleaned Dataset ({cleanedRecords.length || 'Ready to Run'})
        </button>
      </div>

      {/* Tab 1: Comparison */}
      {activeTab === 'comparison' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* Raw Column */}
          <div className="card">
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#dc2626', marginBottom: '12px' }}>
              ⚠️ BEFORE: Raw Messy Data (With Real-World Errors)
            </h4>
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Record ID</th>
                    <th>Medicine Name</th>
                    <th>Quantity</th>
                    <th>Expiry Format</th>
                    <th>Identified Human Error</th>
                  </tr>
                </thead>
                <tbody>
                  {rawRecords.map((r, i) => (
                    <tr key={i} style={{ backgroundColor: r.anomaly.includes('Negative') || r.anomaly.includes('Duplicate') ? '#fff1f2' : 'inherit' }}>
                      <td><code>{r.rawId}</code></td>
                      <td>"{r.medicineName}"</td>
                      <td style={{ color: parseInt(r.quantity) < 0 ? '#dc2626' : 'inherit', fontWeight: 700 }}>
                        {r.quantity}
                      </td>
                      <td>{r.expiry}</td>
                      <td>
                        <span className="badge badge-critical" style={{ fontSize: '0.7rem' }}>
                          {r.anomaly}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Cleaned Column */}
          <div className="card">
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#059669', marginBottom: '12px' }}>
              ✅ AFTER: Spotless, Standardized Dataset
            </h4>
            {cleanedRecords.length > 0 ? (
              <div className="table-responsive">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Clean ID</th>
                      <th>Medicine Name</th>
                      <th>Clean Quantity</th>
                      <th>Standard ISO Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cleanedRecords.map((c, i) => (
                      <tr key={i}>
                        <td><code>{c.id}</code></td>
                        <td><strong>{c.medicineName}</strong></td>
                        <td><span style={{ color: '#059669', fontWeight: 700 }}>{c.availableQuantity}</span></td>
                        <td><code>{c.expiryDate}</code></td>
                        <td><span className="badge badge-adequate">Verified Clean</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                <p>Click <strong>"Run Data Cleaning Pipeline"</strong> above to see how the system cleans the messy data automatically.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Raw Only */}
      {activeTab === 'raw' && (
        <div className="card">
          <h4 className="card-title">Original Ingested Hospital Records (Pre-Cleaning)</h4>
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Record ID</th>
                  <th>Medicine Name</th>
                  <th>Quantity</th>
                  <th>Minimum Buffer</th>
                  <th>Batch</th>
                  <th>Expiry Date</th>
                  <th>Patient</th>
                  <th>Dosage</th>
                  <th>What Was Wrong?</th>
                </tr>
              </thead>
              <tbody>
                {rawRecords.map((r, i) => (
                  <tr key={i}>
                    <td><code>{r.rawId}</code></td>
                    <td>{r.medicineName}</td>
                    <td>{r.quantity}</td>
                    <td>{r.minLevel}</td>
                    <td>{r.batch || '<EMPTY>'}</td>
                    <td>{r.expiry}</td>
                    <td>{r.patientName}</td>
                    <td>{r.dosage}</td>
                    <td>
                      <span className="badge badge-critical">{r.anomaly}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Cleaned Only */}
      {activeTab === 'cleaned' && (
        <div className="card">
          <h4 className="card-title">Spotless Dataset Ready for the Decision Tree</h4>
          {cleanedRecords.length > 0 ? (
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Clean ID</th>
                    <th>Medicine Name</th>
                    <th>Available Quantity</th>
                    <th>Minimum Stock Buffer</th>
                    <th>Batch</th>
                    <th>Standard Expiry</th>
                    <th>Assigned Patient</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {cleanedRecords.map((c, i) => (
                    <tr key={i}>
                      <td><code>{c.id}</code></td>
                      <td><strong>{c.medicineName}</strong></td>
                      <td>{c.availableQuantity}</td>
                      <td>{c.minimumStockLevel}</td>
                      <td><code>{c.batchNumber}</code></td>
                      <td>{c.expiryDate}</td>
                      <td>{c.patientName}</td>
                      <td><span className="badge badge-adequate">Standardized & Safe</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
              Run the cleaning pipeline above to generate clean records.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
