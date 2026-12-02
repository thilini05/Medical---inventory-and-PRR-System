import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { Patient, Medicine } from '../types';
import { Modal } from '../components/Modal';

interface PatientsPageProps {
  showToast: (type: 'success' | 'danger' | 'info', title: string, message: string) => void;
}

export const PatientsPage: React.FC<PatientsPageProps> = ({ showToast }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modals
  const [isAddPatientOpen, setIsAddPatientOpen] = useState(false);
  const [isAddRxOpen, setIsAddRxOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  // New Patient Form
  const [name, setName] = useState('');
  const [age, setAge] = useState(50);
  const [gender, setGender] = useState('Male');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('Tiruchirappalli, TN');
  const [bloodGroup, setBloodGroup] = useState('B+');

  // New Prescription Form
  const [rxMedicineId, setRxMedicineId] = useState('');
  const [rxMedicineName, setRxMedicineName] = useState('');
  const [rxDosage, setRxDosage] = useState('1 tablet daily');
  const [rxFrequency, setRxFrequency] = useState('Once daily');
  const [rxDailyUnits, setRxDailyUnits] = useState(1);
  const [rxQuantity, setRxQuantity] = useState(30);
  const [rxDays, setRxDays] = useState(30);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const [patRes, medRes] = await Promise.all([
        apiClient.getPatients(search || undefined),
        apiClient.getMedicines()
      ]);
      setPatients(patRes.patients || []);
      setMedicines(medRes.medicines || []);
    } catch (err: any) {
      showToast('danger', 'Failed to load patients', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPatients();
  };

  const handleAddPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.addPatient({
        name,
        age,
        gender,
        phone,
        email,
        address,
        bloodGroup
      });
      showToast('success', 'Patient Registered', `Patient record created for ${name}`);
      setIsAddPatientOpen(false);
      setName('');
      setPhone('');
      fetchPatients();
    } catch (err: any) {
      showToast('danger', 'Error Enrolling Patient', err.message);
    }
  };

  const handleAddPrescription = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;

    try {
      await apiClient.addPrescription(selectedPatient.id, {
        medicineId: rxMedicineId,
        medicineName: rxMedicineName,
        dosage: rxDosage,
        frequency: rxFrequency,
        dailyUnits: rxDailyUnits,
        quantityDispensed: rxQuantity,
        daysDuration: rxDays
      });

      showToast('success', 'Prescription Prescribed', `Prescription for ${rxMedicineName} assigned to ${selectedPatient.name}`);
      setIsAddRxOpen(false);
      fetchPatients();
    } catch (err: any) {
      showToast('danger', 'Failed to Add Prescription', err.message);
    }
  };

  const handleDispense = async (patientId: string, rxId: string, rxName: string) => {
    try {
      await apiClient.dispensePrescription(patientId, rxId, 30);
      showToast('success', 'Refill Dispensed', `Dispensed 30 days refill of ${rxName}`);
      fetchPatients();
    } catch (err: any) {
      showToast('danger', 'Dispense Failed', err.message);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Header and Controls */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>
              Patient Information Management (Module 3.3)
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748b' }}>
              Patient records, continuous prescription regimens, adherence rate & next refill milestones
            </p>
          </div>

          <button className="btn btn-primary" onClick={() => setIsAddPatientOpen(true)}>
            + Enroll New Patient
          </button>
        </div>

        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '8px', marginTop: '16px', maxWidth: '480px' }}>
          <input
            type="text"
            className="form-control"
            placeholder="Search by patient name, patient ID, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn btn-secondary">Search</button>
        </form>
      </div>

      {/* Patients List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {patients.map((patient) => (
          <div key={patient.id} className="card">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', borderBottom: '1px solid #f1f5f9', paddingBottom: '14px', marginBottom: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    {patient.name}
                  </h4>
                  <span className="badge badge-info">{patient.id}</span>
                  <span className="badge badge-adequate">Adherence: {patient.adherenceRate || 90}%</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>
                  {patient.age} yrs • {patient.gender} • Blood Group: <strong>{patient.bloodGroup}</strong> • Phone: <strong>{patient.phone}</strong> • {patient.address}
                </div>
              </div>

              <button
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setSelectedPatient(patient);
                  if (medicines.length > 0) {
                    setRxMedicineId(medicines[0].id);
                    setRxMedicineName(medicines[0].name);
                  }
                  setIsAddRxOpen(true);
                }}
              >
                + Prescribe Medication
              </button>
            </div>

            {/* Prescriptions Table */}
            <div>
              <h5 style={{ fontSize: '0.84rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', marginBottom: '10px' }}>
                Active Medication Prescriptions & Refill Schedule:
              </h5>

              <div className="table-responsive">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Prescription ID</th>
                      <th>Medicine</th>
                      <th>Dosage & Frequency</th>
                      <th>Remaining Units</th>
                      <th>Last Refill</th>
                      <th>Next Refill Due</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(patient.prescriptions || []).map((rx) => (
                      <tr key={rx.id}>
                        <td><code>{rx.id}</code></td>
                        <td><strong>{rx.medicineName}</strong></td>
                        <td>{rx.dosage} ({rx.frequency})</td>
                        <td>
                          <span style={{ fontWeight: 800, color: rx.quantityRemaining <= 4 ? '#dc2626' : '#0f172a' }}>
                            {rx.quantityRemaining}
                          </span> units
                        </td>
                        <td>{rx.lastRefillDate}</td>
                        <td>
                          <span style={{ fontWeight: 700, color: rx.status === 'OVERDUE' ? '#dc2626' : rx.status === 'DUE_TODAY' ? '#d97706' : '#0284c7' }}>
                            {rx.nextRefillDate}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`badge badge-${
                              rx.status === 'OVERDUE'
                                ? 'critical'
                                : rx.status === 'DUE_TODAY'
                                ? 'low'
                                : rx.status === 'DUE_SOON'
                                ? 'low'
                                : 'upcoming'
                            }`}
                          >
                            {rx.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => handleDispense(patient.id, rx.id, rx.medicineName)}
                          >
                            💉 Dispense Refill
                          </button>
                        </td>
                      </tr>
                    ))}

                    {(!patient.prescriptions || patient.prescriptions.length === 0) && (
                      <tr>
                        <td colSpan={8} style={{ textAlign: 'center', color: '#64748b', padding: '16px' }}>
                          No active prescriptions recorded for this patient.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ))}

        {patients.length === 0 && !loading && (
          <div className="card" style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>👥</div>
            <strong style={{ fontSize: '1.05rem', color: '#0f172a' }}>No Patients Enrolled Yet</strong>
            <p style={{ fontSize: '0.84rem', margin: '6px 0 16px 0' }}>
              Your patient directory is currently empty. Click <strong>"+ Enroll New Patient"</strong> to register your first patient and set up automated refill tracking.
            </p>
            <button className="btn btn-primary btn-sm" onClick={() => setIsAddPatientOpen(true)}>
              + Enroll New Patient
            </button>
          </div>
        )}
      </div>

      {/* Modal: Enroll Patient */}
      <Modal isOpen={isAddPatientOpen} onClose={() => setIsAddPatientOpen(false)} title="Enroll Patient Record (Module 3.3)">
        <form onSubmit={handleAddPatient}>
          <div className="form-group">
            <label>Patient Full Name *</label>
            <input
              type="text"
              className="form-control"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Senthil Nathan"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Age *</label>
              <input
                type="number"
                className="form-control"
                required
                min="1"
                max="120"
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value, 10) || 40)}
              />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select className="form-control" value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Blood Group</label>
              <select className="form-control" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}>
                <option value="A+">A+</option>
                <option value="B+">B+</option>
                <option value="O+">O+</option>
                <option value="AB+">AB+</option>
                <option value="A-">A-</option>
                <option value="B-">B-</option>
                <option value="O-">O-</option>
                <option value="AB-">AB-</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Mobile Number (for SMS Alerts) *</label>
              <input
                type="text"
                className="form-control"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98400 12345"
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="patient@gmail.com"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Residential Address</label>
            <input
              type="text"
              className="form-control"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Door No, Street, City"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsAddPatientOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Enroll Patient
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal: Add Prescription */}
      <Modal isOpen={isAddRxOpen} onClose={() => setIsAddRxOpen(false)} title={`Prescribe Medication - ${selectedPatient?.name}`}>
        <form onSubmit={handleAddPrescription}>
          <div className="form-group">
            <label>Select Medicine from Stock *</label>
            <select
              className="form-control"
              value={rxMedicineId}
              onChange={(e) => {
                const med = medicines.find(m => m.id === e.target.value);
                setRxMedicineId(e.target.value);
                if (med) setRxMedicineName(med.name);
              }}
            >
              {medicines.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.strength}) - Available: {m.availableQuantity} units
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Dosage Instruction *</label>
              <input
                type="text"
                className="form-control"
                required
                value={rxDosage}
                onChange={(e) => setRxDosage(e.target.value)}
                placeholder="e.g. 1 tablet after food"
              />
            </div>
            <div className="form-group">
              <label>Frequency</label>
              <select className="form-control" value={rxFrequency} onChange={(e) => setRxFrequency(e.target.value)}>
                <option value="Once daily in morning">Once daily in morning</option>
                <option value="Once daily at bedtime">Once daily at bedtime</option>
                <option value="Twice daily">Twice daily</option>
                <option value="Three times daily">Three times daily</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Units Dispensed *</label>
              <input
                type="number"
                className="form-control"
                required
                min="1"
                value={rxQuantity}
                onChange={(e) => setRxQuantity(parseInt(e.target.value, 10) || 30)}
              />
            </div>
            <div className="form-group">
              <label>Duration (Days until Next Refill) *</label>
              <input
                type="number"
                className="form-control"
                required
                min="1"
                value={rxDays}
                onChange={(e) => setRxDays(parseInt(e.target.value, 10) || 30)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsAddRxOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Confirm Prescription
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
