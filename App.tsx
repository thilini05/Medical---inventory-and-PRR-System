import React, { useState, useEffect } from 'react';
import './App.css';
import { User, DashboardMetrics } from './types';
import { apiClient } from './services/api';

// Components
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { AlertToast, ToastMessage } from './components/AlertToast';

// Pages (Each page separately in src/pages as TSX)
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { InventoryPage } from './pages/InventoryPage';
import { PatientsPage } from './pages/PatientsPage';
import { DataPreprocessingPage } from './pages/DataPreprocessingPage';
import { DataMiningPage } from './pages/DataMiningPage';
import { StockMonitoringPage } from './pages/StockMonitoringPage';
import { ExpiryMonitoringPage } from './pages/ExpiryMonitoringPage';
import { RefillReminderPage } from './pages/RefillReminderPage';
import { ReportsPage } from './pages/ReportsPage';
import { SystemArchitecturePage } from './pages/SystemArchitecturePage';

export default function App() {
  // Authentication & Session
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('prr_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Navigation State
  const [page, setPage] = useState<string>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Live Metrics & Telemetry
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);

  // Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (type: 'success' | 'danger' | 'info', title: string, message: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    setToasts((prev) => [...prev, { id, type, title, message }]);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const fetchGlobalMetrics = async () => {
    try {
      const res = await apiClient.getSummaryMetrics();
      if (res && res.metrics) {
        setMetrics(res.metrics);
      }
    } catch (e) {
      // Backend offline or starting
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchGlobalMetrics();
      const interval = setInterval(fetchGlobalMetrics, 15000);
      return () => clearInterval(interval);
    }
  }, [currentUser, page]);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('prr_current_user', JSON.stringify(user));
    setPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('prr_current_user');
    showToast('info', 'Logged Out', 'You have been safely signed out.');
  };

  // If user is not authenticated, render AuthPage
  if (!currentUser) {
    return (
      <>
        <AuthPage onLoginSuccess={handleLoginSuccess} showToast={showToast} />
        <AlertToast toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  const alertCounts = {
    lowStock: metrics?.lowStockAlerts || 0,
    expiry: metrics?.expiryAlerts || 0,
    refill: (metrics?.overdueRefills || 0) + (metrics?.dueTodayRefills || 0)
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar
        page={page}
        setPage={setPage}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
        alerts={alertCounts}
      />

      {/* Main Content Area */}
      <div className="main-content">
        <Navbar
          page={page}
          setPage={setPage}
          currentUser={currentUser}
          metrics={metrics}
          onLogout={handleLogout}
          onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        />

        {/* Dynamic Page Rendering */}
        <main>
          {page === 'dashboard' && <DashboardPage setPage={setPage} showToast={showToast} />}
          {page === 'inventory' && <InventoryPage showToast={showToast} />}
          {page === 'patients' && <PatientsPage showToast={showToast} />}
          {page === 'preprocessing' && <DataPreprocessingPage showToast={showToast} />}
          {page === 'datamining' && <DataMiningPage showToast={showToast} />}
          {page === 'stockMonitoring' && <StockMonitoringPage showToast={showToast} />}
          {page === 'expiryMonitoring' && <ExpiryMonitoringPage showToast={showToast} />}
          {page === 'reminders' && <RefillReminderPage showToast={showToast} />}
          {page === 'reports' && <ReportsPage showToast={showToast} />}
          {page === 'architecture' && <SystemArchitecturePage showToast={showToast} />}
        </main>
      </div>

      {/* Toast Notification Container */}
      <AlertToast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
