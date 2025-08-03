import React, { useState, useEffect } from 'react';
import doctors from '../data/doctors.json';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredDoctors, setFilteredDoctors] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setFilteredDoctors(doctors);
    }, []);

    const handleSearch = (e) => {
        const value = e.target.value.toLowerCase();
        setSearchTerm(value);

        const filtered = doctors.filter(
            (doctor) =>
                doctor.name.toLowerCase().includes(value) ||
                doctor.specialization.toLowerCase().includes(value)
        );
        setFilteredDoctors(filtered);
    };

    return (
        <div className="container">
            <h1>Doctors List</h1>
            <input
                type="text"
                placeholder="Search by name or specialization"
                value={searchTerm}
                onChange={handleSearch}
                className="input"
            />

            {filteredDoctors.map((doc) => (
                <div
                    key={doc.id}
                    className="card"
                    onClick={() => navigate(`/doctor/${doc.id}`)}
                >
                    <h2>{doc.name}</h2>
                    <p>{doc.specialization}</p>
                    <p style={{ color: getColor(doc.availability) }}>{doc.availability}</p>
                </div>
            ))}
            <button
                className="button"
                style={{ marginBottom: '1rem' }}
                onClick={() => navigate('/appointments')}
            >
                View Appointments
            </button>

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

export default LandingPage;
