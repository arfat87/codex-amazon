import Category from '../models/Category.js';
import Product from '../models/Product.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { buildProductQuery, getSearchFacets } from '../services/search.service.js';
import { serializeProducts } from './product.serializer.js';

const sortMap = {
  'price-asc': { price: 1 },
  'price-desc': { price: -1 },
  rating: { 'rating.average': -1 },
  newest: { createdAt: -1 },
  featured: { score: { $meta: 'textScore' }, soldCount: -1 }
};

export const search = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(48, Math.max(1, Number(req.query.limit || 24)));
  const query = buildProductQuery(req.query);
  if (req.query.category && !/^[0-9a-fA-F]{24}$/.test(req.query.category)) {
    const category = await Category.findOne({ slug: req.query.category });
    if (category) query.category = category._id;
  }
  const textProjection = query.$text ? { score: { $meta: 'textScore' } } : {};
  const sort =
    !query.$text && (!req.query.sort || req.query.sort === 'featured')
      ? { soldCount: -1, isFeatured: -1 }
      : sortMap[req.query.sort] || sortMap.featured;
  const [items, total, facets] = await Promise.all([
    Product.find(query, textProjection).populate('category seller').sort(sort).skip((page - 1) * limit).limit(limit),
    Product.countDocuments(query),
    getSearchFacets(query)
  ]);
  sendSuccess(res, { products: serializeProducts(items), total, page, pages: Math.ceil(total / limit), facets });
});
