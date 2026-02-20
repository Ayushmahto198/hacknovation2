import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api.js';

const PublicEmergency = () => {
  const { publicId } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/public/patients/${publicId}`)
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load patient'));
  }, [publicId]);

  if (error) {
    return <div className="page">{error}</div>;
  }

  if (!data) {
    return <div className="page">Loading emergency profile...</div>;
  }

  const { patient, hospital } = data;

  return (
    <div className="page">
      <div className="card">
        <h1>Emergency Patient Information</h1>
        <p className="muted">Access critical health data instantly.</p>
        <div className="detail detail--grid">
          <div>
            <strong>Name:</strong> {patient.name}
          </div>
          <div>
            <strong>Age:</strong> {patient.age}
          </div>
          <div>
            <strong>Gender:</strong> {patient.gender}
          </div>
          <div>
            <strong>Blood Group:</strong> {patient.bloodGroup}
          </div>
        </div>

        <div className="detail">
          <strong>Allergies:</strong> {patient.allergies?.join(', ') || 'None'}
        </div>
        <div className="detail">
          <strong>Medical Conditions:</strong> {patient.diseases?.join(', ') || 'None'}
        </div>
        <div className="detail">
          <strong>Medications:</strong> {patient.medications?.join(', ') || 'None'}
        </div>
        <div className="detail">
          <strong>Sugar Status:</strong> {patient.sugarLevel?.status || 'N/A'}
        </div>

        <div className="detail">
          <strong>Blood Pressure History</strong>
          <ul className="list--plain">
            {(patient.bloodPressureHistory || []).map((bp, index) => (
              <li key={`bp-${index}`}>
                {bp.systolic}/{bp.diastolic} mmHg {bp.note ? `(${bp.note})` : ''}
              </li>
            ))}
            {(patient.bloodPressureHistory || []).length === 0 && <li>No records</li>}
          </ul>
        </div>

        <div className="detail">
          <strong>Emergency Contacts</strong>
          <ul className="list--plain">
            {patient.emergencyContacts?.map((contact, index) => (
              <li key={`contact-${index}`}>
                {contact.name} ({contact.relation || 'N/A'}) · {contact.phone}
              </li>
            ))}
          </ul>
        </div>

        <div className="detail">
          <strong>Hospital</strong>
          <div>{hospital?.name || 'N/A'}</div>
          <div>{hospital?.address || ''}</div>
          <div>Helpline: {hospital?.helplineNumber || 'N/A'}</div>
        </div>

        <div className="detail">
          <strong>Reports</strong>
          <ul className="list--plain">
            {patient.reports?.map((report, index) => (
              <li key={`report-${index}`}>
                <a href={report.url} target="_blank" rel="noreferrer">
                  {report.fileName}
                </a>
              </li>
            ))}
            {patient.reports?.length === 0 && <li>No reports uploaded.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PublicEmergency;
