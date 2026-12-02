import React, { useState } from 'react';
import { apiClient } from '../services/api';
import { User } from '../types';

interface AuthPageProps {
  onLoginSuccess: (user: User) => void;
  showToast: (type: 'success' | 'danger' | 'info', title: string, message: string) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess, showToast }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('admin@prr-health.org');
  const [password, setPassword] = useState('admin');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'administrator' | 'medical_staff' | 'patient'>('administrator');
  const [department, setDepartment] = useState('Chief Medical Operations');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [loading, setLoading] = useState(false);

  const handleQuickFill = (roleChoice: 'administrator' | 'medical_staff' | 'patient') => {
    if (roleChoice === 'administrator') {
      setEmail('admin@prr-health.org');
      setPassword('admin');
    } else if (roleChoice === 'medical_staff') {
      setEmail('staff@prr-health.org');
      setPassword('staff');
    } else {
      setEmail('patient@prr-health.org');
      setPassword('patient');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isRegister) {
        const res = await apiClient.register({
          name,
          email,
          password,
          role,
          department,
          phone
        });
        showToast('success', 'Account Registered', 'Welcome to PRR Healthcare System.');
        onLoginSuccess(res.user);
      } else {
        const res = await apiClient.login({ email, password });
        showToast('success', 'Authentication Successful', `Logged in as ${res.user.name}`);
        onLoginSuccess(res.user);
      }
    } catch (err: any) {
      showToast('danger', 'Authentication Failed', err.message || 'Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f1f5f9',
        padding: '24px'
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(300px, 460px) minmax(320px, 500px)',
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.12)',
          maxWidth: '960px',
          width: '100%',
          border: '1px solid #e2e8f0'
        }}
      >
        {/* Left Branding Panel */}
        <div
          style={{
            background: 'linear-gradient(145deg, #0f766e 0%, #0d9488 50%, #0284c7 100%)',
            color: '#ffffff',
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.4rem',
                  fontWeight: 800
                }}
              >
                Rx
              </div>
              <div>
                <h1 style={{ fontSize: '1.35rem', fontWeight: 800, margin: 0, letterSpacing: '-0.3px' }}>
                  PRR System
                </h1>
                <p style={{ fontSize: '0.75rem', margin: 0, color: '#ccfbf1', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                  Hospital Pharmacy & Refill Platform
                </p>
              </div>
            </div>

            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, lineHeight: 1.3, marginBottom: '14px' }}>
              Intelligent Medical Stock & Patient Refill Tracking
            </h2>
            <p style={{ fontSize: '0.86rem', color: '#e0f2fe', lineHeight: 1.6, marginBottom: '24px' }}>
              Automated healthcare inventory management powered by clinical decision logic, fail-safe safety rules, expiry tracking, and proactive patient refill scheduling.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.84rem' }}>
                <span>✨</span> <strong>Decision Tree Stock Classification</strong>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.84rem' }}>
                <span>🔔</span> <strong>Patient Refill Reminder (PRR) Engine</strong>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.84rem' }}>
                <span>📅</span> <strong>Expiry & Quarantine Automated Tracking</strong>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.84rem' }}>
                <span>⚙️</span> <strong>Robust Data Preprocessing Pipeline</strong>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '16px', fontSize: '0.75rem', color: '#ccfbf1' }}>
            Hospital & Clinic Ready • Decision Support System
          </div>
        </div>

        {/* Right Form Panel */}
        <div style={{ padding: '40px' }}>
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>
              {isRegister ? 'Create PRR Account' : 'Sign in to Portal'}
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '4px' }}>
              {isRegister
                ? 'Register your account to manage your own hospital stock and patients (starts completely fresh and empty).'
                : 'Select a role or enter your credentials to access system modules'}
            </p>
          </div>

          {/* Quick switch test accounts */}
          {!isRegister && (
            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                Demo Credentials Quick Switch:
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px', marginTop: '6px' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleQuickFill('administrator')}
                  style={{ fontSize: '0.75rem' }}
                >
                  👑 Admin
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleQuickFill('medical_staff')}
                  style={{ fontSize: '0.75rem' }}
                >
                  🩺 Staff
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleQuickFill('patient')}
                  style={{ fontSize: '0.75rem' }}
                >
                  👤 Patient
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dr. Priya Raman"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Role</label>
                    <select
                      className="form-control"
                      value={role}
                      onChange={(e: any) => setRole(e.target.value)}
                    >
                      <option value="administrator">Administrator</option>
                      <option value="medical_staff">Medical Staff / Pharmacist</option>
                      <option value="patient">Patient</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="text"
                      className="form-control"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Department / Clinic</label>
                  <input
                    type="text"
                    className="form-control"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g. Inpatient Pharmacy"
                  />
                </div>
              </>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                className="form-control"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@hospital.org"
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '100%', marginTop: '10px', padding: '12px' }}
            >
              {loading ? 'Authenticating...' : isRegister ? 'Register Account' : 'Sign In to System'}
            </button>
          </form>

          <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.82rem', color: '#64748b' }}>
            {isRegister ? (
              <span>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setIsRegister(false)}
                  style={{ background: 'none', border: 'none', color: '#0d9488', fontWeight: 700, cursor: 'pointer' }}
                >
                  Log In
                </button>
              </span>
            ) : (
              <span>
                Need a new clinical staff account?{' '}
                <button
                  type="button"
                  onClick={() => setIsRegister(true)}
                  style={{ background: 'none', border: 'none', color: '#0d9488', fontWeight: 700, cursor: 'pointer' }}
                >
                  Register Here
                </button>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
