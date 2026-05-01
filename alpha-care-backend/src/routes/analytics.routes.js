import { Router } from 'express';
import {
  getAnalyticsOverview,
  getTopPages,
  getTopSections,
  trackSectionView,
  trackVisit
} from '../controllers/analytics.controller.js';
import { adminOnly, protect } from '../middleware/auth.middleware.js';
import { validateRequest } from '../middleware/validate.middleware.js';
import {
  trackSectionViewValidator,
  trackVisitValidator
} from '../validators/analytics.validators.js';

const router = Router();

router.post('/visit', trackVisitValidator, validateRequest, trackVisit);
router.post('/section-view', trackSectionViewValidator, validateRequest, trackSectionView);
router.get('/overview', protect, adminOnly, getAnalyticsOverview);
router.get('/pages', protect, adminOnly, getTopPages);
router.get('/sections', protect, adminOnly, getTopSections);

export default router;
