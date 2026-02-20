import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api.js';

const emptyContact = { name: '', relation: '', phone: '' };

const PatientForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    bloodGroup: '',
    sugarStatus: '',
    sugarReading: '',
    allergies: '',
    diseases: '',
    medications: '',
    bpSystolic: '',
    bpDiastolic: '',
    bpNote: '',
    emergencyContacts: [emptyContact]
  });

  useEffect(() => {
    if (!id) return;
    api.get(`/patients/${id}`).then((res) => {
      const patient = res.data.patient;
      setForm({
        name: patient.name || '',
        age: patient.age || '',
        gender: patient.gender || '',
        bloodGroup: patient.bloodGroup || '',
        sugarStatus: patient.sugarLevel?.status || '',
        sugarReading: patient.sugarLevel?.lastReading || '',
        allergies: (patient.allergies || []).join(', '),
        diseases: (patient.diseases || []).join(', '),
        medications: (patient.medications || []).join(', '),
        bpSystolic: '',
        bpDiastolic: '',
        bpNote: '',
        emergencyContacts: patient.emergencyContacts?.length
          ? patient.emergencyContacts
          : [emptyContact]
      });
    });
  }, [id]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const updateContact = (index, field, value) => {
    setForm((prev) => {
      const next = [...prev.emergencyContacts];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, emergencyContacts: next };
    });
  };

  const addContact = () => {
    setForm((prev) => ({
      ...prev,
      emergencyContacts: [...prev.emergencyContacts, { ...emptyContact }]
    }));
  };

  const removeContact = (index) => {
    setForm((prev) => ({
      ...prev,
      emergencyContacts: prev.emergencyContacts.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const payload = {
      name: form.name,
      age: Number(form.age),
      gender: form.gender,
      bloodGroup: form.bloodGroup,
      sugarLevel: {
        status: form.sugarStatus,
        lastReading: form.sugarReading ? Number(form.sugarReading) : undefined
      },
      allergies: form.allergies
        ? form.allergies.split(',').map((item) => item.trim()).filter(Boolean)
        : [],
      diseases: form.diseases
        ? form.diseases.split(',').map((item) => item.trim()).filter(Boolean)
        : [],
      medications: form.medications
        ? form.medications.split(',').map((item) => item.trim()).filter(Boolean)
        : [],
      emergencyContacts: form.emergencyContacts.filter((c) => c.name && c.phone)
    };

    const hasBpEntry = form.bpSystolic || form.bpDiastolic || form.bpNote;

    if (!id && hasBpEntry) {
      payload.bloodPressureHistory = [
        {
          systolic: form.bpSystolic ? Number(form.bpSystolic) : undefined,
          diastolic: form.bpDiastolic ? Number(form.bpDiastolic) : undefined,
          note: form.bpNote
        }
      ];
    }

    try {
      if (id) {
        await api.put(`/patients/${id}`, payload);
        if (hasBpEntry) {
          await api.post(`/patients/${id}/blood-pressure`, {
            systolic: form.bpSystolic,
            diastolic: form.bpDiastolic,
            note: form.bpNote
          });
        }
        navigate(`/patients/${id}`);
      } else {
        const response = await api.post('/patients', payload);
        navigate(`/patients/${response.data.patient._id}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save patient');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1>{id ? 'Edit Patient' : 'Add New Patient'}</h1>
        <form className="form" onSubmit={handleSubmit}>
          <div className="form__grid">
            <label className="field">
              Name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label className="field">
              Age
              <input type="number" name="age" value={form.age} onChange={handleChange} required />
            </label>
            <label className="field">
              Gender
              <input name="gender" value={form.gender} onChange={handleChange} required />
            </label>
            <label className="field">
              Blood Group
              <input name="bloodGroup" value={form.bloodGroup} onChange={handleChange} required />
            </label>
          </div>

          <div className="form__grid">
            <label className="field">
              Sugar Status
              <input name="sugarStatus" value={form.sugarStatus} onChange={handleChange} />
            </label>
            <label className="field">
              Sugar Reading
              <input type="number" name="sugarReading" value={form.sugarReading} onChange={handleChange} />
            </label>
          </div>

          <label className="field">
            Allergies (comma separated)
            <input name="allergies" value={form.allergies} onChange={handleChange} />
          </label>
          <label className="field">
            Diseases / Conditions (comma separated)
            <input name="diseases" value={form.diseases} onChange={handleChange} />
          </label>
          <label className="field">
            Current Medications (comma separated)
            <input name="medications" value={form.medications} onChange={handleChange} />
          </label>

          <div className="form__section">
            <h3>Emergency Contacts</h3>
            {form.emergencyContacts.map((contact, index) => (
              <div className="contact" key={`contact-${index}`}>
                <input
                  placeholder="Name"
                  value={contact.name}
                  onChange={(event) => updateContact(index, 'name', event.target.value)}
                  required
                />
                <input
                  placeholder="Relation"
                  value={contact.relation}
                  onChange={(event) => updateContact(index, 'relation', event.target.value)}
                />
                <input
                  placeholder="Phone"
                  value={contact.phone}
                  onChange={(event) => updateContact(index, 'phone', event.target.value)}
                  required
                />
                {form.emergencyContacts.length > 1 && (
                  <button type="button" className="btn btn--ghost" onClick={() => removeContact(index)}>
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button type="button" className="btn btn--ghost" onClick={addContact}>
              Add Contact
            </button>
          </div>

          <div className="form__section">
            <h3>Blood Pressure (Optional)</h3>
            <div className="form__grid">
              <label className="field">
                Systolic
                <input
                  type="number"
                  name="bpSystolic"
                  value={form.bpSystolic}
                  onChange={handleChange}
                />
              </label>
              <label className="field">
                Diastolic
                <input
                  type="number"
                  name="bpDiastolic"
                  value={form.bpDiastolic}
                  onChange={handleChange}
                />
              </label>
            </div>
            <label className="field">
              Notes
              <input name="bpNote" value={form.bpNote} onChange={handleChange} />
            </label>
          </div>

          {error && <div className="alert">{error}</div>}
          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Patient'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PatientForm;
