import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>Tele-Rehab</h2>
      <nav>
        <NavLink to="/" exact="true" activeclassname="active">🏠 Home</NavLink>
        <NavLink to="/patients" activeclassname="active">👩‍⚕️ Patients</NavLink>
        <NavLink to="/patient-login" activeclassname="active">🔐 Patient-Login</NavLink>
        <NavLink to="/therapists" activeclassname="active">👨‍⚕️ Therapists</NavLink>
        <NavLink to="/exercises" activeclassname="active">🏋️ Exercises</NavLink>
        <NavLink to="/reports" activeclassname="active">📊 Reports</NavLink>
        <NavLink to="/settings" activeclassname="active">⚙️ Settings</NavLink>
        
      </nav>
    </div>
  );
};

export default Sidebar;
