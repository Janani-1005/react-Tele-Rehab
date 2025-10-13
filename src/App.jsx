
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Patients from './pages/Patients';
import Therapists from './pages/Therapists';
import Exercises from './pages/Exercises';
import Reports from './pages/Reports';
import './App.css';
import Settings from './pages/Settings';
import PatientLogin from './pages/PatientLogin';


function App() {
  const currentPatient = localStorage.getItem('currentPatient') || '';

  return (
    <Router>
      {/* Hide Sidebar on Patient Login */}
      {window.location.pathname !== '/patient-login' && <Sidebar />}

      <div className="app-container">
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="/home" element={<Home />} />
            <Route path="/patient-login" element={<PatientLogin />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/therapists" element={<Therapists />} />
            {/* Exercises for patient */}
            <Route path="/patient-exercises" element={<Exercises patient={currentPatient} />} />
            {/* Exercises for therapist */}
            <Route path="/exercises" element={<Exercises />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            {/* Redirect unknown routes to home */}
            <Route path="*" element={<Navigate to="/home" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;