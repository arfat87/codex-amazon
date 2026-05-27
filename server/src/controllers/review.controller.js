import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Review from '../models/Review.js';
import Order from '../models/Order.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const recalcRating = async (productId) => {
  const [summary] = await Review.aggregate([
    { $match: { product: productId, isApproved: true } },
    { $group: { _id: '$product', average: { $avg: '$rating' }, count: { $sum: 1 } } }
  ]);
  await Product.findByIdAndUpdate(productId, {
    rating: { average: summary?.average || 0, count: summary?.count || 0 }
  });
};

export const productReviews = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(20, Math.max(1, Number(req.query.limit || 10)));
  const [reviews, total] = await Promise.all([
    Review.find({ product: req.params.productId, isApproved: true }).populate('user', 'name avatar').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Review.countDocuments({ product: req.params.productId, isApproved: true })
  ]);
  sendSuccess(res, { reviews, total, page, pages: Math.ceil(total / limit) });
});

export const createReview = asyncHandler(async (req, res) => {
  const purchased = await Order.exists({ user: req.user._id, 'items.product': req.body.product });
  const review = await Review.create({ ...req.body, user: req.user._id, isVerifiedPurchase: Boolean(purchased) });
  await recalcRating(review.product);
  sendSuccess(res, { review }, 201);
});

export const updateReview = asyncHandler(async (req, res) => {
  const review = await Review.findOne({ _id: req.params.id, user: req.user._id });
  if (!review) throw new ApiError(404, 'Review not found');
  Object.assign(review, req.body);
  await review.save();
  await recalcRating(review.product);
  sendSuccess(res, { review });
});

export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!review) throw new ApiError(404, 'Review not found');
  await recalcRating(review.product);
  sendSuccess(res, { message: 'Review deleted' });
});

export const markHelpful = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) throw new ApiError(404, 'Review not found');
  if (!review.helpfulVotes.some((id) => id.toString() === req.user._id.toString())) {
    review.helpfulVotes.push(req.user._id);
    review.helpfulCount += 1;
    await review.save();
  }
  sendSuccess(res, { review });
});

export const reportReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) throw new ApiError(404, 'Review not found');
  sendSuccess(res, { message: 'Review report received' });
});

export const reviewSummary = asyncHandler(async (req, res) => {
  const productId = new mongoose.Types.ObjectId(req.params.productId);
  const rows = await Review.aggregate([
    { $match: { product: productId, isApproved: true } },
    { $group: { _id: '$rating', count: { $sum: 1 } } },
    { $sort: { _id: -1 } }
  ]);
  sendSuccess(res, { summary: rows });
});
