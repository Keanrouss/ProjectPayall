import express from 'express';
import {
  processPayment,
  getPayment,
  getAllPayments
} from '../processor/paymentProcessor.js';

const router = express.Router();

// Payment routes
router.post('/', processPayment);
router.get('/:id', getPayment);
router.get('/', getAllPayments);

export default router;
