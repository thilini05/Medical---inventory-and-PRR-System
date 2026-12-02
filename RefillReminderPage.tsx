import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { RefillReminder } from '../types';

interface RefillReminderPageProps {
  showToast: (type: 'success' | 'danger' | 'info', title: string, message: string) => void;
}

export const RefillReminderPage: React.FC<RefillReminderPageProps> = ({ showToast }) => {
  const [reminders, setReminders] = useState<RefillReminder[]>([]);
  const [summary, setSummary] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');

  const fetchReminders = async () => {
    try {
      setLoading(true);
      const res = await apiClient.getReminders(statusFilter !== 'ALL' ? statusFilter : undefined);
      setReminders(res.reminders || []);
      setSummary(res.summary);
    } catch (err: any) {
      showToast('danger', 'Error Loading Reminders', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, [statusFilter]);

  const handleSyncReminders = async () => {
    try {
      setLoading(true);
      const res = await apiClient.generateReminders();
      showToast('success', 'Reminders Synchronized', `${res.count} patient refill schedules evaluated by clinical refill engine.`);
      fetchReminders();
    } catch (err: any) {
      showToast('danger', 'Sync Failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSendReminder = async (id: string, channel: string, patientName: string) => {
    try {
      const res = await apiClient.sendReminder(id, channel);
      showToast('success', `${channel} Dispatched`, `Refill reminder sent to ${patientName}`);
      fetchReminders();
    } catch (err: any) {
      showToast('danger', 'Dispatch Failed', err.message);
    }
  };

  const handleFulfill = async (id: string, patientName: string, medName: string) => {
    try {
      await apiClient.fulfillReminder(id);
      showToast('success', 'Refill Completed', `Dispensed 30-day supply of ${medName} to ${patientName}`);
      fetchReminders();
    } catch (err: any) {
      showToast('danger', 'Fulfill Failed', err.message);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Header and Summary Ribbon */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
              Patient Refill Reminder (PRR) System (Module 3.8)
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', marginTop: '4px' }}>
              Automatically calculates when patients will run out of medicine and sends SMS reminders before their bottle is empty.
            </p>
          </div>

          <button className="btn btn-primary" onClick={handleSyncReminders}>
            🔄 Recalculate All Patient Refill Dates
          </button>
        </div>

        {/* Plain English Explanation */}
        <div
          style={{
            marginTop: '16px',
            backgroundColor: '#eff6ff',
            border: '1px solid #bfdbfe',
            padding: '14px 18px',
            borderRadius: '10px'
          }}
        >
          <strong style={{ color: '#1d4ed8', fontSize: '0.9rem' }}>💡 In Simple Words: Why is this important?</strong>
          <p style={{ fontSize: '0.82rem', color: '#334155', margin: '4px 0 0 0', lineHeight: 1.5 }}>
            Many patients with blood pressure, heart disease, or diabetes take medicines every single day. If they forget to refill their prescription, their pills run out and they miss critical doses. 
            <strong> The PRR module counts the pills remaining, figures out the exact day the bottle will be empty, and sends an SMS 2 days in advance so patients never miss a dose!</strong>
          </p>
        </div>

        {summary && (
          <div className="stats-grid" style={{ marginTop: '20px', marginBottom: 0 }}>
            <div className="stat-card red" onClick={() => setStatusFilter('OVERDUE')} style={{ cursor: 'pointer' }}>
              <div className="stat-header">
                <span className="stat-label">Patients Overdue</span>
                <span className="stat-icon">⚠️</span>
              </div>
              <div className="stat-value">{summary.overdueCount}</div>
              <div className="stat-sub">Already ran out of medicine • Send urgent alert</div>
            </div>

            <div className="stat-card amber" onClick={() => setStatusFilter('DUE_TODAY')} style={{ cursor: 'pointer' }}>
              <div className="stat-header">
                <span className="stat-label">Refill Due Today</span>
                <span className="stat-icon">🔔</span>
              </div>
              <div className="stat-value">{summary.dueTodayCount}</div>
              <div className="stat-sub">Last tablet taken today • Needs refill now</div>
            </div>

            <div className="stat-card blue" onClick={() => setStatusFilter('UPCOMING')} style={{ cursor: 'pointer' }}>
              <div className="stat-header">
                <span className="stat-label">Upcoming (2 to 7 Days)</span>
                <span className="stat-icon">📅</span>
              </div>
              <div className="stat-value">{summary.upcomingCount}</div>
              <div className="stat-sub">Advance reminder queue</div>
            </div>

            <div className="stat-card teal" onClick={() => setStatusFilter('ALL')} style={{ cursor: 'pointer' }}>
              <div className="stat-header">
                <span className="stat-label">Total Monitored Patients</span>
                <span className="stat-icon">👥</span>
              </div>
              <div className="stat-value">{summary.total}</div>
              <div className="stat-sub">Active daily prescription regimens</div>
            </div>
          </div>
        )}
      </div>

      {/* Filter Buttons */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          className={`btn ${statusFilter === 'ALL' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setStatusFilter('ALL')}
        >
          All Patient Schedules ({reminders.length})
        </button>
        <button
          className={`btn ${statusFilter === 'OVERDUE' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setStatusFilter('OVERDUE')}
        >
          ⚠️ Overdue Only
        </button>
        <button
          className={`btn ${statusFilter === 'DUE_TODAY' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setStatusFilter('DUE_TODAY')}
        >
          🔔 Due Today Only
        </button>
        <button
          className={`btn ${statusFilter === 'UPCOMING' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setStatusFilter('UPCOMING')}
        >
          📅 Upcoming Only
        </button>
      </div>

      {/* Reminders Cards & Dispatch List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {reminders.map((rem) => {
          const isOverdue = rem.status === 'OVERDUE' || rem.status === 'OVERDUE_ALERTED';
          const isDueToday = rem.status === 'DUE_TODAY';

          return (
            <div
              key={rem.id}
              className="card"
              style={{
                borderLeft: `5px solid ${isOverdue ? '#dc2626' : isDueToday ? '#d97706' : '#0284c7'}`,
                backgroundColor: isOverdue ? '#fff1f2' : isDueToday ? '#fffbeb' : '#ffffff'
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '14px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                      {rem.patientName}
                    </h4>
                    <span className="badge badge-info">{rem.patientId}</span>
                    <span
                      className={`badge badge-${
                        isOverdue ? 'critical' : isDueToday ? 'low' : rem.status === 'REFILLED' ? 'adequate' : 'upcoming'
                      }`}
                    >
                      {rem.status === 'OVERDUE' ? 'OVERDUE' : rem.status === 'DUE_TODAY' ? 'DUE TODAY' : rem.status === 'REFILLED' ? 'REFILLED' : 'UPCOMING'}
                    </span>
                    <span className="badge badge-info">Urgency: {rem.urgency}</span>
                  </div>

                  <p style={{ fontSize: '0.86rem', color: '#334155', fontWeight: 600, marginTop: '6px' }}>
                    Prescribed Medicine: <strong>{rem.medicineName}</strong>
                  </p>

                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>
                    Expected Refill Due Date: <strong>{rem.dueDate}</strong> ({rem.daysDelta < 0 ? `${Math.abs(rem.daysDelta)} days late` : rem.daysDelta === 0 ? 'DUE TODAY' : `in ${rem.daysDelta} days`}) • Patient Mobile: <strong>{rem.phone}</strong>
                  </div>

                  {/* Simulated Reminder Message Box */}
                  <div
                    style={{
                      marginTop: '12px',
                      backgroundColor: '#f1f5f9',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      fontSize: '0.78rem',
                      fontFamily: 'JetBrains Mono, monospace',
                      color: '#0f172a',
                      border: '1px dashed #cbd5e1'
                    }}
                  >
                    💬 SMS Text Sent to Patient: "{rem.message}"
                  </div>

                  {rem.lastSent && (
                    <div style={{ fontSize: '0.74rem', color: '#059669', marginTop: '6px', fontWeight: 600 }}>
                      ✓ Message dispatched on {rem.lastSent} via {rem.channel}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '160px' }}>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleSendReminder(rem.id, 'SMS', rem.patientName)}
                  >
                    📲 Send SMS Alert
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleSendReminder(rem.id, 'WhatsApp', rem.patientName)}
                  >
                    💬 Send WhatsApp
                  </button>
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => handleFulfill(rem.id, rem.patientName, rem.medicineName)}
                  >
                    ✅ Mark Refill Dispensed
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {reminders.length === 0 && !loading && (
          <div className="card" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
            No patient refill reminders match the current filter.
          </div>
        )}
      </div>
    </div>
  );
};
