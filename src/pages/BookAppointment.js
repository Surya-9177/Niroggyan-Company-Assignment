import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import doctors from '../data/doctors.json';

const BookAppointment = () => {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id === parseInt(id));

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    datetime: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newAppointment = {
      doctorId: doctor.id,
      doctorName: doctor.name,
      patientName: formData.name,
      email: formData.email,
      datetime: formData.datetime
    };

    const existing = JSON.parse(localStorage.getItem('appointments')) || [];
    existing.push(newAppointment);
    localStorage.setItem('appointments', JSON.stringify(existing));

    setSubmitted(true);
  };

  if (!doctor) {
    return (
      <div className="container">
        <p style={{ color: 'red', textAlign: 'center' }}>Doctor not found.</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="container">
        <div className="card" style={{ borderColor: 'green' }}>
          <h2 style={{ color: 'green' }}>Appointment Booked!</h2>
          <p>You have successfully booked an appointment with <strong>{doctor.name}</strong>.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Book Appointment with {doctor.name}</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          name="name"
          placeholder="Patient Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          className="input"
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          className="input"
          type="datetime-local"
          name="datetime"
          value={formData.datetime}
          onChange={handleChange}
          required
        />
        <button className="button" type="submit">
          Confirm Appointment
        </button>
      </form>
    </div>
  );
};

export default BookAppointment;
