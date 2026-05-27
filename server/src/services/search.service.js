import Product from '../models/Product.js';

export const buildProductQuery = ({ search, q, category, brand, minPrice, maxPrice, rating, discount, prime }) => {
  const query = { status: 'active', isApproved: true };
  const text = search || q;
  if (text) query.$text = { $search: text };
  if (category) query.category = category;
  if (brand) query.brand = Array.isArray(brand) ? { $in: brand } : brand;
  if (minPrice || maxPrice) query.price = { ...(minPrice ? { $gte: Number(minPrice) } : {}), ...(maxPrice ? { $lte: Number(maxPrice) } : {}) };
  if (rating) query['rating.average'] = { $gte: Number(rating) };
  if (discount) query.discount = { $gte: Number(discount) };
  if (prime === 'true' || prime === true) query.isPrime = true;
  return query;
};

export const getSearchFacets = async (baseQuery) => {
  const [facets] = await Product.aggregate([
    { $match: baseQuery },
    {
      $facet: {
        brands: [{ $group: { _id: '$brand', count: { $sum: 1 } } }, { $sort: { count: -1 } }],
        priceRange: [{ $group: { _id: null, min: { $min: '$price' }, max: { $max: '$price' } } }],
        ratings: [{ $bucket: { groupBy: '$rating.average', boundaries: [0, 2, 3, 4, 5.1], default: 'unrated', output: { count: { $sum: 1 } } } }]
      }
    }
  ]);
  return {
    brands: facets.brands.map((item) => ({ name: item._id, count: item.count })),
    priceRange: facets.priceRange[0] || { min: 0, max: 0 },
    ratings: facets.ratings
  };
};
