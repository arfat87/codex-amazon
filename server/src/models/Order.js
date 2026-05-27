import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        title: String,
        image: String,
        price: Number,
        quantity: Number,
        variant: Object,
        status: { type: String, default: 'pending' },
        trackingNumber: String
      }
    ],
    shippingAddress: { type: mongoose.Schema.Types.ObjectId, ref: 'Address' },
    paymentMethod: String,
    paymentStatus: { type: String, default: 'pending' },
    stripePaymentIntentId: String,
    subtotal: Number,
    shippingCost: Number,
    discount: Number,
    tax: Number,
    total: Number,
    couponApplied: String,
    orderStatus: { type: String, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'returned'], default: 'pending' },
    expectedDelivery: Date,
    deliveredAt: Date,
    cancelledAt: Date,
    cancelReason: String,
    returnRequested: { type: Boolean, default: false },
    returnReason: String
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
