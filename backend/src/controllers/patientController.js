import crypto from 'crypto';
import Patient from '../models/Patient.js';
import Hospital from '../models/Hospital.js';
import { generateQrCodeFile } from '../utils/qrcode.js';

const buildFilter = (req) => {
  const filter = {};
  if (req.user.role === 'admin') {
    filter.hospitalId = req.user.hospitalId;
  } else if (req.query.hospitalId) {
    filter.hospitalId = req.query.hospitalId;
  }

  if (req.query.bloodGroup) {
    filter.bloodGroup = req.query.bloodGroup;
  }

  if (req.query.gender) {
    filter.gender = req.query.gender;
  }

  if (req.query.q) {
    filter.name = { $regex: req.query.q, $options: 'i' };
  }

  return filter;
};

const ensureHospitalAccess = async (req, patient) => {
  if (!patient) {
    return { allowed: false, status: 404, message: 'Patient not found' };
  }

  if (req.user.role === 'admin' && patient.hospitalId.toString() !== String(req.user.hospitalId)) {
    return { allowed: false, status: 403, message: 'Forbidden' };
  }

  return { allowed: true };
};

export const listPatients = async (req, res, next) => {
  try {
    const filter = buildFilter(req);
    const patients = await Patient.find(filter).sort({ createdAt: -1 });
    res.json({ patients });
  } catch (error) {
    next(error);
  }
};

export const getPatient = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    const access = await ensureHospitalAccess(req, patient);
    if (!access.allowed) {
      return res.status(access.status).json({ message: access.message });
    }

    res.json({ patient });
  } catch (error) {
    next(error);
  }
};

export const createPatient = async (req, res, next) => {
  try {
    const hospitalId = req.user.role === 'admin' ? req.user.hospitalId : req.body.hospitalId;
    if (!hospitalId) {
      return res.status(400).json({ message: 'hospitalId is required' });
    }

    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      return res.status(404).json({ message: 'Hospital not found' });
    }

    const publicId = crypto.randomBytes(8).toString('hex');

    const patient = await Patient.create({
      ...req.body,
      hospitalId,
      publicId
    });

    const publicUrl = `${process.env.PUBLIC_BASE_URL}/emergency/${publicId}`;
    const { filename } = await generateQrCodeFile({ url: publicUrl, patientId: patient._id });
    const qrCodeUrl = `${process.env.BASE_URL}/uploads/qr/${filename}`;

    patient.qrCodeUrl = qrCodeUrl;
    await patient.save();

    res.status(201).json({ patient });
  } catch (error) {
    next(error);
  }
};

export const updatePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    const access = await ensureHospitalAccess(req, patient);
    if (!access.allowed) {
      return res.status(access.status).json({ message: access.message });
    }

    Object.assign(patient, req.body);
    await patient.save();
    res.json({ patient });
  } catch (error) {
    next(error);
  }
};

export const deletePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    const access = await ensureHospitalAccess(req, patient);
    if (!access.allowed) {
      return res.status(access.status).json({ message: access.message });
    }

    await patient.deleteOne();
    res.json({ message: 'Patient deleted' });
  } catch (error) {
    next(error);
  }
};

export const uploadReports = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    const access = await ensureHospitalAccess(req, patient);
    if (!access.allowed) {
      return res.status(access.status).json({ message: access.message });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No files uploaded' });
    }

    const reports = req.files.map((file) => ({
      url: `${process.env.BASE_URL}/uploads/reports/${file.filename}`,
      fileName: file.originalname
    }));

    patient.reports.push(...reports);
    await patient.save();

    res.status(201).json({ patient });
  } catch (error) {
    next(error);
  }
};

export const addBloodPressure = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    const access = await ensureHospitalAccess(req, patient);
    if (!access.allowed) {
      return res.status(access.status).json({ message: access.message });
    }

    const { systolic, diastolic, note, date } = req.body;

    patient.bloodPressureHistory.push({
      systolic,
      diastolic,
      note,
      date: date ? new Date(date) : new Date()
    });

    await patient.save();
    res.status(201).json({ patient });
  } catch (error) {
    next(error);
  }
};

export const refreshQrCode = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    const access = await ensureHospitalAccess(req, patient);
    if (!access.allowed) {
      return res.status(access.status).json({ message: access.message });
    }

    const publicUrl = `${process.env.PUBLIC_BASE_URL}/emergency/${patient.publicId}`;
    const { filename } = await generateQrCodeFile({ url: publicUrl, patientId: patient._id });
    const qrCodeUrl = `${process.env.BASE_URL}/uploads/qr/${filename}`;

    patient.qrCodeUrl = qrCodeUrl;
    await patient.save();

    res.json({ qrCodeUrl });
  } catch (error) {
    next(error);
  }
};
