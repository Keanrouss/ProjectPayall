import express from 'express';
import {
  getClientInvoices,
  getClientInvoice,
  payInvoice
} from '../processor/clientProcessor.js';

const router = express.Router();

// for client invoice routes
router.get('/invoices', getClientInvoices);
router.get('/invoices/:id', getClientInvoice);
router.post('/invoices/:id/pay', payInvoice);

export default router;
