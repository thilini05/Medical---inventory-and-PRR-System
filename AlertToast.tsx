import React, { useEffect } from 'react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'danger' | 'info';
  title: string;
  message: string;
}

interface AlertToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const AlertToast: React.FC<AlertToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: (id: string) => void }> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const icons = {
    success: '✅',
    danger: '⚠️',
    info: 'ℹ️'
  };

  return (
    <div className={`toast ${toast.type}`}>
      <span style={{ fontSize: '1.2rem' }}>{icons[toast.type]}</span>
      <div style={{ flex: 1 }}>
        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>{toast.title}</h4>
        <p style={{ fontSize: '0.78rem', margin: '2px 0 0', color: '#64748b' }}>{toast.message}</p>
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', fontSize: '1rem' }}
      >
        ✕
      </button>
    </div>
  );
};
