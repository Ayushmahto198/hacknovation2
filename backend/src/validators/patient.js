import { body } from 'express-validator';

export const createPatientValidator = [
  body('name').isString().trim().notEmpty(),
  body('age').isInt({ min: 0 }).toInt(),
  body('gender').isString().trim().notEmpty(),
  body('bloodGroup').isString().trim().notEmpty(),
  body('emergencyContacts').isArray({ min: 1 }),
  body('emergencyContacts.*.name').isString().trim().notEmpty(),
  body('emergencyContacts.*.phone').isString().trim().notEmpty(),
  body('emergencyContacts.*.relation').optional().isString().trim()
];

export const updatePatientValidator = [
  body('name').optional().isString().trim().notEmpty(),
  body('age').optional().isInt({ min: 0 }).toInt(),
  body('gender').optional().isString().trim().notEmpty(),
  body('bloodGroup').optional().isString().trim().notEmpty(),
  body('emergencyContacts').optional().isArray({ min: 1 }),
  body('emergencyContacts.*.name').optional().isString().trim().notEmpty(),
  body('emergencyContacts.*.phone').optional().isString().trim().notEmpty(),
  body('emergencyContacts.*.relation').optional().isString().trim()
];
