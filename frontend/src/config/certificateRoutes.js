import express from 'express';
import { authenticate } from '../middlewares/authorizationMiddleware.js';
import {
  claimCertificate,
  getMyCertificates,
  getCertificateById
} from '../controllers/certificateController.js';

const router = express.Router();

router.post('/claim', authenticate, claimCertificate);
router.get('/', authenticate, getMyCertificates);
router.get('/:id', authenticate, getCertificateById);

export default router;