import Patient from '../models/Patient.js';
import Hospital from '../models/Hospital.js';

export const getPublicPatient = async (req, res, next) => {
  try {
    const patient = await Patient.findOne({ publicId: req.params.publicId });
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    const hospital = await Hospital.findById(patient.hospitalId);

    res.json({
      patient: {
        name: patient.name,
        age: patient.age,
        gender: patient.gender,
        bloodGroup: patient.bloodGroup,
        bloodPressureHistory: patient.bloodPressureHistory,
        sugarLevel: patient.sugarLevel,
        allergies: patient.allergies,
        diseases: patient.diseases,
        medications: patient.medications,
        emergencyContacts: patient.emergencyContacts,
        reports: patient.reports,
        qrCodeUrl: patient.qrCodeUrl
      },
      hospital: hospital
        ? {
            name: hospital.name,
            address: hospital.address,
            helplineNumber: hospital.helplineNumber
          }
        : null
    });
  } catch (error) {
    next(error);
  }
};
