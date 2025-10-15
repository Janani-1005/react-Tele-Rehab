import React from 'react';
import './Exercises.css';
import { useState , useEffect } from 'react';

const base = import.meta.env.BASE_URL || '/';
const resolveVideo = (name) => `${base}videos/${name}`;

  const Exercises = ({ patient }) => {
  
  const initialExercises = [
  { title: 'Hip_flexing', patient: 'Priya R.', completed: false, video: resolveVideo('Hip_flexing.mp4') },
  { title: 'Knee_stretching', patient: 'Suresh K.', completed: false, video: resolveVideo('Knee_stretching.mp4') },
  { title: 'Leg_raise', patient: 'Lakshmi V.', completed: false, video: resolveVideo('Leg_raise.mp4') },
  { title: 'Neck_massage', patient: 'Sundar K.', completed: false, video: resolveVideo('Neck_Massage.mp4') },
  { title: 'Shoulder_rotation', patient: 'Bharghav M.', completed: false, video: resolveVideo('Shoulder_rotation.mp4') },
  { title: 'Spine_relief', patient: 'Vishal M.', completed: false, video: resolveVideo('Spine_relief.mp4') },
];

  const [exercises, setExercises] = useState(initialExercises);

  // Filter for current patient if needed
  const displayedExercises = patient
    ? exercises.filter(ex => ex.patient === patient)
    : exercises;

  if (displayedExercises.length === 0) {
    return <p style={{ textAlign: 'center', marginTop: '50px' }}>No exercises assigned.</p>;
  }

  // Toggle completed status for patient
  const toggleComplete = (index) => {
    const target = displayedExercises[index];
    if (!target) return;
    const updated = [...exercises];
    const globalIndex = exercises.findIndex(
      ex => ex.title === target.title && ex.patient === target.patient
    );
    if (globalIndex === -1) return;
    updated[globalIndex] = { ...updated[globalIndex], completed: !updated[globalIndex].completed };
    setExercises(updated);
  };

  return (
    <div className="exercises-page">
      <h2>{patient ? `${patient}'s Assigned Exercises` : 'All Assigned Exercises'}</h2>
      <div className="table-responsive">
        <table className="exercise-table">
          <thead>
            <tr>
              <th>Exercise</th>
              {!patient && <th>Patient</th>}
              <th>Status</th>
              <th>Demo Video</th>
              {patient && <th>Mark Completed</th>}
            </tr>
          </thead>
          <tbody>
            {displayedExercises.map((ex, i) => (
              <tr key={`${ex.title}-${ex.patient}`}>
                <td>{ex.title.replace(/_/g, ' ')}</td>
                {!patient && <td>{ex.patient}</td>}
                <td>
                  <span className={`ex-status ${ex.completed ? 'done' : 'pending'}`}>
                    {ex.completed ? 'Completed' : 'Pending'}
                  </span>
                </td>
                <td>
                  <video
                    width="200"
                    controls
                    src={ex.video}
                    onError={(e) => console.error('Video failed to load:', ex.video, e?.nativeEvent || e)}
                  >
                    Your browser does not support the video tag.
                  </video>
                </td>
                {patient && (
                  <td>
                    <button onClick={() => toggleComplete(i)}>
                      {ex.completed ? 'Undo' : 'Complete'}
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Exercises;