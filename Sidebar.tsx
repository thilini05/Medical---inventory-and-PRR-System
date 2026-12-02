import React from 'react';

interface SidebarProps {
  page: string;
  setPage: (p: string) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
  alerts: { lowStock: number; expiry: number; refill: number };
}

export const Sidebar: React.FC<SidebarProps> = ({
  page,
  setPage,
  collapsed,
  mobileOpen,
  setMobileOpen,
  alerts
}) => {
  const handleNav = (targetPage: string) => {
    setPage(targetPage);
    if (mobileOpen) setMobileOpen(false);
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-header">
        <div className="logo-badge">Rx</div>
        {!collapsed && (
          <div className="logo-text">
            <h1>PRR Hospital</h1>
            <p>Pharmacy & Refills</p>
          </div>
        )}
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section-title">{!collapsed && "Hospital Overview"}</div>
        <button
          className={`nav-item ${page === 'dashboard' ? 'active' : ''}`}
          onClick={() => handleNav('dashboard')}
          title="Hospital Dashboard"
        >
          <span className="nav-item-icon">📊</span>
          {!collapsed && <span>Dashboard</span>}
        </button>

        <button
          className={`nav-item ${page === 'architecture' ? 'active' : ''}`}
          onClick={() => handleNav('architecture')}
          title="Hospital Operational Flowchart"
        >
          <span className="nav-item-icon">🧬</span>
          {!collapsed && <span>Operational Flowchart</span>}
        </button>

        <div className="sidebar-section-title">{!collapsed && "Pharmacy Operations"}</div>
        <button
          className={`nav-item ${page === 'inventory' ? 'active' : ''}`}
          onClick={() => handleNav('inventory')}
          title="Medicine Stock Directory"
        >
          <span className="nav-item-icon">💊</span>
          {!collapsed && <span>Medicine Stock (3.2)</span>}
        </button>

        <button
          className={`nav-item ${page === 'patients' ? 'active' : ''}`}
          onClick={() => handleNav('patients')}
          title="Patient Prescriptions & Records"
        >
          <span className="nav-item-icon">👥</span>
          {!collapsed && <span>Patient Prescriptions (3.3)</span>}
        </button>

        <button
          className={`nav-item ${page === 'reminders' ? 'active' : ''}`}
          onClick={() => handleNav('reminders')}
          title="Patient Refill Reminders"
        >
          <span className="nav-item-icon">🔔</span>
          {!collapsed && <span>Refill Reminders (3.8)</span>}
          {!collapsed && alerts.refill > 0 && (
            <span className="nav-item-badge alert">{alerts.refill}</span>
          )}
        </button>

        <div className="sidebar-section-title">{!collapsed && "Clinical Automation"}</div>
        <button
          className={`nav-item ${page === 'datamining' ? 'active' : ''}`}
          onClick={() => handleNav('datamining')}
          title="Clinical Decision Engine & Rules"
        >
          <span className="nav-item-icon">🌳</span>
          {!collapsed && <span>Decision Engine (3.5)</span>}
        </button>

        <button
          className={`nav-item ${page === 'preprocessing' ? 'active' : ''}`}
          onClick={() => handleNav('preprocessing')}
          title="Data Validation & Standardization"
        >
          <span className="nav-item-icon">⚙️</span>
          {!collapsed && <span>Record Validation (3.4)</span>}
        </button>

        <div className="sidebar-section-title">{!collapsed && "Safety Surveillance"}</div>
        <button
          className={`nav-item ${page === 'stockMonitoring' ? 'active' : ''}`}
          onClick={() => handleNav('stockMonitoring')}
          title="Shortage & Stockout Monitor"
        >
          <span className="nav-item-icon">📦</span>
          {!collapsed && <span>Low Stock Monitor (3.6)</span>}
          {!collapsed && alerts.lowStock > 0 && (
            <span className="nav-item-badge alert">{alerts.lowStock}</span>
          )}
        </button>

        <button
          className={`nav-item ${page === 'expiryMonitoring' ? 'active' : ''}`}
          onClick={() => handleNav('expiryMonitoring')}
          title="Batch Shelf-Life & Expiry Surveillance"
        >
          <span className="nav-item-icon">📅</span>
          {!collapsed && <span>Expiry Monitor (3.7)</span>}
          {!collapsed && alerts.expiry > 0 && (
            <span className="nav-item-badge alert">{alerts.expiry}</span>
          )}
        </button>

        <div className="sidebar-section-title">{!collapsed && "Hospital Reports"}</div>
        <button
          className={`nav-item ${page === 'reports' ? 'active' : ''}`}
          onClick={() => handleNav('reports')}
          title="Hospital Audits & Reports"
        >
          <span className="nav-item-icon">📑</span>
          {!collapsed && <span>Hospital Reports (3.9)</span>}
        </button>
      </nav>

      <div className="sidebar-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: '#64748b' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span>
          {!collapsed && <span>Hospital System Active</span>}
        </div>
      </div>
    </aside>
  );
};
