import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { ApiError } from '../utils/apiResponse.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { serializeProducts } from './product.serializer.js';

export const registerSeller = asyncHandler(async (req, res) => {
  req.user.role = 'seller';
  await req.user.save();
  sendSuccess(res, { user: req.user });
});

export const dashboard = asyncHandler(async (req, res) => {
  const [products, orders] = await Promise.all([
    Product.find({ seller: req.user._id }),
    Order.find({ 'items.seller': req.user._id })
  ]);
  const revenue = orders.reduce((sum, order) => sum + order.items.filter((item) => item.seller.toString() === req.user._id.toString()).reduce((lineSum, item) => lineSum + item.price * item.quantity, 0), 0);
  sendSuccess(res, {
    stats: {
      products: products.length,
      orders: orders.length,
      revenue,
      pending: orders.filter((order) => order.orderStatus === 'pending').length
    }
  });
});

export const ownProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ seller: req.user._id }).populate('category seller').sort({ createdAt: -1 });
  sendSuccess(res, { products: serializeProducts(products) });
});

export const sellerOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ 'items.seller': req.user._id }).populate('user items.product').sort({ createdAt: -1 });
  sendSuccess(res, { orders });
});

export const markShipped = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, 'items.seller': req.user._id });
  if (!order) throw new ApiError(404, 'Order not found');
  order.items.forEach((item) => {
    if (item.seller.toString() === req.user._id.toString()) {
      item.status = 'shipped';
      item.trackingNumber = req.body.trackingNumber;
    }
  });
  order.orderStatus = 'shipped';
  await order.save();
  sendSuccess(res, { order });
});

export const analytics = asyncHandler(async (req, res) => {
  const products = await Product.find({ seller: req.user._id }).sort({ soldCount: -1 });
  sendSuccess(res, {
    topProducts: products.slice(0, 10),
    revenueSeries: [
      { day: 'Mon', value: 12000 },
      { day: 'Tue', value: 18000 },
      { day: 'Wed', value: 22000 },
      { day: 'Thu', value: 15000 },
      { day: 'Fri', value: 26000 }
    ]
  });
});
