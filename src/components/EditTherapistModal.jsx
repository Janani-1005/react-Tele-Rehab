import React, { useState } from 'react';
import './AddTherapistModal.css'; // reuse modal styling

  const EditTherapistModal = ({ therapist, index, onClose, onSave }) => {
  const [formData, setFormData] = useState(therapist);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'patients' ? value.split(',') : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(index, formData);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h3>Edit Therapist</h3>
        <form onSubmit={handleSubmit}>
          <input name="name" value={formData.name} onChange={handleChange} required />
          <input name="specialty" value={formData.specialty} onChange={handleChange} required />
          <input
            name="patients"
            value={formData.patients.join(', ')}
            placeholder="Comma-separated patients"
            onChange={handleChange}
          />
          <div className="btns">
            <button type="submit">Save</button>
            <button type="button" className="cancel" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTherapistModal;
