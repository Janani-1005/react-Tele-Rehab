import React, { useState } from 'react';
import './AddTherapistModal.css';
import './EditTherapistModal';

const AddTherapistModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    patients: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h3>Add New Therapist</h3>
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          <input name="specialty" placeholder="Specialty" value={formData.specialty} onChange={handleChange} required />
          <input name="patients" type="number" placeholder="Assigned Patients" value={formData.patients} onChange={handleChange} required />
          <div className="btns">
            <button type="submit">Add</button>
            <button type="button" className="cancel" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTherapistModal;
