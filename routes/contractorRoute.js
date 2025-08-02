import express from 'express';
import {
  getContractorInvoices,
  getSingleInvoice,
  createInvoice,
  updateInvoice,
  deleteInvoice
} from '../processor/contractorProcessor.js';

const router = express.Router();

// Contractor invoice routes
router.get('/invoices', getContractorInvoices);
router.get('/invoices/:id', getSingleInvoice);
router.post('/invoices', createInvoice);
router.patch('/invoices/:id', updateInvoice);
router.delete('/invoices/:id', deleteInvoice);

export default router;
