import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { Medicine } from '../types';
import { Modal } from '../components/Modal';

interface InventoryPageProps {
  showToast: (type: 'success' | 'danger' | 'info', title: string, message: string) => void;
}

export const InventoryPage: React.FC<InventoryPageProps> = ({ showToast }) => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');
  const [status, setStatus] = useState('ALL');

  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isRestockOpen, setIsRestockOpen] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);
  const [restockQty, setRestockQty] = useState(100);

  // New Medicine Form State
  const [formName, setFormName] = useState('');
  const [formGeneric, setFormGeneric] = useState('');
  const [formStrength, setFormStrength] = useState('500mg');
  const [formCategory, setFormCategory] = useState('General Medicine');
  const [formBatch, setFormBatch] = useState('');
  const [formQty, setFormQty] = useState(50);
  const [formMinLevel, setFormMinLevel] = useState(30);
  const [formDailyRate, setFormDailyRate] = useState(2.5);
  const [formPrice, setFormPrice] = useState(12.00);
  const [formExpiry, setFormExpiry] = useState('2027-12-31');
  const [formSupplier, setFormSupplier] = useState('Apex Pharma Distributors');
  const [formStorage, setFormStorage] = useState('Room Temperature (15-25°C)');

  const fetchMedicines = async () => {
    try {
      setLoading(true);
      const res = await apiClient.getMedicines({
        search: search || undefined,
        category: category !== 'ALL' ? category : undefined,
        status: status !== 'ALL' ? status : undefined
      });
      setMedicines(res.medicines || []);
    } catch (err: any) {
      showToast('danger', 'Failed to fetch inventory', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, [category, status]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchMedicines();
  };

  const handleAddMedicine = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.addMedicine({
        name: formName,
        genericName: formGeneric,
        strength: formStrength,
        category: formCategory,
        batchNumber: formBatch,
        availableQuantity: formQty,
        minimumStockLevel: formMinLevel,
        dailyConsumptionRate: formDailyRate,
        unitPrice: formPrice,
        expiryDate: formExpiry,
        supplierName: formSupplier,
        storageCondition: formStorage
      });

      showToast('success', 'Medicine Added', `${formName} successfully recorded into inventory.`);
      setIsAddOpen(false);
      resetForm();
      fetchMedicines();
    } catch (err: any) {
      showToast('danger', 'Error Adding Medicine', err.message);
    }
  };

  const handleRestockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMedicine) return;

    try {
      await apiClient.orderRestock(selectedMedicine.id, restockQty);
      showToast('success', 'Restock Order Placed', `PO for ${restockQty} units of ${selectedMedicine.name} initiated.`);
      setIsRestockOpen(false);
      fetchMedicines();
    } catch (err: any) {
      showToast('danger', 'Restock Failed', err.message);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to remove ${name} from inventory?`)) return;
    try {
      await apiClient.deleteMedicine(id);
      showToast('info', 'Medicine Deleted', `${name} removed from inventory records.`);
      fetchMedicines();
    } catch (err: any) {
      showToast('danger', 'Delete Failed', err.message);
    }
  };

  const resetForm = () => {
    setFormName('');
    setFormGeneric('');
    setFormBatch('');
    setFormQty(50);
    setFormMinLevel(30);
  };

  return (
    <div className="page-wrapper">
      {/* Header & Controls */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>
              Pharmaceutical Stock Directory (Module 3.2)
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748b' }}>
              Real-time records of medicine batches, quantities, minimum stock levels & clinical stock status
            </p>
          </div>

          <button className="btn btn-primary" onClick={() => setIsAddOpen(true)}>
            + Add New Medicine Batch
          </button>
        </div>

        {/* Filter Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '18px', alignItems: 'center' }}>
          <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '8px', flex: 1, minWidth: '240px' }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search by medicine name, generic name, ID or batch..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: '100%' }}
            />
            <button type="submit" className="btn btn-secondary">Search</button>
          </form>

          <select
            className="form-control"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ width: 'auto' }}
          >
            <option value="ALL">All Categories</option>
            <option value="Antidiabetic">Antidiabetic</option>
            <option value="Antibiotic">Antibiotic</option>
            <option value="Cardiovascular">Cardiovascular</option>
            <option value="Antihypertensive">Antihypertensive</option>
            <option value="Gastrointestinal">Gastrointestinal</option>
            <option value="Analgesic & Antipyretic">Analgesic</option>
            <option value="Endocrine">Endocrine</option>
            <option value="Respiratory">Respiratory</option>
          </select>

          <select
            className="form-control"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{ width: 'auto' }}
          >
            <option value="ALL">All Stock Statuses</option>
            <option value="ADEQUATE">Adequate</option>
            <option value="LOW_STOCK">Low Stock</option>
            <option value="OUT_OF_STOCK">Out of Stock</option>
            <option value="NEARING_EXPIRY">Nearing Expiry</option>
            <option value="EXPIRED">Expired</option>
          </select>
        </div>
      </div>

      {/* Main Table */}
      <div className="card">
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Medicine Details</th>
                <th>Batch & Expiry</th>
                <th>Available Qty</th>
                <th>Min Buffer</th>
                <th>Unit Price</th>
                <th>Clinical Status</th>
                <th>Supplier</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {medicines.map((med) => {
                const isOutOfStock = med.availableQuantity === 0;
                const isLow = med.availableQuantity <= med.minimumStockLevel;

                return (
                  <tr key={med.id}>
                    <td><code>{med.id}</code></td>
                    <td>
                      <div style={{ fontWeight: 700, color: '#0f172a' }}>{med.name}</div>
                      <div style={{ fontSize: '0.74rem', color: '#64748b' }}>
                        {med.strength} • {med.category}
                      </div>
                    </td>
                    <td>
                      <div><code>{med.batchNumber}</code></div>
                      <div style={{ fontSize: '0.74rem', color: (med.daysToExpiry ?? 999) <= 30 ? '#dc2626' : '#64748b' }}>
                        Exp: {med.expiryDate} {med.daysToExpiry !== undefined ? `(${med.daysToExpiry}d)` : ''}
                      </div>
                    </td>
                    <td>
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: '1rem',
                          color: isOutOfStock ? '#dc2626' : isLow ? '#d97706' : '#059669'
                        }}
                      >
                        {med.availableQuantity}
                      </span>
                    </td>
                    <td>{med.minimumStockLevel}</td>
                    <td>₹{med.unitPrice?.toFixed(2)}</td>
                    <td>
                      <span
                        className={`badge badge-${
                          (med.clinicalStatus || med.dmtClassification) === 'EXPIRED'
                            ? 'expired'
                            : (med.clinicalStatus || med.dmtClassification) === 'OUT_OF_STOCK'
                            ? 'critical'
                            : (med.clinicalStatus || med.dmtClassification) === 'LOW_STOCK'
                            ? 'low'
                            : 'adequate'
                        }`}
                      >
                        {med.clinicalStatus || med.dmtClassification || med.status}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.78rem' }}>
                      <div>{med.supplierName}</div>
                      <div style={{ color: '#64748b' }}>{med.rackLocation}</div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => {
                            setSelectedMedicine(med);
                            setRestockQty(100);
                            setIsRestockOpen(true);
                          }}
                          title="Generate Restock Purchase Order"
                        >
                          📦 Reorder
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleDelete(med.id, med.name)}
                          title="Delete Medicine"
                          style={{ color: '#dc2626' }}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {medicines.length === 0 && !loading && (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📦</div>
                    <strong style={{ fontSize: '1.05rem', color: '#0f172a' }}>Your Medicine Inventory is Empty</strong>
                    <p style={{ fontSize: '0.84rem', margin: '6px 0 16px 0' }}>
                      Click <strong>"+ Add New Medicine Batch"</strong> to add your first medicine into your fresh workspace.
                    </p>
                    <button className="btn btn-primary btn-sm" onClick={() => setIsAddOpen(true)}>
                      + Add New Medicine Batch
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Add New Medicine */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add New Medicine Batch (Module 3.2)">
        <form onSubmit={handleAddMedicine}>
          <div className="form-row">
            <div className="form-group">
              <label>Commercial Name *</label>
              <input
                type="text"
                className="form-control"
                required
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="e.g. Metformin Hydrochloride"
              />
            </div>
            <div className="form-group">
              <label>Generic Chemical Name</label>
              <input
                type="text"
                className="form-control"
                value={formGeneric}
                onChange={(e) => setFormGeneric(e.target.value)}
                placeholder="e.g. Metformin"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Strength / Formulation</label>
              <input
                type="text"
                className="form-control"
                value={formStrength}
                onChange={(e) => setFormStrength(e.target.value)}
                placeholder="e.g. 500mg"
              />
            </div>
            <div className="form-group">
              <label>Therapeutic Category</label>
              <select
                className="form-control"
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value)}
              >
                <option value="Antidiabetic">Antidiabetic</option>
                <option value="Antibiotic">Antibiotic</option>
                <option value="Cardiovascular">Cardiovascular</option>
                <option value="Antihypertensive">Antihypertensive</option>
                <option value="Gastrointestinal">Gastrointestinal</option>
                <option value="Analgesic & Antipyretic">Analgesic & Antipyretic</option>
                <option value="Endocrine">Endocrine</option>
                <option value="Respiratory">Respiratory</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Batch Number *</label>
              <input
                type="text"
                className="form-control"
                required
                value={formBatch}
                onChange={(e) => setFormBatch(e.target.value)}
                placeholder="e.g. BCH-2026-N99"
              />
            </div>
            <div className="form-group">
              <label>Expiry Date *</label>
              <input
                type="date"
                className="form-control"
                required
                value={formExpiry}
                onChange={(e) => setFormExpiry(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Available Quantity *</label>
              <input
                type="number"
                className="form-control"
                required
                min="0"
                value={formQty}
                onChange={(e) => setFormQty(parseInt(e.target.value, 10) || 0)}
              />
            </div>
            <div className="form-group">
              <label>Minimum Stock Level *</label>
              <input
                type="number"
                className="form-control"
                required
                min="1"
                value={formMinLevel}
                onChange={(e) => setFormMinLevel(parseInt(e.target.value, 10) || 10)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Daily Consumption Rate (units/day)</label>
              <input
                type="number"
                step="0.1"
                className="form-control"
                value={formDailyRate}
                onChange={(e) => setFormDailyRate(parseFloat(e.target.value) || 1)}
              />
            </div>
            <div className="form-group">
              <label>Unit Price (INR ₹)</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                value={formPrice}
                onChange={(e) => setFormPrice(parseFloat(e.target.value) || 5)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Authorized Supplier</label>
              <input
                type="text"
                className="form-control"
                value={formSupplier}
                onChange={(e) => setFormSupplier(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Storage Conditions</label>
              <input
                type="text"
                className="form-control"
                value={formStorage}
                onChange={(e) => setFormStorage(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsAddOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Medicine Record
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal: Quick Restock Order */}
      <Modal isOpen={isRestockOpen} onClose={() => setIsRestockOpen(false)} title="Issue Restock Purchase Order">
        {selectedMedicine && (
          <form onSubmit={handleRestockSubmit}>
            <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: '16px' }}>
              Create an automated restocking requisition for <strong>{selectedMedicine.name}</strong> ({selectedMedicine.id}).
            </p>

            <div className="form-group">
              <label>Current Available Stock</label>
              <input
                type="text"
                className="form-control"
                disabled
                value={`${selectedMedicine.availableQuantity} units (Buffer Min: ${selectedMedicine.minimumStockLevel})`}
              />
            </div>

            <div className="form-group">
              <label>Order Requisition Quantity *</label>
              <input
                type="number"
                className="form-control"
                required
                min="10"
                value={restockQty}
                onChange={(e) => setRestockQty(parseInt(e.target.value, 10) || 10)}
              />
            </div>

            <div className="form-group">
              <label>Target Supplier</label>
              <input
                type="text"
                className="form-control"
                disabled
                value={selectedMedicine.supplierName}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setIsRestockOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Confirm & Place PO
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
