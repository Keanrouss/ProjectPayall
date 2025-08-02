import mongoose from 'mongoose';

// Create the structure (schema) for a Payment
const paymentSchema = new mongoose.Schema(
  {
    // The invoice needing payment
    invoiceId: { 
      type: String, 
      required: true 
    },

    // The client 
    clientId: { 
      type: String, 
      required: true 
    },

    // How much money was paid
    amount: { 
      type: Number, 
      required: true 
    },

    // How the client paid 
    method: { 
      type: String, 
      default: 'debit_card'  // Default method if none is provided
    },

    // Current status of the payment
    status: { 
      type: String, 
      default: 'Pending'    
    }
  }, 
  {
    // timestamps updates to reflect time
    timestamps: true
  }
);

// Export the Payment model 
export default mongoose.model('Payment', paymentSchema);
