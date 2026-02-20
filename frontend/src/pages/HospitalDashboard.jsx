import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import { useAuth } from '../services/auth.jsx';

const HospitalDashboard = () => {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  const fetchPatients = async (search = '') => {
    const response = await api.get('/patients', {
      params: search ? { q: search } : {}
    });
    setPatients(response.data.patients);
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleSearch = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await fetchPatients(query);
    } catch (err) {
      setError(err.response?.data?.message || 'Search failed');
    }
  };

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1>{user?.role === 'super_admin' ? 'Patient Overview' : 'Hospital Dashboard'}</h1>
          <p className="muted">Manage patient profiles and emergency QR codes.</p>
        </div>
        <Link className="btn" to="/patients/new">
          Add Patient
        </Link>
      </div>

      <div className="card">
        <form className="search" onSubmit={handleSearch}>
          <input
            placeholder="Search by patient name"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button className="btn btn--ghost" type="submit">
            Search
          </button>
        </form>
        {error && <div className="alert">{error}</div>}
        <div className="list">
          {patients.length === 0 && <div className="muted">No patients found.</div>}
          {patients.map((patient) => (
            <div className="list__item" key={patient._id}>
              <div>
                <div className="list__title">{patient.name}</div>
                <div className="muted">
                  {patient.gender} · {patient.age} years · {patient.bloodGroup}
                </div>
              </div>
              <Link className="btn btn--ghost" to={`/patients/${patient._id}`}>
                View
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HospitalDashboard;
