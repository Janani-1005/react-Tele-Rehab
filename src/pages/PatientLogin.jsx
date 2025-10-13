import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PatientLogin.css';

const PatientLogin = () => {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Please enter your name');
    
    // Save patient name in localStorage
    localStorage.setItem('currentPatient', name.trim());
    navigate('/patient-exercises');
  };

  return (
    <div className="patient-login-page">
      <div className="login-box">
        <h2>Patient Login</h2>
        <form onSubmit={handleLogin}>
          <label>Enter Your Name</label>
          <input 
            type="text" 
            placeholder="e.g., Priya R." 
            value={name} 
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default PatientLogin;
