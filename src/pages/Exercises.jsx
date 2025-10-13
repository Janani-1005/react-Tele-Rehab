import React from 'react';
import './Exercises.css';
import { useState , useEffect } from 'react';

const Exercises = ({ patient }) => {
  const initialExercises = [
    { title: 'Hip_flexing', patient: 'Priya R.', completed: true, video: '/videos/Hip_flexing.mp4' },
    { title: 'Knee_stretching', patient: 'Suresh K.', completed: false, video: '/videos/Knee_stretching.mp4' },
    { title: 'Leg_raise', patient: 'Lakshmi V.', completed: true, video: '/videos/Leg_raise.mp4' },
    { title: 'Neck_massage', patient: 'Sundar K.', completed: false, video: '/videos/Neck_Massage.mp4' },
    { title: 'Shoulder_rotation', patient: 'Bharghav M.', completed: false, video: '/videos/Shoulder_rotation.mp4' },
    { title: 'Spine_relief', patient: 'Vishal M.', completed: false, video: '/videos/Spine_relief.mp4' },
  ];

  const [exercises, setExercises] = useState(initialExercises);

  // Determine which exercises to display
  const displayedExercises = patient
    ? exercises.filter(ex => ex.patient === patient)
    : exercises;

  // Toggle completed status
  const toggleComplete = (index) => {
    const updated = [...exercises];
    const globalIndex = exercises.findIndex(
      ex => ex.title === displayedExercises[index].title && ex.patient === displayedExercises[index].patient
    );
    updated[globalIndex].completed = !updated[globalIndex].completed;
    setExercises(updated);
  };

  // Show message if empty
  if (displayedExercises.length === 0) {
    return <p style={{ textAlign: 'center', marginTop: '50px' }}>No exercises assigned.</p>;
  }

  return (
    <div className="exercises-page">
      <h2>{patient ? `${patient}'s Assigned Exercises` : 'All Assigned Exercises'}</h2>
      <div className="table-responsive">
        <table className="exercise-table">
          <thead>
            <tr>
              <th>Exercise</th>
              { !patient && <th>Patient</th> }
              <th>Status</th>
              <th>Demo Video</th>
              { patient && <th>Mark Completed</th> }
            </tr>
          </thead>
          <tbody>
            {displayedExercises.map((ex, i) => (
              <tr key={i}>
                <td>{ex.title}</td>
                { !patient && <td>{ex.patient}</td> }
                <td>
                  <span className={`ex-status ${ex.completed ? 'done' : 'pending'}`}>
                    {ex.completed ? 'Completed' : 'Pending'}
                  </span>
                </td>
                <td>
                  <video width="200" controls>
                    <source src={ex.video} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </td>
                { patient && (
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