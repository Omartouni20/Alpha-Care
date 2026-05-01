import { Router } from 'express';
import { login, me } from '../controllers/auth.controller.js';
import { protect, adminOnly } from '../middleware/auth.middleware.js';
import { validateRequest } from '../middleware/validate.middleware.js';
import { loginValidator } from '../validators/auth.validators.js';

const router = Router();

router.post('/login', loginValidator, validateRequest, login);
router.get('/me', protect, adminOnly, me);

export default router;
