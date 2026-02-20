import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';
import api from '../services/api.js';

const PatientDetail = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  const fetchPatient = async () => {
    const response = await api.get(`/patients/${id}`);
    setPatient(response.data.patient);
  };

  useEffect(() => {
    fetchPatient();
  }, [id]);

  const handleUpload = async (event) => {
    const files = event.target.files;
    if (!files?.length) return;

    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      Array.from(files).forEach((file) => formData.append('reports', file));
      await api.post(`/patients/${id}/reports`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await fetchPatient();
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  if (!patient) {
    return <div className="page">Loading patient...</div>;
  }

  const publicUrl = `${window.location.origin}/emergency/${patient.publicId}`;

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1>{patient.name}</h1>
          <p className="muted">
            {patient.gender} · {patient.age} years · {patient.bloodGroup}
          </p>
        </div>
        <Link className="btn btn--ghost" to={`/patients/${patient._id}/edit`}>
          Edit
        </Link>
      </div>

      <div className="grid">
        <div className="card">
          <h2>Emergency Snapshot</h2>
          <div className="detail">
            <div>
              <strong>Allergies:</strong> {patient.allergies?.join(', ') || 'None'}
            </div>
            <div>
              <strong>Conditions:</strong> {patient.diseases?.join(', ') || 'None'}
            </div>
            <div>
              <strong>Medications:</strong> {patient.medications?.join(', ') || 'None'}
            </div>
            <div>
              <strong>Sugar Status:</strong> {patient.sugarLevel?.status || 'N/A'}
            </div>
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
        </div>

        <div className="card">
          <h2>QR Code</h2>
          <div className="qr">
            {patient.qrCodeUrl ? (
              <img src={patient.qrCodeUrl} alt="Patient QR" />
            ) : (
              <QRCodeCanvas value={publicUrl} size={180} />
            )}
            <div className="muted">Public URL: {publicUrl}</div>
          </div>
          {patient.qrCodeUrl && (
            <a className="btn btn--ghost" href={patient.qrCodeUrl} download>
              Download QR
            </a>
          )}
        </div>

        <div className="card">
          <h2>Medical Reports</h2>
          <input type="file" multiple accept=".pdf,image/*" onChange={handleUpload} />
          {uploading && <div className="muted">Uploading...</div>}
          {error && <div className="alert">{error}</div>}
          <ul className="list--plain">
            {patient.reports?.map((report, index) => (
              <li key={`report-${index}`}>
                <a href={report.url} target="_blank" rel="noreferrer">
                  {report.fileName}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PatientDetail;
