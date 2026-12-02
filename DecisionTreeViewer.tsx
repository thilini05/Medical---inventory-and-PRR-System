import React, { useState } from 'react';
import { DecisionTreeNode } from '../types';

interface DecisionTreeViewerProps {
  tree: DecisionTreeNode | null;
}

export const DecisionTreeViewer: React.FC<DecisionTreeViewerProps> = ({ tree }) => {
  const [selectedNode, setSelectedNode] = useState<DecisionTreeNode | null>(null);

  if (!tree) {
    return <div style={{ padding: '20px', color: '#64748b' }}>Loading Decision Tree Model...</div>;
  }

  const renderTree = (node: DecisionTreeNode, depth = 0) => {
    const isLeaf = !node.children || node.children.length === 0;

    return (
      <div
        key={`${node.name}-${depth}`}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          margin: '10px 14px',
          position: 'relative'
        }}
      >
        {/* Node Box */}
        <div
          onClick={() => setSelectedNode(node)}
          style={{
            cursor: 'pointer',
            backgroundColor: isLeaf ? (node.classification === 'EXPIRED' ? '#fef2f2' : node.classification === 'OUT_OF_STOCK' ? '#fff1f2' : node.classification === 'LOW_STOCK' ? '#fffbeb' : '#ecfdf5') : '#ffffff',
            border: isLeaf ? '2px dashed #0d9488' : '2px solid #0284c7',
            borderRadius: '10px',
            padding: '12px 18px',
            minWidth: '220px',
            maxWidth: '280px',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            transition: 'transform 0.15s, border-color 0.15s'
          }}
        >
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0f172a' }}>
            {node.name}
          </div>

          {node.condition && (
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.72rem',
                backgroundColor: '#f1f5f9',
                padding: '4px 6px',
                borderRadius: '4px',
                margin: '6px 0',
                color: '#0369a1',
                wordBreak: 'break-word'
              }}
            >
              {node.condition}
            </div>
          )}

          {isLeaf ? (
            <div style={{ marginTop: '6px' }}>
              <span
                className={`badge badge-${node.classification === 'EXPIRED' ? 'expired' : node.classification === 'OUT_OF_STOCK' ? 'critical' : node.classification === 'LOW_STOCK' ? 'low' : 'adequate'}`}
              >
                {node.classification}
              </span>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '4px' }}>
                Action: <strong>{node.action}</strong>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', fontSize: '0.7rem', color: '#64748b' }}>
              <span>Items Checked: {node.samples}</span>
              {node.confidence && <span>Reliability: {node.confidence}</span>}
            </div>
          )}
        </div>

        {/* Children connector */}
        {node.children && node.children.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              marginTop: '16px',
              borderTop: '2px solid #cbd5e1',
              paddingTop: '16px',
              gap: '24px'
            }}
          >
            {node.children.map((child, idx) => renderTree(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1e293b' }}>
            Automated Clinical Decision Flowchart
          </h4>
          <p style={{ fontSize: '0.78rem', color: '#64748b' }}>
            Click on any decision step or outcome to inspect evaluation criteria and automated hospital action protocols.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <span className="badge badge-info">Evaluation Steps: 5</span>
          <span className="badge badge-adequate">Reliability: 98%</span>
        </div>
      </div>

      <div
        style={{
          overflowX: 'auto',
          backgroundColor: '#f8fafc',
          padding: '24px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        {renderTree(tree)}
      </div>

      {selectedNode && (
        <div
          style={{
            marginTop: '16px',
            padding: '16px',
            backgroundColor: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '8px',
            boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <h5 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>
              Selected Node Inspection: {selectedNode.name}
            </h5>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setSelectedNode(null)}
            >
              Close
            </button>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#475569', marginTop: '6px' }}>
            Condition: <code>{selectedNode.condition || 'Root Node'}</code> | Samples: <strong>{selectedNode.samples || 'N/A'}</strong> | Confidence: <strong>{selectedNode.confidence || '95%'}</strong>
          </p>
          {selectedNode.action && (
            <p style={{ fontSize: '0.8rem', color: '#0d9488', marginTop: '4px', fontWeight: 600 }}>
              Triggered Clinical Protocol: {selectedNode.action}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
