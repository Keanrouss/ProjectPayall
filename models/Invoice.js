//invoice Schema

import mongoose from 'mongoose';
const invoiceSchema = new mongoose.Schema(
  {
    // Who created the invoice (the contractor)
    contractorId: { 
      type: String, 
      required: true 
    },
    //who will receive the invoice
    clientId: { 
      type: String, 
      required: true 
    },
    //type of invoice it is
    description: { 
      type: String, 
      required: true 
    },
//total amount due
    amount: { 
      type: Number, 
      required: true 
    },

    // the payment due date
    dueDate: { 
      type: Date, 
      required: true 
    },

    // Status of the invoice
    status: { 
      type: String, 
      default: 'Unpaid' 
    }
  }, 
  {
    //timestamps attach to it
    timestamps: true
  }
);

// Export the Invoice model 
export default mongoose.model('Invoice', invoiceSchema);
