import React, { useState } from 'react';
import './AddPatientModal.css';

const AddPatientModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    therapist: '',
    condition: '',
    status: 'Active',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h3>Add New Patient</h3>
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          <input name="age" placeholder="Age" type="number" value={formData.age} onChange={handleChange} required />
          <input name="therapist" placeholder="Therapist" value={formData.therapist} onChange={handleChange} required />
          <input name="condition" placeholder="Condition" value={formData.condition} onChange={handleChange} required />
          <select name="status" value={formData.status} onChange={handleChange}>
            <option>Active</option>
            <option>In Treatment</option>
            <option>Recovered</option>
          </select>
          <div className="btns">
            <button type="submit">Add Patient</button>
            <button type="button" className="cancel" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPatientModal;
