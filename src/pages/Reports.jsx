import React from 'react';
import './Reports.css';

const Reports = () => {
  const reportData = [
    { name: 'Priya R.', progress: 80 },
    { name: 'Suresh K.', progress: 55 },
    { name: 'Lakshmi V.', progress: 100 },
    { name: 'Sundar K.', progress: 30 },
    { name: 'Bharghav M.', progress: 60 },
    { name: 'Vishal M.', progress: 75 },
    { }
  ];

  return (
    <div className="reports-page">
      <h2>Patient Progress Report</h2>
      {reportData.map((r, i) => (
        <div key={i} className="report-row">
          <div className="report-name">{r.name}</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${r.progress}%` }}></div>
          </div>
          <span className="progress-label">{r.progress}%</span>
        </div>
      ))}
    </div>
  );
};

export default Reports;
