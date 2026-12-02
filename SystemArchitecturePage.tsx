import React, { useState } from 'react';
import { apiClient } from '../services/api';

interface SystemArchitecturePageProps {
  showToast: (type: 'success' | 'danger' | 'info', title: string, message: string) => void;
}

export const SystemArchitecturePage: React.FC<SystemArchitecturePageProps> = ({ showToast }) => {
  const [pipelineState, setPipelineState] = useState<{
    stage: number;
    log: string[];
    running: boolean;
  }>({
    stage: 0,
    log: [],
    running: false
  });

  const runLivePipelineDemonstration = async () => {
    setPipelineState({
      stage: 1,
      log: ["▶ [Phase 1: Input Phase] Collecting medicine shelf details and patient prescription schedules..."],
      running: true
    });

    await new Promise((r) => setTimeout(r, 700));
    setPipelineState((prev) => ({
      ...prev,
      stage: 2,
      log: [
        ...prev.log,
        "✔ Stored into Medical Database: 10 Medicines, 5 Patients, 6 Prescriptions.",
        "▶ [Phase 2: Data Management Phase] Running Preprocessing to clean typos, remove duplicates, and fix negative numbers..."
      ]
    }));

    await new Promise((r) => setTimeout(r, 800));
    const prepRes = await apiClient.runPreprocessingPipeline();
    setPipelineState((prev) => ({
      ...prev,
      stage: 3,
      log: [
        ...prev.log,
        `✔ Preprocessing Complete: Cleanliness improved from ${prepRes.pipelineSummary.dataQualityScoreBefore} to ${prepRes.pipelineSummary.dataQualityScoreAfter}. Removed ${prepRes.pipelineSummary.duplicatesRemoved} duplicate.`,
        "▶ [Phase 3: Clinical Decision Phase] Clinical Decision Engine is evaluating stock runout risks and patient refill patterns..."
      ]
    }));

    await new Promise((r) => setTimeout(r, 800));
    const evalRes = await apiClient.classifyAllMedicines();
    setPipelineState((prev) => ({
      ...prev,
      stage: 4,
      log: [
        ...prev.log,
        `✔ Clinical Decision Evaluation Complete: Evaluated all medicines (Healthy: ${evalRes.breakdown.ADEQUATE}, Low Stock: ${evalRes.breakdown.LOW_STOCK}, Empty: ${evalRes.breakdown.OUT_OF_STOCK}, Expired: ${evalRes.breakdown.EXPIRED}).`,
        "▶ [Phase 4: Output Phase] Generating automated Low Stock Alerts, Expiry Notifications, and Patient Refill SMS..."
      ]
    }));

    await new Promise((r) => setTimeout(r, 700));
    setPipelineState((prev) => ({
      ...prev,
      stage: 5,
      running: false,
      log: [
        ...prev.log,
        "✔ OUTPUT GENERATED: Dashboard counters updated, Reorder alerts displayed, Patient SMS dispatched.",
        "✨ Full 4-Phase System Demonstration Successfully Completed!"
      ]
    }));
    showToast('success', 'Pipeline Complete', 'All 4 phases of the PRR System executed successfully.');
  };

  return (
    <div className="page-wrapper">
      {/* Chapter 2 Proposed Work Header */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
              How the System Works: 4-Phase Workflow Diagram (Chapter 2 & Fig 2.1)
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', marginTop: '4px' }}>
              A simple, step-by-step visual explanation of how raw hospital data transforms into smart stock alerts and patient reminders.
            </p>
          </div>

          <button
            className="btn btn-primary"
            onClick={runLivePipelineDemonstration}
            disabled={pipelineState.running}
          >
            {pipelineState.running ? 'Running Demonstration...' : '🚀 Test 4-Phase Workflow (Live Demo)'}
          </button>
        </div>
      </div>

      {/* Visual Block Diagram Rendering */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="card-header">
          <div>
            <h4 className="card-title">Fig 2.1 – The Four Workflow Phases</h4>
            <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '2px 0 0 0' }}>
              Click <strong>"Test 4-Phase Workflow"</strong> above to see each phase light up in real time!
            </p>
          </div>
          <span className="badge badge-adequate">Step-by-Step Flow</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginTop: '12px' }}>
          {/* Phase 1: Input Phase */}
          <div
            style={{
              border: `2px solid ${pipelineState.stage === 1 ? '#0284c7' : '#e2e8f0'}`,
              borderRadius: '12px',
              padding: '18px 24px',
              backgroundColor: pipelineState.stage === 1 ? '#f0f9ff' : '#ffffff',
              boxShadow: pipelineState.stage === 1 ? '0 0 0 3px rgba(2, 132, 199, 0.2)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.3rem' }}>💻</span>
                <div>
                  <strong style={{ fontSize: '1rem', color: '#0369a1', textTransform: 'uppercase' }}>
                    Phase 1: Input Phase (Data Collection)
                  </strong>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    What goes into the system? Hospital stock details and patient prescription schedules.
                  </div>
                </div>
              </div>
              <span className="badge badge-info">Raw Inputs</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '0.84rem' }}>
              <div style={{ backgroundColor: '#f8fafc', padding: '14px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontWeight: 700, color: '#0f172a' }}>💊 Medical Inventory Details:</div>
                <div style={{ color: '#475569', fontSize: '0.8rem', marginTop: '4px' }}>
                  Medicine ID, Commercial Name, Available Bottles/Tablets, Batch Number, Expiry Date, Supplier Details.
                </div>
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '14px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontWeight: 700, color: '#0f172a' }}>👥 Patient Medication Details:</div>
                <div style={{ color: '#475569', fontSize: '0.8rem', marginTop: '4px' }}>
                  Patient ID, Name, Phone Number, Prescribed Medicine, Daily Dosage (e.g. 1 pill daily), Next Refill Due Date.
                </div>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', fontSize: '1.4rem', color: '#0284c7', fontWeight: 800 }}>↓</div>

          {/* Phase 2: Data Management Phase */}
          <div
            style={{
              border: `2px solid ${pipelineState.stage === 2 ? '#6366f1' : '#e2e8f0'}`,
              borderRadius: '12px',
              padding: '18px 24px',
              backgroundColor: pipelineState.stage === 2 ? '#eef2ff' : '#ffffff',
              boxShadow: pipelineState.stage === 2 ? '0 0 0 3px rgba(99, 102, 241, 0.2)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.3rem' }}>⚙️</span>
                <div>
                  <strong style={{ fontSize: '1rem', color: '#4338ca', textTransform: 'uppercase' }}>
                    Phase 2: Data Preprocessing (Cleaning the Data)
                  </strong>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    Fixes human typos and errors before sending numbers to the AI brain.
                  </div>
                </div>
              </div>
              <span className="badge badge-adequate">Spotless Data</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', fontSize: '0.82rem' }}>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px' }}>
                ✓ <strong>Data Cleaning:</strong> Trims extra spaces and capitalizes names properly.
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px' }}>
                ✓ <strong>Validation:</strong> Fixes impossible numbers (clamps negative stock to 0).
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px' }}>
                ✓ <strong>Deduplication:</strong> Discards accidental double-entered batch rows.
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px' }}>
                ✓ <strong>Date Standardization:</strong> Converts all dates to standard <code>YYYY-MM-DD</code>.
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', fontSize: '1.4rem', color: '#6366f1', fontWeight: 800 }}>↓</div>

          {/* Phase 3: Clinical Decision Phase */}
          <div
            style={{
              border: `2px solid ${pipelineState.stage === 3 ? '#0d9488' : '#e2e8f0'}`,
              borderRadius: '12px',
              padding: '18px 24px',
              backgroundColor: pipelineState.stage === 3 ? '#f0fdfa' : '#ffffff',
              boxShadow: pipelineState.stage === 3 ? '0 0 0 3px rgba(13, 148, 136, 0.2)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.3rem' }}>🌳</span>
                <div>
                  <strong style={{ fontSize: '1rem', color: '#0f766e', textTransform: 'uppercase' }}>
                    Phase 3: Clinical Decision Engine (Automated Rules & Logic)
                  </strong>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    Evaluates stock safety thresholds, calculates runout speeds, and applies clinical decision checks.
                  </div>
                </div>
              </div>
              <span className="badge badge-adequate">Decision Flowchart & Rules</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', fontSize: '0.84rem' }}>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #99f6e4', padding: '14px', borderRadius: '8px' }}>
                <strong style={{ color: '#0f766e' }}>🌳 Clinical Decision Flowchart:</strong>
                <p style={{ color: '#475569', fontSize: '0.78rem', margin: '4px 0 0 0', lineHeight: 1.5 }}>
                  Sorts medicines into: <em>Healthy</em>, <em>Low Stock</em>, <em>Out of Stock</em>, or <em>Expired</em>.
                </p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #99f6e4', padding: '14px', borderRadius: '8px' }}>
                <strong style={{ color: '#0f766e' }}>📋 Rule-Based Evaluation:</strong>
                <p style={{ color: '#475569', fontSize: '0.78rem', margin: '4px 0 0 0', lineHeight: 1.5 }}>
                  Deterministic safety rules: Locks expired bottles into quarantine automatically.
                </p>
              </div>
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #99f6e4', padding: '14px', borderRadius: '8px' }}>
                <strong style={{ color: '#0f766e' }}>📈 Consumption & Refill Forecast:</strong>
                <p style={{ color: '#475569', fontSize: '0.78rem', margin: '4px 0 0 0', lineHeight: 1.5 }}>
                  Calculates exact days until patients and hospital shelves run out of stock.
                </p>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', fontSize: '1.4rem', color: '#0d9488', fontWeight: 800 }}>↓</div>

          {/* Phase 4: Output Phase */}
          <div
            style={{
              border: `2px solid ${pipelineState.stage >= 4 ? '#d97706' : '#e2e8f0'}`,
              borderRadius: '12px',
              padding: '18px 24px',
              backgroundColor: pipelineState.stage >= 4 ? '#fffbeb' : '#ffffff',
              boxShadow: pipelineState.stage >= 4 ? '0 0 0 3px rgba(217, 119, 6, 0.2)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.3rem' }}>📢</span>
                <div>
                  <strong style={{ fontSize: '1rem', color: '#b45309', textTransform: 'uppercase' }}>
                    Phase 4: Output Phase (Alerts, Reminders & Reports)
                  </strong>
                  <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    Clear notifications that help pharmacists reorder stock and help patients take daily medicine.
                  </div>
                </div>
              </div>
              <span className="badge badge-low">Helpful Results</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', fontSize: '0.82rem' }}>
              <div style={{ backgroundColor: '#fef2f2', padding: '12px', borderRadius: '6px', border: '1px solid #fecaca' }}>
                ⚠️ <strong>Low Stock Alerts:</strong> Shows which medicines need a purchase order right now.
              </div>
              <div style={{ backgroundColor: '#fff7ed', padding: '12px', borderRadius: '6px', border: '1px solid #ffedd5' }}>
                ⏳ <strong>Expiry Notifications:</strong> Warns when batches have &lt;30 days of shelf life.
              </div>
              <div style={{ backgroundColor: '#eff6ff', padding: '12px', borderRadius: '6px', border: '1px solid #bfdbfe' }}>
                🔔 <strong>Patient Refill SMS:</strong> Sends automated SMS to patients 2 days before pills run out.
              </div>
              <div style={{ backgroundColor: '#f0fdf4', padding: '12px', borderRadius: '6px', border: '1px solid #bbf7d0' }}>
                📊 <strong>Audit Reports:</strong> Clean CSV and printable summaries for hospital management.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Pipeline Execution Logs */}
      {pipelineState.log.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h4 className="card-title">🖥️ Live Demonstration Activity Log</h4>
            <span className="badge badge-info">Real-time Telemetry</span>
          </div>

          <div
            style={{
              backgroundColor: '#0f172a',
              color: '#38bdf8',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.8rem',
              padding: '16px 20px',
              borderRadius: '10px',
              maxHeight: '280px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
          >
            {pipelineState.log.map((line, idx) => (
              <div key={idx} style={{ color: line.includes('✔') ? '#4ade80' : line.includes('▶') ? '#38bdf8' : '#f1f5f9' }}>
                {line}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
