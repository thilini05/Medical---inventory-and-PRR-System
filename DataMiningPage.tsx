import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { DecisionTreeNode, FeatureImportance } from '../types';
import { DecisionTreeViewer } from '../components/DecisionTreeViewer';

interface DataMiningPageProps {
  showToast: (type: 'success' | 'danger' | 'info', title: string, message: string) => void;
}

export const DataMiningPage: React.FC<DataMiningPageProps> = ({ showToast }) => {
  const [tree, setTree] = useState<DecisionTreeNode | null>(null);
  const [features, setFeatures] = useState<FeatureImportance[]>([]);
  const [rules, setRules] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'explain' | 'tree' | 'simulator' | 'features' | 'rules'>('explain');
  const [loading, setLoading] = useState(true);

  // Prediction Simulator State
  const [testMedName, setTestMedName] = useState('Paracetamol 650mg');
  const [testQty, setTestQty] = useState(15);
  const [testMinLevel, setTestMinLevel] = useState(40);
  const [testExpiry, setTestExpiry] = useState('2027-05-15');
  const [testRate, setTestRate] = useState(3.0);
  const [simResult, setSimResult] = useState<any | null>(null);

  const fetchDataMining = async () => {
    try {
      setLoading(true);
      const [treeRes, featRes, ruleRes] = await Promise.all([
        apiClient.getDecisionTree(),
        apiClient.getFeatureImportance(),
        apiClient.getRuleEngineDetails()
      ]);

      setTree(treeRes.tree);
      setFeatures(featRes.features || []);
      setRules(ruleRes.rules || []);
    } catch (err: any) {
      showToast('danger', 'Error loading clinical decision engine', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDataMining();
  }, []);

  const handleRunSimulator = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiClient.predictClassification({
        medicineName: testMedName,
        availableQuantity: testQty,
        minimumStockLevel: testMinLevel,
        expiryDate: testExpiry,
        dailyConsumptionRate: testRate
      });
      setSimResult(res);
      showToast('info', 'Prediction Complete', `Classified as ${res.predictedClass} with ${(res.confidence * 100).toFixed(0)}% confidence`);
    } catch (err: any) {
      showToast('danger', 'Prediction Error', err.message);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>
              Clinical Decision Engine & Safety Rules (Module 3.5)
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', marginTop: '4px' }}>
              How this hospital platform automatically monitors stock levels, spots low stock, recognizes expiring batches, and tracks patient refill needs.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <span className="badge badge-adequate">Automated Decision Logic</span>
            <span className="badge badge-info">Hospital Standard Protocol</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '20px' }}>
          <button
            className={`btn ${activeTab === 'explain' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveTab('explain')}
          >
            💡 Clinical Logic Guide
          </button>
          <button
            className={`btn ${activeTab === 'tree' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveTab('tree')}
          >
            🌳 Clinical Decision Flowchart (3.5.1)
          </button>
          <button
            className={`btn ${activeTab === 'simulator' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveTab('simulator')}
          >
            🧪 Stock Evaluation Simulator
          </button>
          <button
            className={`btn ${activeTab === 'features' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveTab('features')}
          >
            📊 Key Stock Risk Factors & Weights (3.5.2)
          </button>
          <button
            className={`btn ${activeTab === 'rules' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveTab('rules')}
          >
            📋 Automatic Hospital Safety Rules (3.5.3)
          </button>
        </div>
      </div>

      {/* TAB 1: PLAIN ENGLISH GUIDE */}
      {activeTab === 'explain' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Everyday Analogy Card */}
          <div className="card" style={{ borderLeft: '5px solid #0d9488' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f766e', marginBottom: '8px' }}>
              📖 Automated Clinical Decision Support — How It Works
            </h4>
            <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.6 }}>
              Imagine a hospital pharmacy shelf holding <strong>10,000 medicine boxes</strong>. No single doctor or nurse can look at every single box every day to check:
              <em> "Is this batch expiring next week?", "How fast are patients taking this pill?", "Is the shelf running empty?", or "Did Mr. Rajesh forget to refill his heart medicine?"</em>
            </p>
            <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.6, marginTop: '8px' }}>
              The <strong>Clinical Decision Engine</strong> acts like an <strong>expert senior hospital pharmacist with a photographic memory</strong>. It reads through thousands of records in real-time, connects the clinical dots, and taps pharmacy staff on the shoulder saying:
              <br />
              👉 <em>"Alert! This antibiotic is 18 days from expiring—dispense it first."</em>
              <br />
              👉 <em>"Alert! Only 18 tablets of Metformin left—order a new batch today."</em>
              <br />
              👉 <em>"Alert! Patient Rajesh Kumar will run out of blood pressure medicine in 2 days—send him an SMS refill reminder right now."</em>
            </p>
          </div>

          {/* The 4 Core Techniques Explained in Simple Language */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
            {/* Box 1 */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span style={{ fontSize: '1.4rem' }}>🌳</span>
                <h5 style={{ fontSize: '0.95rem', fontWeight: 800, margin: 0, color: '#0f172a' }}>
                  1. Clinical Decision Flowchart (3.5.1)
                </h5>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>
                <strong>What it is:</strong> A flowchart of simple clinical check points that categorizes medicines into 4 clear buckets: <strong>Expired</strong>, <strong>Out of Stock</strong>, <strong>Low Stock</strong>, or <strong>Healthy</strong>.
              </p>
              <div style={{ backgroundColor: '#f8fafc', padding: '10px', borderRadius: '6px', fontSize: '0.78rem', color: '#0d9488', fontWeight: 600, marginTop: '10px' }}>
                💡 Follows standard medical triage: immediate risks first, then inventory threshold buffers.
              </div>
            </div>

            {/* Box 2 */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span style={{ fontSize: '1.4rem' }}>📊</span>
                <h5 style={{ fontSize: '0.95rem', fontWeight: 800, margin: 0, color: '#0f172a' }}>
                  2. Stock Factor Evaluation (3.5.2)
                </h5>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>
                <strong>What it is:</strong> Identifies which clinical attributes directly trigger stock shortage risks.
              </p>
              <div style={{ backgroundColor: '#f8fafc', padding: '10px', borderRadius: '6px', fontSize: '0.78rem', color: '#0284c7', fontWeight: 600, marginTop: '10px' }}>
                💡 Confirms that <em>Quantity on Hand</em> (38%) and <em>Minimum Safety Buffer</em> (24%) carry the greatest clinical weight.
              </div>
            </div>

            {/* Box 3 */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span style={{ fontSize: '1.4rem' }}>📋</span>
                <h5 style={{ fontSize: '0.95rem', fontWeight: 800, margin: 0, color: '#0f172a' }}>
                  3. Rule-Based Clinical Evaluation (3.5.3)
                </h5>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>
                <strong>What it is:</strong> Strict, common-sense hospital pharmacy safety rules that execute automatically.
              </p>
              <div style={{ backgroundColor: '#f8fafc', padding: '10px', borderRadius: '6px', fontSize: '0.78rem', color: '#d97706', fontWeight: 600, marginTop: '10px' }}>
                💡 Rule Example: <em>"If days to expiry ≤ 0, IMMEDIATELY flag the batch for quarantine so no patient receives expired medication."</em>
              </div>
            </div>

            {/* Box 4 */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span style={{ fontSize: '1.4rem' }}>🔔</span>
                <h5 style={{ fontSize: '0.95rem', fontWeight: 800, margin: 0, color: '#0f172a' }}>
                  4. Patient Refill Reminders (PRR)
                </h5>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>
                <strong>What it is:</strong> Tracks patient adherence and calculates expected refill dates, sending reminders before doses run out.
              </p>
              <div style={{ backgroundColor: '#f8fafc', padding: '10px', borderRadius: '6px', fontSize: '0.78rem', color: '#10b981', fontWeight: 600, marginTop: '10px' }}>
                💡 Prevents chronic patients (hypertension, diabetes) from missing crucial maintenance doses.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE DECISION TREE */}
      {activeTab === 'tree' && (
        <div className="card">
          <div style={{ backgroundColor: '#f0fdfa', border: '1px solid #99f6e4', padding: '14px 18px', borderRadius: '10px', marginBottom: '18px' }}>
            <h5 style={{ color: '#0f766e', fontWeight: 800, margin: '0 0 4px 0', fontSize: '0.9rem' }}>
              🌳 Clinical Decision Flowchart Logic:
            </h5>
            <p style={{ fontSize: '0.82rem', color: '#334155', margin: 0, lineHeight: 1.5 }}>
              Follow the clinical decision nodes from top to bottom:
              <strong> Check 1:</strong> Is it expired? → <strong>Check 2:</strong> Is it completely out of stock? → <strong>Check 3:</strong> Is it below the safe buffer? → <strong>Check 4:</strong> Is it nearing expiry?
              Click on any node to view the recommended hospital action.
            </p>
          </div>

          <DecisionTreeViewer tree={tree} />
        </div>
      )}

      {/* TAB 3: PREDICTION SIMULATOR */}
      {activeTab === 'simulator' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Input Form */}
          <div className="card">
            <h4 className="card-title">🧪 Test Any Medicine on the Decision Engine</h4>
            <p style={{ fontSize: '0.82rem', color: '#64748b', marginBottom: '18px' }}>
              Change the values below and click <strong>"Evaluate Medicine"</strong> to see how the clinical flowchart categorizes the stock:
            </p>

            <form onSubmit={handleRunSimulator}>
              <div className="form-group">
                <label>Medicine Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={testMedName}
                  onChange={(e) => setTestMedName(e.target.value)}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Available Quantity (Hospital Stock On Hand)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={testQty}
                    onChange={(e) => setTestQty(parseInt(e.target.value, 10) || 0)}
                  />
                </div>
                <div className="form-group">
                  <label>Safety Threshold (Minimum Stock Level)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={testMinLevel}
                    onChange={(e) => setTestMinLevel(parseInt(e.target.value, 10) || 10)}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Batch Expiry Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={testExpiry}
                    onChange={(e) => setTestExpiry(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Daily Consumption Rate (Units per Day)</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    value={testRate}
                    onChange={(e) => setTestRate(parseFloat(e.target.value) || 1)}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px', padding: '12px' }}>
                ⚡ Evaluate Medicine Status
              </button>
            </form>
          </div>

          {/* Result Panel */}
          <div className="card">
            <h4 className="card-title">Clinical Decision Analysis & Rule Trace</h4>

            {simResult ? (
              <div>
                <div
                  style={{
                    backgroundColor: '#f8fafc',
                    padding: '20px',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    marginBottom: '20px'
                  }}
                >
                  <div style={{ fontSize: '0.78rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>
                    Final Clinical Determination
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
                    <span
                      className={`badge badge-${
                        simResult.predictedClass === 'EXPIRED'
                          ? 'expired'
                          : simResult.predictedClass === 'OUT_OF_STOCK'
                          ? 'critical'
                          : simResult.predictedClass === 'LOW_STOCK'
                          ? 'low'
                          : 'adequate'
                      }`}
                      style={{ fontSize: '1rem', padding: '6px 14px' }}
                    >
                      {simResult.predictedClass}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
                      Reliability: <strong>{(simResult.confidence * 100).toFixed(0)}%</strong>
                    </span>
                  </div>

                  <div style={{ marginTop: '12px', fontSize: '0.82rem', color: '#334155' }}>
                    Urgency Level: <strong>{simResult.priority}</strong> | Estimated Runout: <strong>{simResult.features.estimatedDaysOfSupply} days of stock remaining</strong>
                  </div>
                </div>

                <h5 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
                  Sequential Checks Executed:
                </h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {simResult.ruleTrace.map((step: string, idx: number) => (
                    <div
                      key={idx}
                      style={{
                        fontSize: '0.8rem',
                        backgroundColor: '#f1f5f9',
                        padding: '10px 14px',
                        borderRadius: '6px',
                        borderLeft: '4px solid #0d9488',
                        color: '#1e293b'
                      }}
                    >
                      <strong>Step {idx + 1}:</strong> {step}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                Fill in the form on the left and click "Evaluate Medicine Status" to see how the clinical decision flowchart categorizes the stock.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: FEATURE IMPORTANCE */}
      {activeTab === 'features' && (
        <div className="card">
          <div className="card-header">
            <div>
              <h4 className="card-title">Stock Evaluation Factors & Relative Weights (Section 3.5.2)</h4>
              <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '2px 0 0 0' }}>
                How the hospital decision engine prioritizes different inventory and consumption parameters:
              </p>
            </div>
            <span className="badge badge-info">Attribute Weighting</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '14px' }}>
            {features.map((feat) => (
              <div
                key={feat.feature}
                style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '16px 20px',
                  backgroundColor: '#ffffff'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div>
                    <strong style={{ fontSize: '0.95rem', color: '#0f172a' }}>{feat.displayName}</strong>
                    <span style={{ fontSize: '0.75rem', color: '#64748b', marginLeft: '10px' }}>({feat.feature})</span>
                  </div>
                  <div style={{ fontWeight: 800, color: '#0d9488', fontSize: '1.1rem', fontFamily: 'JetBrains Mono, monospace' }}>
                    {feat.percentage}
                  </div>
                </div>

                {/* Progress bar */}
                <div style={{ width: '100%', height: '10px', backgroundColor: '#e2e8f0', borderRadius: '5px', overflow: 'hidden', marginBottom: '8px' }}>
                  <div
                    style={{
                      width: feat.percentage,
                      height: '100%',
                      background: 'linear-gradient(90deg, #0d9488, #0284c7)',
                      borderRadius: '5px'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#475569' }}>
                  <span>👉 {feat.description}</span>
                  <span className="badge badge-info">{feat.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: THE 6 AUTOMATIC RULES */}
      {activeTab === 'rules' && (
        <div className="card">
          <div className="card-header">
            <div>
              <h4 className="card-title">Rule-Based Evaluation: The 6 Automatic Hospital Safety Rules (Section 3.5.3)</h4>
              <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '2px 0 0 0' }}>
                Strict, fail-safe rules that run automatically every night to keep patients and pharmacy stock safe:
              </p>
            </div>
            <span className="badge badge-adequate">Fail-Safe Logic</span>
          </div>

          <div className="table-responsive" style={{ marginTop: '14px' }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Rule Code</th>
                  <th>Clinical Rule Name</th>
                  <th>Trigger Condition</th>
                  <th>Scope</th>
                  <th>Automated Action</th>
                  <th>Urgency</th>
                </tr>
              </thead>
              <tbody>
                {rules.map((rule) => (
                  <tr key={rule.id}>
                    <td><code>{rule.id}</code></td>
                    <td><strong>{rule.name}</strong></td>
                    <td><code>{rule.condition}</code></td>
                    <td>{rule.target}</td>
                    <td style={{ fontWeight: 600, color: '#0d9488' }}>{rule.action}</td>
                    <td>
                      <span className={`badge badge-${rule.severity === 'CRITICAL' ? 'critical' : rule.severity === 'HIGH' ? 'low' : 'info'}`}>
                        {rule.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
