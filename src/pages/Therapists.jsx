import React, { useState } from 'react';
import AddTherapistModal from '../components/AddTherapistModal';
import EditTherapistModal from '../components/EditTherapistModal'; 
import './Therapists.css';

const Therapists = () => {
  const initialTherapists = [
    {
      name: 'Dr. Anjali',
      specialty: 'Orthopedic',
      patients: ['Patient A', 'Patient B', 'Patient C', 'Patient D'],
    },
    {
      name: 'Dr. Mohan',
      specialty: 'Physiotherapy',
      patients: ['Patient E', 'Patient F', 'Patient G'],
    },
    {
      name: 'Dr. Meena',
      specialty: 'Post-Surgery Rehab',
      patients: ['Patient H', 'Patient I', 'Patient J', 'Patient K', 'Patient L'],
    },
  ];

  const [therapists, setTherapists] = useState(initialTherapists);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editTherapist, setEditTherapist] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleAssigned = (index) => setExpandedIndex(expandedIndex === index ? null : index);

  const handleAdd = (newTherapist) => setTherapists([...therapists, newTherapist]);

  const handleDelete = (index) => {
    const updated = [...therapists];
    updated.splice(index, 1);
    setTherapists(updated);
  };

  const handleEdit = (index, updatedTherapist) => {
    const updated = [...therapists];
    updated[index] = updatedTherapist;
    setTherapists(updated);
  };

  return (
    <div className="therapists-page">
      <h2>Therapists</h2>
      <button className="add-btn" onClick={() => setShowAddModal(true)}>➕ Add Therapist</button>

      <table className="therapist-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Specialty</th>
            <th>Assigned</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {therapists.map((t, i) => (
            <React.Fragment key={i}>
              <tr>
                <td>{t.name}</td>
                <td>{t.specialty}</td>
                <td>
                  <button className="view-btn" onClick={() => toggleAssigned(i)}>
                    {expandedIndex === i ? 'Hide' : 'View Assigned'}
                  </button>
                </td>
                <td>
                  <button className="edit-btn" onClick={() => setEditTherapist({ index: i, data: t })}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(i)}>Delete</button>
                </td>
              </tr>

              {expandedIndex === i && (
                <tr className="assigned-row">
                  <td colSpan="4">
                    <ul className="assigned-list">
                      {Array.isArray(t.patients) && t.patients.length > 0 ? (
                        t.patients.map((p, idx) => <li key={idx}>{p}</li>)
                      ) : (
                        <li>No Patients Assigned</li>
                      )}
                    </ul>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>

      {showAddModal && <AddTherapistModal onClose={() => setShowAddModal(false)} onAdd={handleAdd} />}
      {editTherapist && (
        <EditTherapistModal
          therapist={editTherapist.data}
          index={editTherapist.index}
          onClose={() => setEditTherapist(null)}
          onSave={handleEdit}
        />
      )}
    </div>
  );
};

export default Therapists;


