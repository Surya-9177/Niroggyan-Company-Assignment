import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import doctors from '../data/doctors.json';

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctors.find((doc) => doc.id === parseInt(id));

  if (!doctor) {
    return (
      <div className="container">
        <p style={{ color: 'red', textAlign: 'center' }}>Doctor not found.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1>{doctor.name}</h1>
        <p><strong>Specialization:</strong> {doctor.specialization}</p>
        <p>
          <strong>Availability:</strong>{' '}
          <span style={{ color: getColor(doctor.availability) }}>
            {doctor.availability}
          </span>
        </p>
        <button
          className="button"
          style={{ marginTop: '1rem' }}
          onClick={() => navigate(`/book/${doctor.id}`)}
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

const getColor = (status) => {
  switch (status) {
    case 'Available Today':
      return 'green';
    case 'Fully Booked':
      return 'red';
    case 'On Leave':
      return 'orange';
    default:
      return 'black';
  }
};

export default DoctorProfile;
