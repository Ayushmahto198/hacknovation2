import { Router } from 'express';
import { login, me, seedSuperAdmin } from '../controllers/authController.js';
import { loginValidator, seedSuperAdminValidator } from '../validators/auth.js';
import { validate } from '../middleware/validate.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/login', loginValidator, validate, login);
router.post('/super-admin/seed', seedSuperAdminValidator, validate, seedSuperAdmin);
router.get('/me', authenticate, me);

export default router;
