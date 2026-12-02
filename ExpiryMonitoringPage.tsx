import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';

interface ExpiryMonitoringPageProps {
  showToast: (type: 'success' | 'danger' | 'info', title: string, message: string) => void;
}

export const ExpiryMonitoringPage: React.FC<ExpiryMonitoringPageProps> = ({ showToast }) => {
  const [expiryData, setExpiryData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'EXPIRED' | 'CRITICAL' | 'APPROACHING'>('ALL');

  const fetchExpiryHealth = async () => {
    try {
      setLoading(true);
      const res = await apiClient.getExpiryHealth();
      setExpiryData(res);
    } catch (err: any) {
      showToast('danger', 'Error Loading Expiry Surveillance', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpiryHealth();
  }, []);

  const handleQuarantine = async (medId: string, name: string) => {
    if (!window.confirm(`Initiate safe quarantine protocol for batch of ${name}?`)) return;
    try {
      await apiClient.quarantineMedicine(medId);
      showToast('success', 'Batch Quarantined', `${name} moved to locked quarantine zone so it cannot be dispensed.`);
      fetchExpiryHealth();
    } catch (err: any) {
      showToast('danger', 'Quarantine Failed', err.message);
    }
  };

  const getFilteredList = () => {
    if (!expiryData) return [];
    if (filter === 'EXPIRED') return expiryData.expired || [];
    if (filter === 'CRITICAL') return expiryData.critical30Days || [];
    if (filter === 'APPROACHING') return expiryData.approaching90Days || [];
    return [
      ...(expiryData.expired || []),
      ...(expiryData.critical30Days || []),
      ...(expiryData.approaching90Days || []),
      ...(expiryData.safe || [])
    ].sort((a: any, b: any) => a.daysToExpiry - b.daysToExpiry);
  };

  return (
    <div className="page-wrapper">
      {/* Header and Risk Counters */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
          Medicine Expiry Date Monitoring & Quarantine (Module 3.7)
        </h3>
        <p style={{ fontSize: '0.84rem', color: '#64748b', marginTop: '4px' }}>
          Surveillance system tracking shelf-life to prevent expired pharmaceuticals from ever reaching patients.
        </p>

        {/* Plain English Explanation */}
        <div
          style={{
            marginTop: '16px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            padding: '14px 18px',
            borderRadius: '10px'
          }}
        >
          <strong style={{ color: '#b91c1c', fontSize: '0.9rem' }}>💡 In Simple Words: Why is expiry tracking so critical?</strong>
          <p style={{ fontSize: '0.82rem', color: '#334155', margin: '4px 0 0 0', lineHeight: 1.5 }}>
            Expired medicines can lose their chemical strength or break down into dangerous compounds.
            <br />
            <strong>How the system helps:</strong>
            <br />
            1. <strong>Nearing Expiry (&lt;30 days):</strong> System alerts pharmacists to use <strong>FIFO</strong> (First-In, First-Out)—meaning give these boxes to patients first so they don't go to waste.
            <br />
            2. <strong>Expired (0 days left):</strong> System blocks dispensing and tells staff to hit <strong>"Quarantine"</strong>, physically locking the batch in a red disposal bin.
          </p>
        </div>

        {expiryData && (
          <div className="stats-grid" style={{ marginTop: '20px', marginBottom: 0 }}>
            <div className="stat-card red" onClick={() => setFilter('EXPIRED')} style={{ cursor: 'pointer' }}>
              <div className="stat-header">
                <span className="stat-label">Expired Medicines</span>
                <span className="stat-icon">☣️</span>
              </div>
              <div className="stat-value">{expiryData.summary.expiredCount}</div>
              <div className="stat-sub">Past expiry date • Lock in quarantine immediately</div>
            </div>

            <div className="stat-card amber" onClick={() => setFilter('CRITICAL')} style={{ cursor: 'pointer' }}>
              <div className="stat-header">
                <span className="stat-label">Expiring in &lt;30 Days</span>
                <span className="stat-icon">⏳</span>
              </div>
              <div className="stat-value">{expiryData.summary.critical30DaysCount}</div>
              <div className="stat-sub">High urgency • Dispense first (FIFO) to avoid waste</div>
            </div>

            <div className="stat-card blue" onClick={() => setFilter('APPROACHING')} style={{ cursor: 'pointer' }}>
              <div className="stat-header">
                <span className="stat-label">Expiring in &lt;90 Days</span>
                <span className="stat-icon">📅</span>
              </div>
              <div className="stat-value">{expiryData.summary.approaching90DaysCount}</div>
              <div className="stat-sub">Approaching expiry within 3 months</div>
            </div>

            <div className="stat-card teal" onClick={() => setFilter('ALL')} style={{ cursor: 'pointer' }}>
              <div className="stat-header">
                <span className="stat-label">Safe Shelf-Life (&gt;90 Days)</span>
                <span className="stat-icon">🛡️</span>
              </div>
              <div className="stat-value">{expiryData.summary.safeCount}</div>
              <div className="stat-sub">Stable formulation stock • Safe to store</div>
            </div>
          </div>
        )}
      </div>

      {/* Filter Ribbon */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          className={`btn ${filter === 'ALL' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setFilter('ALL')}
        >
          All Monitored Batches
        </button>
        <button
          className={`btn ${filter === 'EXPIRED' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setFilter('EXPIRED')}
        >
          ☣️ Expired Only ({expiryData?.summary?.expiredCount || 0})
        </button>
        <button
          className={`btn ${filter === 'CRITICAL' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setFilter('CRITICAL')}
        >
          ⏳ Critical &lt; 30 Days ({expiryData?.summary?.critical30DaysCount || 0})
        </button>
        <button
          className={`btn ${filter === 'APPROACHING' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setFilter('APPROACHING')}
        >
          📅 Approaching &lt; 90 Days ({expiryData?.summary?.approaching90DaysCount || 0})
        </button>
      </div>

      {/* Batch Surveillance Table */}
      <div className="card">
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Batch Number</th>
                <th>Medicine Name</th>
                <th>Units on Shelf</th>
                <th>Expiry Date</th>
                <th>Days Remaining</th>
                <th>Risk Category</th>
                <th>Recommended Action</th>
                <th>Quarantine</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredList().map((med: any) => {
                const isExpired = med.daysToExpiry <= 0;
                const isCritical = med.daysToExpiry > 0 && med.daysToExpiry <= 30;

                return (
                  <tr key={med.id} style={{ backgroundColor: isExpired ? '#fef2f2' : isCritical ? '#fffbeb' : 'inherit' }}>
                    <td><code>{med.batchNumber}</code></td>
                    <td>
                      <strong>{med.name}</strong>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{med.category}</div>
                    </td>
                    <td>
                      <span style={{ fontWeight: 800 }}>{med.availableQuantity}</span> units
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                        Value: ₹{(med.availableQuantity * (med.unitPrice || 0)).toFixed(2)}
                      </div>
                    </td>
                    <td><strong>{med.expiryDate}</strong></td>
                    <td>
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: '0.95rem',
                          color: isExpired ? '#dc2626' : isCritical ? '#d97706' : '#059669'
                        }}
                      >
                        {isExpired ? `Expired (${Math.abs(med.daysToExpiry)} days ago)` : `${med.daysToExpiry} days left`}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge badge-${
                          isExpired ? 'expired' : isCritical ? 'critical' : med.daysToExpiry <= 90 ? 'low' : 'adequate'
                        }`}
                      >
                        {isExpired ? 'EXPIRED' : isCritical ? 'CRITICAL <30D' : med.daysToExpiry <= 90 ? 'WARNING <90D' : 'SAFE'}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.8rem', fontWeight: 600, color: isExpired ? '#dc2626' : '#0284c7' }}>
                      {isExpired ? 'Lock in Quarantine & Destroy Safely' : isCritical ? 'Dispense First (FIFO)' : 'Normal Rotation'}
                    </td>
                    <td>
                      {isExpired && med.status !== 'QUARANTINED' ? (
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleQuarantine(med.id, med.name)}
                        >
                          ☣️ Quarantine
                        </button>
                      ) : med.status === 'QUARANTINED' ? (
                        <span className="badge badge-info">Quarantined</span>
                      ) : (
                        <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Safe on Shelf</span>
                      )}
                    </td>
                  </tr>
                );
              })}

              {getFilteredList().length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '32px', color: '#64748b' }}>
                    No batches match the selected expiration filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
