import { Router } from 'express';
import {
  createContact,
  deleteContact,
  getContactById,
  getContacts,
  updateContactStatus
} from '../controllers/contact.controller.js';
import { adminOnly, protect } from '../middleware/auth.middleware.js';
import { validateRequest } from '../middleware/validate.middleware.js';
import {
  contactIdValidator,
  createContactValidator,
  updateContactStatusValidator
} from '../validators/contact.validators.js';

const router = Router();

router.post('/', createContactValidator, validateRequest, createContact);
router.get('/', protect, adminOnly, getContacts);
router.get('/:id', protect, adminOnly, contactIdValidator, validateRequest, getContactById);
router.patch('/:id/status', protect, adminOnly, updateContactStatusValidator, validateRequest, updateContactStatus);
router.delete('/:id', protect, adminOnly, contactIdValidator, validateRequest, deleteContact);

export default router;
