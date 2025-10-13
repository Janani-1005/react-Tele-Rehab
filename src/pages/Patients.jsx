import './Patients.css';
import React, { useState } from 'react';
import './Patients.css';
import AddPatientModal from '../components/AddPatientModal';

const Patients = () => {
  const initialPatients = [
    { name: 'Priya R.', age: 34, therapist: 'Dr. Anjali', condition: 'Knee Pain', status: 'Active' },
    { name: 'Suresh K.', age: 41, therapist: 'Dr. Mohan', condition: 'Shoulder Injury', status: 'In Treatment' },
    { name: 'Lakshmi V.', age: 28, therapist: 'Dr. Meena', condition: 'Post-Surgery Rehab', status: 'Recovered' },
    { name: 'Sundar K.', age: 50, therapist: 'Dr. Anjali', condition: 'Back Pain', status: 'Active' },      
    { name: 'Bharghav M.', age: 37, therapist: 'Dr. Mohan', condition: 'Neck Strain', status: 'In Treatment' },
    { name: 'Vishal M.', age: 45, therapist: 'Dr. Meena', condition: 'Hip Replacement', status: 'Active' },
  ];

  const [patients, setPatients] = useState(initialPatients);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredPatients = patients.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const [showModal, setShowModal] = useState(false);

const handleAddPatient = (newPatient) => {
  setPatients((prev) => [...prev, newPatient]);
};

  return (
    <div className="patients-page">
      <h2>Patients Overview</h2>
      <div className="controls">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button onClick={() => setShowModal(true)} className="add-btn">➕ Add Patient</button>

{showModal && (
  <AddPatientModal
    onClose={() => setShowModal(false)}
    onAdd={handleAddPatient}
  />
)}

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="In Treatment">In Treatment</option>
          <option value="Recovered">Recovered</option>
        </select>
      </div>

      <table className="patients-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Therapist</th>
            <th>Condition</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredPatients.map((patient, index) => (
            <tr key={index}>
              <td>{patient.name}</td>
              <td>{patient.age}</td>
              <td>{patient.therapist}</td>
              <td>{patient.condition}</td>
              <td>
                <span className={`status ${patient.status.toLowerCase().replace(" ", "-")}`}>
                  {patient.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    
)}
  


export default Patients;
