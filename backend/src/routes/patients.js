import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { authorize } from '../middleware/roles.js';
import { uploadReports } from '../middleware/upload.js';
import {
  addBloodPressure,
  createPatient,
  deletePatient,
  getPatient,
  listPatients,
  refreshQrCode,
  updatePatient,
  uploadReports as uploadReportsController
} from '../controllers/patientController.js';
import { createPatientValidator, updatePatientValidator } from '../validators/patient.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.use(authenticate, authorize('super_admin', 'admin'));

router.get('/', listPatients);
router.post('/', createPatientValidator, validate, createPatient);
router.get('/:id', getPatient);
router.put('/:id', updatePatientValidator, validate, updatePatient);
router.delete('/:id', deletePatient);
router.post('/:id/reports', uploadReports.array('reports', 5), uploadReportsController);
router.post('/:id/blood-pressure', addBloodPressure);
router.post('/:id/qr/refresh', refreshQrCode);

export default router;
