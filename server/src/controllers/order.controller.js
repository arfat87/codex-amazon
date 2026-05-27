import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Address from '../models/Address.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendOrderConfirmationEmail } from '../services/email.service.js';

const buildItems = async (items) => {
  const productIds = items.map((item) => item.productId || item.product);
  const products = await Product.find({ _id: { $in: productIds } });
  return items.map((item) => {
    const product = products.find((entry) => entry._id.toString() === String(item.productId || item.product));
    if (!product) throw new ApiError(404, 'One or more products were not found');
    const quantity = Number(item.quantity || 1);
    if (product.stock < quantity) throw new ApiError(409, `${product.title} has only ${product.stock} left in stock`);
    return {
      product: product._id,
      seller: product.seller,
      title: product.title,
      image: product.images[0]?.url,
      price: product.price,
      quantity,
      variant: item.variant || {},
      status: 'pending'
    };
  });
};

export const createOrder = asyncHandler(async (req, res) => {
  const items = await buildItems(req.body.items || []);
  if (!items.length) throw new ApiError(400, 'Order requires at least one item');
  const shippingAddress = await Address.findOne({ _id: req.body.shippingAddress, user: req.user._id });
  if (!shippingAddress) throw new ApiError(400, 'A valid shipping address is required');
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = Number(req.body.shippingCost || (subtotal >= 499 ? 0 : 49));
  const discount = Number(req.body.discount || 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shippingCost + tax - discount;

  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress: shippingAddress._id,
    paymentMethod: req.body.paymentMethod || 'Cash on Delivery',
    paymentStatus: req.body.paymentStatus || 'pending',
    stripePaymentIntentId: req.body.stripePaymentIntentId,
    subtotal,
    shippingCost,
    discount,
    tax,
    total,
    couponApplied: req.body.couponApplied,
    expectedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
  });

  await Promise.all(
    items.map((item) =>
      Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity, soldCount: item.quantity }
      })
    )
  );
  await sendOrderConfirmationEmail(req.user, order);
  sendSuccess(res, { order }, 201);
});

export const listOrders = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(30, Math.max(1, Number(req.query.limit || 10)));
  const [orders, total] = await Promise.all([
    Order.find({ user: req.user._id }).populate('items.product shippingAddress').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Order.countDocuments({ user: req.user._id })
  ]);
  sendSuccess(res, { orders, total, page, pages: Math.ceil(total / limit) });
});

export const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id }).populate('items.product shippingAddress');
  if (!order) throw new ApiError(404, 'Order not found');
  sendSuccess(res, { order });
});

export const cancelOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) throw new ApiError(404, 'Order not found');
  if (!['pending', 'processing'].includes(order.orderStatus)) throw new ApiError(409, 'This order can no longer be cancelled');
  order.orderStatus = 'cancelled';
  order.cancelledAt = new Date();
  order.cancelReason = req.body.reason || 'Customer requested cancellation';
  await order.save();
  sendSuccess(res, { order });
});

export const returnOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) throw new ApiError(404, 'Order not found');
  order.returnRequested = true;
  order.returnReason = req.body.reason || 'Return requested';
  await order.save();
  sendSuccess(res, { order });
});

export const invoice = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) throw new ApiError(404, 'Order not found');
  const body = `Amazon Clone Invoice\nOrder: ${order._id}\nTotal: INR ${order.total}\nDate: ${order.createdAt.toISOString()}\n`;
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=invoice-${order._id}.pdf`);
  res.send(Buffer.from(body));
});

export const trackOrder = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) throw new ApiError(404, 'Order not found');
  sendSuccess(res, {
    tracking: {
      orderId: order._id,
      status: order.orderStatus,
      expectedDelivery: order.expectedDelivery,
      checkpoints: [
        { label: 'Ordered', at: order.createdAt, complete: true },
        { label: 'Packed', at: order.updatedAt, complete: ['processing', 'shipped', 'delivered'].includes(order.orderStatus) },
        { label: 'Shipped', at: order.updatedAt, complete: ['shipped', 'delivered'].includes(order.orderStatus) },
        { label: 'Delivered', at: order.deliveredAt, complete: order.orderStatus === 'delivered' }
      ]
    }
  });
});
