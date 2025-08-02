import Payment from '../models/Payment.js';

// Create a payment directly (optional)
export const processPayment = async (req, res) => {
  try {
    const payment = await Payment.create(req.body);
    res.status(201).json({ message: 'Payment processed', payment });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all payments
export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find();
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single payment
export const getPayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) return res.status(404).json({ message: 'Payment not found' });
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
