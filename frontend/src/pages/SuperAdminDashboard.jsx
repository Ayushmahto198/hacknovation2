import React, { useEffect, useState } from 'react';
import api from '../services/api.js';

const initialForm = {
  name: '',
  address: '',
  helplineNumber: '',
  adminName: '',
  adminEmail: '',
  adminPassword: ''
};

const SuperAdminDashboard = () => {
  const [hospitals, setHospitals] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchHospitals = async () => {
    const response = await api.get('/hospitals');
    setHospitals(response.data.hospitals);
  };

  useEffect(() => {
    fetchHospitals();
  }, []);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/hospitals', {
        name: form.name,
        address: form.address,
        helplineNumber: form.helplineNumber,
        admin: {
          name: form.adminName,
          email: form.adminEmail,
          password: form.adminPassword
        }
      });
      setForm(initialForm);
      await fetchHospitals();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create hospital');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1>Super Admin Dashboard</h1>
          <p className="muted">Manage hospitals, admins, and system overview.</p>
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <h2>Create Hospital</h2>
          <form className="form" onSubmit={handleCreate}>
            <label className="field">
              Hospital Name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label className="field">
              Address
              <input name="address" value={form.address} onChange={handleChange} required />
            </label>
            <label className="field">
              Helpline Number
              <input name="helplineNumber" value={form.helplineNumber} onChange={handleChange} required />
            </label>
            <label className="field">
              Admin Name
              <input name="adminName" value={form.adminName} onChange={handleChange} required />
            </label>
            <label className="field">
              Admin Email
              <input type="email" name="adminEmail" value={form.adminEmail} onChange={handleChange} required />
            </label>
            <label className="field">
              Admin Password
              <input type="password" name="adminPassword" value={form.adminPassword} onChange={handleChange} required />
            </label>
            {error && <div className="alert">{error}</div>}
            <button className="btn" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Hospital'}
            </button>
          </form>
        </div>

        <div className="card">
          <h2>Hospitals</h2>
          <div className="list">
            {hospitals.length === 0 && <div className="muted">No hospitals created yet.</div>}
            {hospitals.map((hospital) => (
              <div className="list__item" key={hospital._id}>
                <div>
                  <div className="list__title">{hospital.name}</div>
                  <div className="muted">{hospital.address}</div>
                  <div className="muted">Helpline: {hospital.helplineNumber}</div>
                </div>
                <div className="pill">Hospital</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
