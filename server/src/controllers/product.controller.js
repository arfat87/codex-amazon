import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { buildProductQuery } from '../services/search.service.js';
import { getFrequentlyBoughtTogether, getRelatedProducts } from '../services/recommendation.service.js';
import { serializeProduct, serializeProducts } from './product.serializer.js';

const sortMap = {
  'price-asc': { price: 1 },
  'price-desc': { price: -1 },
  rating: { 'rating.average': -1 },
  newest: { createdAt: -1 },
  featured: { isFeatured: -1, soldCount: -1 }
};

export const listProducts = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(48, Math.max(1, Number(req.query.limit || 24)));
  const query = buildProductQuery(req.query);
  if (req.query.category && !/^[0-9a-fA-F]{24}$/.test(req.query.category)) {
    const category = await Category.findOne({ slug: req.query.category });
    if (category) query.category = category._id;
  }
  const [items, total] = await Promise.all([
    Product.find(query)
      .populate('category seller')
      .sort(sortMap[req.query.sort] || sortMap.featured)
      .skip((page - 1) * limit)
      .limit(limit),
    Product.countDocuments(query)
  ]);
  sendSuccess(res, { products: serializeProducts(items), total, page, pages: Math.ceil(total / limit) });
});

export const getProduct = asyncHandler(async (req, res) => {
  const query = /^[0-9a-fA-F]{24}$/.test(req.params.id) ? { _id: req.params.id } : { slug: req.params.id };
  const product = await Product.findOneAndUpdate(query, { $inc: { viewCount: 1 } }, { new: true }).populate('category seller');
  if (!product) throw new ApiError(404, 'Product not found');
  sendSuccess(res, { product: serializeProduct(product) });
});

export const relatedProducts = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category seller');
  if (!product) throw new ApiError(404, 'Product not found');
  const products = await getRelatedProducts(product);
  sendSuccess(res, { products: serializeProducts(products) });
});

export const boughtTogether = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  const products = await getFrequentlyBoughtTogether(product);
  sendSuccess(res, { products: serializeProducts(products) });
});

export const createProduct = asyncHandler(async (req, res) => {
  const payload = {
    ...req.body,
    seller: req.user._id,
    images: (req.body.images || []).map((image) => (typeof image === 'string' ? { url: image } : image)),
    isApproved: req.user.role === 'admin',
    status: req.body.status || 'draft'
  };
  const product = await Product.create(payload);
  sendSuccess(res, { product: serializeProduct(await product.populate('category seller')) }, 201);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  if (req.user.role !== 'admin' && product.seller.toString() !== req.user._id.toString()) throw new ApiError(403, 'You can only update your own products');
  Object.assign(product, req.body);
  if (req.body.images) product.images = req.body.images.map((image) => (typeof image === 'string' ? { url: image } : image));
  await product.save();
  sendSuccess(res, { product: serializeProduct(await product.populate('category seller')) });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  if (req.user.role !== 'admin' && product.seller.toString() !== req.user._id.toString()) throw new ApiError(403, 'You can only delete your own products');
  product.status = 'archived';
  await product.save();
  sendSuccess(res, { message: 'Product archived' });
});

export const updateStock = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, { stock: req.body.stock }, { new: true, runValidators: true }).populate('category seller');
  if (!product) throw new ApiError(404, 'Product not found');
  sendSuccess(res, { product: serializeProduct(product) });
});
