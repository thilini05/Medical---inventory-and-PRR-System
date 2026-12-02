import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { DashboardMetrics, Medicine, RefillReminder } from '../types';

interface DashboardPageProps {
  setPage: (p: string) => void;
  showToast: (type: 'success' | 'danger' | 'info', title: string, message: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ setPage, showToast }) => {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [criticalMedicines, setCriticalMedicines] = useState<Medicine[]>([]);
  const [activeReminders, setActiveReminders] = useState<RefillReminder[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [sumRes, stockRes, remRes] = await Promise.all([
        apiClient.getSummaryMetrics(),
        apiClient.getStockHealth(),
        apiClient.getReminders()
      ]);

      setMetrics(sumRes.metrics);
      setCriticalMedicines(stockRes.criticalAlerts || []);
      setActiveReminders(remRes.reminders || []);
    } catch (err: any) {
      showToast('danger', 'Error Loading Dashboard', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleQuickSend = async (reminderId: string) => {
    try {
      const res = await apiClient.sendReminder(reminderId, 'SMS');
      showToast('success', 'SMS Alert Dispatched', res.message);
      fetchDashboardData();
    } catch (err: any) {
      showToast('danger', 'Dispatch Failed', err.message);
    }
  };

  if (loading && !metrics) {
    return <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading Pharmacy Assistant data...</div>;
  }

  return (
    <div className="page-wrapper">
      {/* Friendly Plain-English System Introduction Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f766e 0%, #0d9488 60%, #0284c7 100%)',
          color: '#ffffff',
          borderRadius: '16px',
          padding: '24px 28px',
          marginBottom: '26px',
          boxShadow: '0 4px 15px rgba(13, 148, 136, 0.25)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
          <div style={{ maxWidth: '820px' }}>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '20px', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: 700 }}>
              💡 System Overview in Plain Words
            </span>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '8px 0 6px 0', letterSpacing: '-0.3px' }}>
              Welcome to the Smart Medical Inventory & Patient Refill Reminder System
            </h2>
            <p style={{ fontSize: '0.88rem', color: '#f0fdfa', lineHeight: 1.6, margin: 0 }}>
              This system acts as an <strong>automated hospital assistant</strong>. It monitors medicine stock levels 24/7 using <strong>Automated Clinical Decision Rules</strong> to warn you before medicines run out or expire, and automatically calculates when patients need their medicine refilled so they never miss a critical daily dose.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', alignSelf: 'center' }}>
            <button
              className="btn btn-secondary btn-sm"
              style={{ backgroundColor: '#ffffff', color: '#0f766e', fontWeight: 700, border: 'none' }}
              onClick={() => setPage('architecture')}
            >
              🧬 See How it Works (Diagram)
            </button>
            <button
              className="btn btn-secondary btn-sm"
              style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.3)' }}
              onClick={() => setPage('datamining')}
            >
              🌳 Explore Decision Engine
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid with Plain Language Explanations */}
      <div className="stats-grid">
        <div className="stat-card teal" onClick={() => setPage('inventory')} style={{ cursor: 'pointer' }}>
          <div className="stat-header">
            <span className="stat-label">Total Medicines in Store</span>
            <span className="stat-icon">💊</span>
          </div>
          <div className="stat-value">{metrics?.totalMedicines || 0}</div>
          <div className="stat-sub">
            Total Valuation: ₹{(metrics?.totalInventoryValuationINR || 0).toLocaleString()} • Click to view all
          </div>
        </div>

        <div className="stat-card red" onClick={() => setPage('stockMonitoring')} style={{ cursor: 'pointer' }}>
          <div className="stat-header">
            <span className="stat-label">Stock Running Low or Empty</span>
            <span className="stat-icon">⚠️</span>
          </div>
          <div className="stat-value">{metrics?.lowStockAlerts || 0}</div>
          <div className="stat-sub">
            {metrics?.outOfStockCount || 0} empty shelves • {metrics?.lowStockCount || 0} below safe buffer
          </div>
        </div>

        <div className="stat-card amber" onClick={() => setPage('expiryMonitoring')} style={{ cursor: 'pointer' }}>
          <div className="stat-header">
            <span className="stat-label">Expiry Date Warnings</span>
            <span className="stat-icon">⏳</span>
          </div>
          <div className="stat-value">{metrics?.expiryAlerts || 0}</div>
          <div className="stat-sub">
            {metrics?.expiredCount || 0} already expired • {metrics?.nearingExpiryCount || 0} expiring in &lt;30 days
          </div>
        </div>

        <div className="stat-card blue" onClick={() => setPage('reminders')} style={{ cursor: 'pointer' }}>
          <div className="stat-header">
            <span className="stat-label">Patient Refills Due</span>
            <span className="stat-icon">🔔</span>
          </div>
          <div className="stat-value">{metrics?.refillRemindersCount || 0}</div>
          <div className="stat-sub">
            {metrics?.overdueRefills || 0} overdue patients • {metrics?.dueTodayRefills || 0} due today
          </div>
        </div>
      </div>

      {/* Quick Action Ribbon */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          backgroundColor: '#ffffff',
          padding: '16px 20px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          marginBottom: '28px',
          alignItems: 'center'
        }}
      >
        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>
          Quick Common Tasks:
        </span>
        <button className="btn btn-primary btn-sm" onClick={() => setPage('inventory')}>
          + Add New Medicine Box
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => setPage('patients')}>
          + Enroll New Patient
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => setPage('datamining')}>
          🌳 Test Decision Tree (AI)
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => setPage('preprocessing')}>
          ⚙️ Clean Messy Data
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => setPage('architecture')}>
          🧬 View 4-Step Diagram
        </button>
      </div>

      {/* Fresh New User Empty Workspace Banner */}
      {metrics?.totalMedicines === 0 && (
        <div style={{ backgroundColor: '#f0fdfa', border: '1px dashed #0d9488', borderRadius: '12px', padding: '24px', textAlign: 'center', marginBottom: '24px' }}>
          <h4 style={{ color: '#0f766e', fontWeight: 800, fontSize: '1.1rem', margin: '0 0 6px 0' }}>
            ✨ Welcome to Your Fresh Workspace!
          </h4>
          <p style={{ color: '#475569', fontSize: '0.85rem', maxWidth: '640px', margin: '0 auto 16px auto', lineHeight: 1.5 }}>
            Your newly registered account starts completely fresh and empty. Add your first medicine batch and patient prescription to start automated stock tracking, Decision Tree surveillance, and refill reminders.
          </p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button className="btn btn-primary btn-sm" onClick={() => setPage('inventory')}>
              + Add First Medicine Batch
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => setPage('patients')}>
              + Enroll First Patient
            </button>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 1.4fr) minmax(300px, 1fr)', gap: '24px' }}>
        {/* Left Column: Low Stock Alerts */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">⚠️ Priority Stock Warnings (Needs Reordering)</h3>
              <p style={{ fontSize: '0.76rem', color: '#64748b', margin: '2px 0 0 0' }}>
                These medicines have breached their safe buffer quantity. Click <strong>"Reorder"</strong> to order more from suppliers.
              </p>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => setPage('stockMonitoring')}>
              View All Monitor
            </button>
          </div>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Medicine Name</th>
                  <th>Batch</th>
                  <th>Current Stock / Minimum</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {criticalMedicines.slice(0, 5).map((med) => (
                  <tr key={med.id}>
                    <td>
                      <strong>{med.name}</strong>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{med.category}</div>
                    </td>
                    <td><code>{med.batchNumber}</code></td>
                    <td>
                      <span style={{ fontWeight: 700, color: med.availableQuantity === 0 ? '#ef4444' : '#f59e0b' }}>
                        {med.availableQuantity}
                      </span>
                      <span style={{ color: '#94a3b8' }}> / {med.minimumStockLevel} min</span>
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
                          apiClient.orderRestock(med.id, 100);
                          showToast('success', 'Purchase Order Created', `Ordered 100 units of ${med.name}`);
                          fetchDashboardData();
                        }}
                      >
                        Reorder
                      </button>
                    </td>
                  </tr>
                ))}
                {criticalMedicines.length === 0 && (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', color: '#10b981', padding: '24px' }}>
                      ✅ All pharmaceutical inventory stock levels are healthy and safe!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Refill Reminders Feed */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">🔔 Patients Needing Medicine Refills</h3>
              <p style={{ fontSize: '0.76rem', color: '#64748b', margin: '2px 0 0 0' }}>
                Patients running low on their daily prescribed doses. Click <strong>"Send SMS"</strong> to remind them.
              </p>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => setPage('reminders')}>
              PRR Hub
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {activeReminders.slice(0, 4).map((rem) => (
              <div
                key={rem.id}
                style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '12px 16px',
                  backgroundColor: rem.status === 'OVERDUE' ? '#fff1f2' : rem.status === 'DUE_TODAY' ? '#fffbeb' : '#ffffff',
                  borderLeft: `4px solid ${rem.status === 'OVERDUE' ? '#ef4444' : rem.status === 'DUE_TODAY' ? '#f59e0b' : '#0284c7'}`
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ fontSize: '0.88rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>
                      {rem.patientName}
                    </h4>
                    <p style={{ fontSize: '0.78rem', color: '#475569', margin: '2px 0 0' }}>
                      {rem.medicineName}
                    </p>
                  </div>
                  <span className={`badge badge-${rem.status === 'OVERDUE' ? 'critical' : rem.status === 'DUE_TODAY' ? 'low' : 'upcoming'}`}>
                    {rem.status === 'OVERDUE' ? 'OVERDUE' : rem.status === 'DUE_TODAY' ? 'DUE TODAY' : 'UPCOMING'}
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                  <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
                    Refill Due: <strong>{rem.dueDate}</strong> ({rem.daysDelta < 0 ? `${Math.abs(rem.daysDelta)} days late` : rem.daysDelta === 0 ? 'Today!' : `in ${rem.daysDelta} days`})
                  </span>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleQuickSend(rem.id)}
                  >
                    📲 Send SMS
                  </button>
                </div>
              </div>
            ))}

            {activeReminders.length === 0 && (
              <div style={{ textAlign: 'center', color: '#64748b', padding: '24px' }}>
                All patient medication refills are up to date!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
