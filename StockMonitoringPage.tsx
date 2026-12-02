import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { Medicine } from '../types';
import { Modal } from '../components/Modal';

interface StockMonitoringPageProps {
  showToast: (type: 'success' | 'danger' | 'info', title: string, message: string) => void;
}

export const StockMonitoringPage: React.FC<StockMonitoringPageProps> = ({ showToast }) => {
  const [stockData, setStockData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedMed, setSelectedMed] = useState<Medicine | null>(null);
  const [isRestockOpen, setIsRestockOpen] = useState(false);
  const [reorderQty, setReorderQty] = useState(100);

  const fetchStockHealth = async () => {
    try {
      setLoading(true);
      const res = await apiClient.getStockHealth();
      setStockData(res);
    } catch (err: any) {
      showToast('danger', 'Error Loading Stock Health', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockHealth();
  }, []);

  const handleReorderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMed) return;

    try {
      await apiClient.orderRestock(selectedMed.id, reorderQty);
      showToast('success', 'Purchase Order Issued', `Reorder for ${reorderQty} units of ${selectedMed.name} placed.`);
      setIsRestockOpen(false);
      fetchStockHealth();
    } catch (err: any) {
      showToast('danger', 'Reorder Failed', err.message);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Header & Metrics */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
          Medicine Stock Monitoring & Runout Forecast (Module 3.6)
        </h3>
        <p style={{ fontSize: '0.84rem', color: '#64748b', marginTop: '4px' }}>
          Real-time surveillance comparing current inventory with minimum safety buffers to prevent stockouts.
        </p>

        {/* Plain English Explanation */}
        <div
          style={{
            marginTop: '16px',
            backgroundColor: '#fffbeb',
            border: '1px solid #fde68a',
            padding: '14px 18px',
            borderRadius: '10px'
          }}
        >
          <strong style={{ color: '#b45309', fontSize: '0.9rem' }}>💡 In Simple Words: How does runout forecasting work?</strong>
          <p style={{ fontSize: '0.82rem', color: '#334155', margin: '4px 0 0 0', lineHeight: 1.5 }}>
            Suppose a hospital pharmacy has <strong>18 tablets of Metformin</strong> left, and patients consume <strong>6 tablets every day</strong>.
            <br />
            <code>18 tablets ÷ 6 tablets/day = Exactly 3 days of supply remaining!</code>
            <br />
            Since medicine delivery trucks take 2–3 days to arrive, if the pharmacy does not order right now, patients will arrive tomorrow and find empty shelves. The system does this math continuously for every drug in the inventory!
          </p>
        </div>

        {stockData && (
          <div className="stats-grid" style={{ marginTop: '20px', marginBottom: 0 }}>
            <div className="stat-card red">
              <div className="stat-header">
                <span className="stat-label">Completely Out of Stock</span>
                <span className="stat-icon">🚨</span>
              </div>
              <div className="stat-value">{stockData.summary.outOfStockCount}</div>
              <div className="stat-sub">Zero bottles on the shelf • Emergency order needed</div>
            </div>

            <div className="stat-card amber">
              <div className="stat-header">
                <span className="stat-label">Low Stock (Breached Buffer)</span>
                <span className="stat-icon">⚠️</span>
              </div>
              <div className="stat-value">{stockData.summary.lowStockCount}</div>
              <div className="stat-sub">Below the minimum safety limit • Reorder today</div>
            </div>

            <div className="stat-card blue">
              <div className="stat-header">
                <span className="stat-label">Will Run Out in &lt;14 Days</span>
                <span className="stat-icon">📉</span>
              </div>
              <div className="stat-value">{stockData.summary.runoutWarningCount}</div>
              <div className="stat-sub">Based on daily patient consumption speed</div>
            </div>

            <div className="stat-card teal">
              <div className="stat-header">
                <span className="stat-label">Adequate Stock</span>
                <span className="stat-icon">✅</span>
              </div>
              <div className="stat-value">{stockData.summary.adequateStockCount}</div>
              <div className="stat-sub">Healthy supply • No immediate reorder required</div>
            </div>
          </div>
        )}
      </div>

      {/* Critical Stock Action Section */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="card-header">
          <div>
            <h4 className="card-title">🚨 Action Required: Medicines Requiring Purchase Orders</h4>
            <p style={{ fontSize: '0.76rem', color: '#64748b', margin: '2px 0 0 0' }}>
              These drugs have dropped below the safe threshold. Click <strong>"Issue PO"</strong> to send an electronic reorder to the supplier.
            </p>
          </div>
          <span className="badge badge-critical">Immediate Attention</span>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Medicine ID</th>
                <th>Medicine Name</th>
                <th>Current Stock</th>
                <th>Safety Buffer</th>
                <th>Daily Consumption</th>
                <th>Estimated Runout</th>
                <th>Supplier Details</th>
                <th>Stock Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {stockData?.criticalAlerts?.map((med: Medicine) => (
                <tr key={med.id}>
                  <td><code>{med.id}</code></td>
                  <td>
                    <strong>{med.name}</strong>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{med.category}</div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 800, fontSize: '1.05rem', color: med.availableQuantity === 0 ? '#dc2626' : '#d97706' }}>
                      {med.availableQuantity}
                    </span> units
                  </td>
                  <td>{med.minimumStockLevel} units</td>
                  <td>{med.dailyConsumptionRate} / day</td>
                  <td>
                    <span style={{ fontWeight: 700, color: (med.estimatedDaysOfSupply ?? 0) <= 3 ? '#dc2626' : '#d97706' }}>
                      {med.estimatedDaysOfSupply ?? 0} days remaining
                    </span>
                  </td>
                  <td style={{ fontSize: '0.78rem' }}>
                    <div>{med.supplierName}</div>
                    <div style={{ color: '#64748b' }}>{med.rackLocation}</div>
                  </td>
                  <td>
                    <span className={`badge badge-${med.availableQuantity === 0 ? 'critical' : 'low'}`}>
                      {med.availableQuantity === 0 ? 'OUT OF STOCK' : 'LOW STOCK'}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        setSelectedMed(med);
                        setIsRestockOpen(true);
                      }}
                    >
                      📦 Issue PO
                    </button>
                  </td>
                </tr>
              ))}

              {(!stockData?.criticalAlerts || stockData.criticalAlerts.length === 0) && (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: '24px', color: '#059669' }}>
                    ✅ All medicines in the pharmacy are currently above minimum safety limits!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reorder Modal */}
      <Modal isOpen={isRestockOpen} onClose={() => setIsRestockOpen(false)} title="Issue Restock Requisition">
        {selectedMed && (
          <form onSubmit={handleReorderSubmit}>
            <p style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '14px' }}>
              Dispatch emergency supply purchase requisition for <strong>{selectedMed.name}</strong>.
            </p>

            <div className="form-group">
              <label>Requisition Quantity (Units)</label>
              <input
                type="number"
                className="form-control"
                required
                min="10"
                value={reorderQty}
                onChange={(e) => setReorderQty(parseInt(e.target.value, 10) || 50)}
              />
            </div>

            <div className="form-group">
              <label>Preferred Supplier</label>
              <input type="text" className="form-control" disabled value={selectedMed.supplierName} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setIsRestockOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Confirm & Dispatch PO
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
