import Wishlist from '../models/Wishlist.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listWishlists = asyncHandler(async (req, res) => {
  const wishlists = await Wishlist.find({ user: req.user._id }).populate('products.product');
  sendSuccess(res, { wishlists });
});

export const createWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.create({ user: req.user._id, name: req.body.name, privacy: req.body.privacy || 'private' });
  req.user.wishlistIds.addToSet(wishlist._id);
  await req.user.save();
  sendSuccess(res, { wishlist }, 201);
});

export const addToWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.findOne({ _id: req.params.id, user: req.user._id });
  if (!wishlist) throw new ApiError(404, 'Wishlist not found');
  if (!wishlist.products.some((entry) => entry.product.toString() === req.body.productId)) {
    wishlist.products.push({ product: req.body.productId, priority: req.body.priority || 'medium' });
    await wishlist.save();
  }
  sendSuccess(res, { wishlist: await wishlist.populate('products.product') });
});

export const removeFromWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.findOne({ _id: req.params.id, user: req.user._id });
  if (!wishlist) throw new ApiError(404, 'Wishlist not found');
  wishlist.products = wishlist.products.filter((entry) => entry.product.toString() !== req.params.productId);
  await wishlist.save();
  sendSuccess(res, { wishlist });
});

export const updateWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true, runValidators: true });
  if (!wishlist) throw new ApiError(404, 'Wishlist not found');
  sendSuccess(res, { wishlist });
});

export const deleteWishlist = asyncHandler(async (req, res) => {
  const wishlist = await Wishlist.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!wishlist) throw new ApiError(404, 'Wishlist not found');
  req.user.wishlistIds.pull(wishlist._id);
  await req.user.save();
  sendSuccess(res, { message: 'Wishlist deleted' });
});
