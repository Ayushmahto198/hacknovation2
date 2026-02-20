import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { authorize } from '../middleware/roles.js';
import {
  createHospital,
  deleteHospital,
  getHospital,
  listHospitals,
  updateHospital,
  updateHospitalAdmin
} from '../controllers/hospitalController.js';
import {
  createHospitalValidator,
  updateHospitalValidator,
  updateHospitalAdminValidator
} from '../validators/hospital.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.use(authenticate, authorize('super_admin'));

router.get('/', listHospitals);
router.post('/', createHospitalValidator, validate, createHospital);
router.get('/:id', getHospital);
router.put('/:id', updateHospitalValidator, validate, updateHospital);
router.delete('/:id', deleteHospital);
router.put('/:id/admin', updateHospitalAdminValidator, validate, updateHospitalAdmin);

export default router;
