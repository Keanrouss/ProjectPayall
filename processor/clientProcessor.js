import Invoice from '../models/Invoice.js';
import Payment from '../models/Payment.js';

// Get all invoices for a client
export const getClientInvoices = async (req, res) => {
  try {
    const clientId = req.query.clientId; // pass ?clientId=456 in URL
    const invoices = await Invoice.find({ clientId });
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get one invoice
export const getClientInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    res.json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Pay an invoice (creates a payment and marks invoice as paid)
export const payInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

    // Create a payment record
    const payment = await Payment.create({
      invoiceId: invoice._id.toString(),
      clientId: invoice.clientId,
      amount: invoice.amount,
      method: req.body.paymentMethod || 'credit_card',
      status: 'Completed'
    });

    // Update invoice status
    invoice.status = 'Paid';
    await invoice.save();

    res.json({ message: 'Payment successful', payment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
