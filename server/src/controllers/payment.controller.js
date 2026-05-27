import Order from '../models/Order.js';
import Payment from '../models/Payment.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createPaymentIntent, refundPayment } from '../services/payment.service.js';

export const createIntent = asyncHandler(async (req, res) => {
  const intent = await createPaymentIntent({ amount: req.body.amount, metadata: { userId: req.user._id.toString(), orderId: req.body.orderId || '' } });
  sendSuccess(res, { paymentIntent: intent }, 201);
});

export const confirmPayment = asyncHandler(async (req, res) => {
  const order = await Order.findOneAndUpdate(
    { _id: req.body.orderId, user: req.user._id },
    { paymentStatus: 'paid', stripePaymentIntentId: req.body.paymentIntentId, orderStatus: 'processing' },
    { new: true }
  );
  if (!order) throw new ApiError(404, 'Order not found');
  const payment = await Payment.create({ user: req.user._id, order: order._id, providerPaymentId: req.body.paymentIntentId, amount: order.total, status: 'paid', method: req.body.method || 'card' });
  sendSuccess(res, { order, payment });
});

export const webhook = asyncHandler(async (req, res) => {
  sendSuccess(res, { received: true });
});

export const history = asyncHandler(async (req, res) => {
  const payments = await Payment.find({ user: req.user._id }).populate('order').sort({ createdAt: -1 });
  sendSuccess(res, { payments });
});

export const refund = asyncHandler(async (req, res) => {
  const payment = await Payment.findOne({ _id: req.body.paymentId, user: req.user._id });
  if (!payment) throw new ApiError(404, 'Payment not found');
  const stripeRefund = await refundPayment({ paymentIntentId: payment.providerPaymentId, amount: req.body.amount });
  payment.status = 'refunded';
  payment.refundId = stripeRefund.id;
  await payment.save();
  sendSuccess(res, { payment, refund: stripeRefund });
});
