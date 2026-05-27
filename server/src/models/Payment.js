import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    provider: { type: String, default: 'stripe' },
    providerPaymentId: String,
    method: String,
    amount: Number,
    currency: { type: String, default: 'inr' },
    status: { type: String, default: 'pending' },
    refundId: String
  },
  { timestamps: true }
);

export default mongoose.model('Payment', paymentSchema);
