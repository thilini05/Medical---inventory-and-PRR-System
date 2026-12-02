import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';

interface ReportsPageProps {
  showToast: (type: 'success' | 'danger' | 'info', title: string, message: string) => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ showToast }) => {
  const [reportType, setReportType] = useState<'inventory' | 'expiry' | 'refill'>('inventory');
  const [reportData, setReportData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchReport = async () => {
    try {
      setLoading(true);
      let res;
      if (reportType === 'inventory') {
        res = await apiClient.getInventoryReport();
      } else if (reportType === 'expiry') {
        res = await apiClient.getExpiryReport();
      } else {
        res = await apiClient.getRefillReport();
      }
      setReportData(res);
    } catch (err: any) {
      showToast('danger', 'Error Generating Report', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [reportType]);

  const handleExportCSV = () => {
    if (!reportData || !reportData.data || reportData.data.length === 0) {
      showToast('info', 'No Data', 'No records to export');
      return;
    }

    const rows = reportData.data;
    const headers = Object.keys(rows[0]);
    const csvContent = [
      headers.join(','),
      ...rows.map((row: any) =>
        headers.map((h) => `"${String(row[h] ?? '').replace(/"/g, '""')}"`).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${reportType}_report_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('success', 'Report Exported', 'CSV downloaded successfully.');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="page-wrapper">
      {/* Header and Controls */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
              Report Generation Module (Module 3.9)
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '4px' }}>
              Comprehensive audits for clinical stock availability, expiry timeline exposures, and patient medication refill compliance.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-secondary btn-sm" onClick={handleExportCSV}>
              📥 Export CSV
            </button>
            <button className="btn btn-primary btn-sm" onClick={handlePrint}>
              🖨️ Print / Save PDF
            </button>
          </div>
        </div>

        {/* Report Switcher */}
        <div style={{ display: 'flex', gap: '8px', marginTop: '18px' }}>
          <button
            className={`btn ${reportType === 'inventory' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setReportType('inventory')}
          >
            📦 Inventory Audit Report
          </button>
          <button
            className={`btn ${reportType === 'expiry' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setReportType('expiry')}
          >
            ⏳ Expiry Risk & Batch Report
          </button>
          <button
            className={`btn ${reportType === 'refill' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setReportType('refill')}
          >
            🔔 Patient Refill Adherence Report
          </button>
        </div>
      </div>

      {/* Generated Report Display */}
      <div className="card">
        <div className="card-header">
          <div>
            <h4 className="card-title">{reportData?.reportTitle || 'Audit Report'}</h4>
            <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: '2px' }}>
              Generated on {reportData?.generatedAt || new Date().toISOString()} • PRR Certified
            </div>
          </div>
          <span className="badge badge-adequate">Total Records: {reportData?.data?.length || 0}</span>
        </div>

        <div className="table-responsive">
          {reportType === 'inventory' && (
            <table className="custom-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Medicine</th>
                  <th>Category</th>
                  <th>Batch</th>
                  <th>Stock Qty</th>
                  <th>Min Level</th>
                  <th>Est. Days Supply</th>
                  <th>Stock Value (INR)</th>
                  <th>Clinical Status</th>
                </tr>
              </thead>
              <tbody>
                {reportData?.data?.map((r: any) => (
                  <tr key={r.id}>
                    <td><code>{r.id}</code></td>
                    <td><strong>{r.name}</strong></td>
                    <td>{r.category}</td>
                    <td><code>{r.batchNumber}</code></td>
                    <td><span style={{ fontWeight: 700 }}>{r.availableQuantity}</span></td>
                    <td>{r.minimumStockLevel}</td>
                    <td>{r.estimatedDaysOfSupply} days</td>
                    <td>₹{r.totalStockValue}</td>
                    <td>
                      <span className={`badge badge-${r.status === 'EXPIRED' ? 'expired' : r.status === 'OUT_OF_STOCK' ? 'critical' : r.status === 'LOW_STOCK' ? 'low' : 'adequate'}`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {reportType === 'expiry' && (
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Batch</th>
                  <th>Expiry Date</th>
                  <th>Days To Expiry</th>
                  <th>Stock Affected</th>
                  <th>Risk Level</th>
                  <th>Exposure (INR)</th>
                  <th>Recommended Protocol</th>
                </tr>
              </thead>
              <tbody>
                {reportData?.data?.map((r: any) => (
                  <tr key={r.batchNumber}>
                    <td><strong>{r.name}</strong></td>
                    <td><code>{r.batchNumber}</code></td>
                    <td>{r.expiryDate}</td>
                    <td>
                      <strong style={{ color: r.daysToExpiry <= 0 ? '#dc2626' : r.daysToExpiry <= 30 ? '#d97706' : '#059669' }}>
                        {r.daysToExpiry <= 0 ? `Expired (${Math.abs(r.daysToExpiry)}d ago)` : `${r.daysToExpiry} days`}
                      </strong>
                    </td>
                    <td>{r.stockAffected} units</td>
                    <td>
                      <span className={`badge badge-${r.daysToExpiry <= 0 ? 'expired' : r.daysToExpiry <= 30 ? 'critical' : 'adequate'}`}>
                        {r.riskLevel}
                      </span>
                    </td>
                    <td>₹{r.financialExposureINR}</td>
                    <td>{r.actionRecommended}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {reportType === 'refill' && (
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Patient ID</th>
                  <th>Patient Name</th>
                  <th>Contact</th>
                  <th>Medicine</th>
                  <th>Dosage</th>
                  <th>Adherence Rate</th>
                  <th>Remaining</th>
                  <th>Next Due Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {reportData?.data?.map((r: any, idx: number) => (
                  <tr key={idx}>
                    <td><code>{r.patientId}</code></td>
                    <td><strong>{r.patientName}</strong></td>
                    <td>{r.contact}</td>
                    <td>{r.medicineName}</td>
                    <td>{r.dosage}</td>
                    <td><span className="badge badge-adequate">{r.adherenceRate}</span></td>
                    <td>{r.quantityRemaining} units</td>
                    <td><strong>{r.nextRefillDate}</strong></td>
                    <td>
                      <span className={`badge badge-${r.reminderStatus === 'OVERDUE' ? 'critical' : r.reminderStatus === 'DUE_TODAY' ? 'low' : 'upcoming'}`}>
                        {r.reminderStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
