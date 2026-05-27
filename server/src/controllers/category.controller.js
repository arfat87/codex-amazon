import Category from '../models/Category.js';
import Product from '../models/Product.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { serializeProducts } from './product.serializer.js';

export const listCategories = asyncHandler(async (_req, res) => {
  const categories = await Category.find({ isActive: true }).populate('parent').sort({ name: 1 });
  sendSuccess(res, { categories });
});

export const categoryWithProducts = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ slug: req.params.slug });
  if (!category) throw new ApiError(404, 'Category not found');
  const products = await Product.find({ category: category._id, status: 'active', isApproved: true }).populate('category seller');
  sendSuccess(res, { category, products: serializeProducts(products) });
});

export const createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create(req.body);
  sendSuccess(res, { category }, 201);
});

export const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!category) throw new ApiError(404, 'Category not found');
  sendSuccess(res, { category });
});

export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!category) throw new ApiError(404, 'Category not found');
  sendSuccess(res, { message: 'Category deactivated' });
});
