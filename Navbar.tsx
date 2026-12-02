import React, { useState } from 'react';
import { User, DashboardMetrics } from '../types';
import { Modal } from './Modal';

interface NavbarProps {
  page: string;
  setPage: (p: string) => void;
  currentUser: User | null;
  metrics: DashboardMetrics | null;
  onLogout: () => void;
  onToggleSidebar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  page,
  setPage,
  currentUser,
  metrics,
  onLogout,
  onToggleSidebar
}) => {
  const [showHospitalGuide, setShowHospitalGuide] = useState(false);

  const pageMeta: Record<string, { title: string; subtitle: string; icon: string }> = {
    dashboard: { title: "Pharmacy Command Center", subtitle: "Live stock indicators, shortage warnings, and today's patient refill schedule", icon: "📊" },
    inventory: { title: "Medicine Stock Directory", subtitle: "All medicine bottles, available quantities, batch codes, and safe buffer levels", icon: "💊" },
    patients: { title: "Patient Prescriptions", subtitle: "Registered patients, their daily tablet dosages, and scheduled refill dates", icon: "👥" },
    preprocessing: { title: "Record Validation & Standardization", subtitle: "Validates hospital stock records, eliminates duplicates, and standardizes batch formats", icon: "⚙️" },
    datamining: { title: "Clinical Decision Engine", subtitle: "Automated clinical rules and triage logic that evaluate stock availability and reorder urgency", icon: "🌳" },
    stockMonitoring: { title: "Low Stock Surveillance", subtitle: "Warns before shelves go empty and calculates how many days of stock remain", icon: "📦" },
    expiryMonitoring: { title: "Expiry Date Surveillance", subtitle: "Tracks medicine shelf-life and isolates expired batches so patients stay safe", icon: "📅" },
    reminders: { title: "Patient Refill Reminders", subtitle: "Automatically texts or calls patients 2 days before their medicine runs out", icon: "🔔" },
    reports: { title: "Hospital Reports & Audits", subtitle: "Download complete inventory, expiry, and patient adherence records as CSV or PDF", icon: "📑" },
    architecture: { title: "Hospital Operational Flowchart", subtitle: "Step-by-step visual workflow of Stock Collection, Record Validation, Decision Engine, and Patient Alerts", icon: "🧬" }
  };

  const meta = pageMeta[page] || { title: "PRR Hospital System", subtitle: "Hospital Medicine Inventory & Patient Refill Platform", icon: "🏥" };

  return (
    <>
      <header className="top-navbar">
        <div className="top-nav-left">
          {onToggleSidebar && (
            <button
              className="btn btn-secondary btn-sm"
              onClick={onToggleSidebar}
              title="Toggle Menu"
            >
              ☰
            </button>
          )}
          <div className="nav-page-title">
            <h2>{meta.icon} {meta.title}</h2>
            <span>{meta.subtitle}</span>
          </div>
        </div>

        <div className="top-nav-right">
          {/* Hospital Guide Button */}
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setShowHospitalGuide(true)}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#0d9488', borderColor: '#99f6e4', fontWeight: 700 }}
            title="Read how this hospital system works"
          >
            🏥 Hospital System Guide
          </button>

          {/* Real-time Alert Counters */}
          {metrics && (
            <>
              <button
                className="badge-counter danger"
                onClick={() => setPage('stockMonitoring')}
                title="Medicines needing immediate reorder"
              >
                ⚠️ Low Stock: <strong>{metrics.lowStockAlerts}</strong>
              </button>

              <button
                className="badge-counter warning"
                onClick={() => setPage('expiryMonitoring')}
                title="Medicines nearing expiry or expired"
              >
                ⏳ Expiry Risk: <strong>{metrics.expiryAlerts}</strong>
              </button>

              <button
                className="badge-counter info"
                onClick={() => setPage('reminders')}
                title="Patients due for a medicine refill"
              >
                🔔 Refills Due: <strong>{metrics.overdueRefills + metrics.dueTodayRefills}</strong>
              </button>
            </>
          )}

          {/* User Pill */}
          {currentUser && (
            <div className="user-profile-pill">
              <div className="user-avatar-circle">
                {currentUser.name.charAt(0)}
              </div>
              <div className="user-details">
                <span className="uname">{currentUser.name}</span>
                <span className="urole">{currentUser.role.replace('_', ' ')}</span>
              </div>
              <button
                className="btn btn-secondary btn-sm"
                onClick={onLogout}
                title="Sign Out"
              >
                🚪 Exit
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Hospital System Guide Modal */}
      <Modal
        isOpen={showHospitalGuide}
        onClose={() => setShowHospitalGuide(false)}
        title="🏥 How This Hospital Pharmacy & Refill System Works"
        maxWidth="720px"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', lineHeight: 1.6, fontSize: '0.88rem', color: '#334155' }}>
          <div style={{ backgroundColor: '#f0fdfa', border: '1px solid #99f6e4', padding: '16px', borderRadius: '10px' }}>
            <h4 style={{ color: '#0f766e', fontWeight: 800, margin: '0 0 6px 0', fontSize: '1rem' }}>
              🏥 Purpose of this Hospital Platform
            </h4>
            <p style={{ margin: 0 }}>
              Hospital pharmacies manage thousands of critical medicines and hundreds of chronic patients (e.g. Blood Pressure, Diabetes, Cardiac Care). 
              <strong> This system automates inventory tracking, triggers timely restock purchase orders before shelves run empty, safely quarantines expired batches, and automatically texts patients to ensure uninterrupted daily medication routines.</strong>
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px' }}>
              <strong style={{ color: '#0284c7' }}>1. Medicine Inventory Management:</strong>
              <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                Maintains medicine name, batch number, available quantities, shelf location, and minimum safe buffer limits.
              </p>
            </div>

            <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px' }}>
              <strong style={{ color: '#0d9488' }}>2. Automated Decision Engine:</strong>
              <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                Evaluates every medicine in real time: Is it expired? Is it empty? Has it breached minimum buffer? Recommends immediate clinical action.
              </p>
            </div>

            <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px' }}>
              <strong style={{ color: '#d97706' }}>3. Expiry Surveillance:</strong>
              <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                Flags batches expiring within 30 days for priority First-In, First-Out (FIFO) dispensing, and locks expired medicines in quarantine.
              </p>
            </div>

            <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px' }}>
              <strong style={{ color: '#10b981' }}>4. Patient Refill Reminders (PRR):</strong>
              <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                Tracks patient remaining pill counts and automatically dispatches SMS notifications 2 days prior to runout date.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'right', marginTop: '10px' }}>
            <button className="btn btn-primary btn-sm" onClick={() => setShowHospitalGuide(false)}>
              Back to System
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
