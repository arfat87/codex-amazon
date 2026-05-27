import Product from '../models/Product.js';

export const getRelatedProducts = async (product, limit = 8) =>
  Product.find({
    _id: { $ne: product._id },
    category: product.category,
    status: 'active',
    isApproved: true
  })
    .limit(limit)
    .populate('category seller');

export const getFrequentlyBoughtTogether = async (product, limit = 3) =>
  Product.find({
    _id: { $ne: product._id },
    isPrime: product.isPrime,
    status: 'active',
    isApproved: true
  })
    .sort({ soldCount: -1 })
    .limit(limit)
    .populate('category seller');
