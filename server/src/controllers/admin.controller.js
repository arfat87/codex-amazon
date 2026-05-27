import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Category from '../models/Category.js';
import Coupon from '../models/Coupon.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { serializeProducts } from './product.serializer.js';

export const users = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(50, Math.max(1, Number(req.query.limit || 20)));
  const [items, total] = await Promise.all([
    User.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    User.countDocuments()
  ]);
  sendSuccess(res, { users: items, total, page, pages: Math.ceil(total / limit) });
});

export const changeRole = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true, runValidators: true });
  if (!user) throw new ApiError(404, 'User not found');
  sendSuccess(res, { user });
});

export const banUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isBanned: req.body.isBanned ?? true }, { new: true });
  if (!user) throw new ApiError(404, 'User not found');
  sendSuccess(res, { user });
});

export const pendingProducts = asyncHandler(async (_req, res) => {
  const products = await Product.find({ isApproved: false }).populate('category seller');
  sendSuccess(res, { products: serializeProducts(products) });
});

export const approveProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, { isApproved: true, status: 'active' }, { new: true }).populate('category seller');
  if (!product) throw new ApiError(404, 'Product not found');
  sendSuccess(res, { product: serializeProducts([product])[0] });
});

export const rejectProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, { isApproved: false, status: 'draft', moderationNote: req.body.note }, { new: true }).populate('category seller');
  if (!product) throw new ApiError(404, 'Product not found');
  sendSuccess(res, { product: serializeProducts([product])[0] });
});

export const allOrders = asyncHandler(async (_req, res) => {
  const orders = await Order.find().populate('user items.product shippingAddress').sort({ createdAt: -1 });
  sendSuccess(res, { orders });
});

export const analytics = asyncHandler(async (_req, res) => {
  const [totalUsers, totalProducts, totalOrders, orders, categories] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.find(),
    Category.find()
  ]);
  sendSuccess(res, {
    kpis: {
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue: orders.reduce((sum, order) => sum + (order.total || 0), 0),
      categories: categories.length
    }
  });
});

export const createCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.create(req.body);
  sendSuccess(res, { coupon }, 201);
});

export const listCoupons = asyncHandler(async (_req, res) => {
  const coupons = await Coupon.find().sort({ createdAt: -1 });
  sendSuccess(res, { coupons });
});

export const deleteCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findByIdAndDelete(req.params.id);
  if (!coupon) throw new ApiError(404, 'Coupon not found');
  sendSuccess(res, { message: 'Coupon deleted' });
});
