import { body } from 'express-validator';

export const createHospitalValidator = [
  body('name').isString().trim().notEmpty(),
  body('address').isString().trim().notEmpty(),
  body('helplineNumber').isString().trim().notEmpty(),
  body('admin.name').isString().trim().notEmpty(),
  body('admin.email').isEmail().normalizeEmail(),
  body('admin.password').isString().isLength({ min: 8 })
];

export const updateHospitalValidator = [
  body('name').optional().isString().trim().notEmpty(),
  body('address').optional().isString().trim().notEmpty(),
  body('helplineNumber').optional().isString().trim().notEmpty()
];

export const updateHospitalAdminValidator = [
  body('name').optional().isString().trim().notEmpty(),
  body('email').optional().isEmail().normalizeEmail(),
  body('password').optional().isString().isLength({ min: 8 })
];
