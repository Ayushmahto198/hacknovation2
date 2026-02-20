import { Router } from 'express';
import { getPublicPatient } from '../controllers/publicController.js';

const router = Router();

router.get('/patients/:publicId', getPublicPatient);

export default router;
