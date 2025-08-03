import React, { useEffect, useState } from 'react';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('appointments')) || [];
    setAppointments(saved);
  }, []);

  if (appointments.length === 0) {
    return (
      <div className="container">
        <h2>No Appointments Found</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>All Appointments</h2>
      {appointments.map((appt, index) => (
        <div key={index} className="card">
          <p><strong>Doctor:</strong> {appt.doctorName}</p>
          <p><strong>Patient:</strong> {appt.patientName}</p>
          <p><strong>Email:</strong> {appt.email}</p>
          <p><strong>Date & Time:</strong> {new Date(appt.datetime).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default Appointments;
