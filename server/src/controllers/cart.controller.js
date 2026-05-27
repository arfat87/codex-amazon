import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) cart = await Cart.create({ user: userId, items: [] });
  return cart;
};

const populatedCart = (id) => Cart.findById(id).populate({ path: 'items.product', populate: 'category seller' });

export const getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  sendSuccess(res, { cart: await populatedCart(cart._id) });
});

export const addItem = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.body.productId);
  if (!product) throw new ApiError(404, 'Product not found');
  if (product.stock < Number(req.body.quantity || 1)) throw new ApiError(409, 'Not enough stock available');
  const cart = await getOrCreateCart(req.user._id);
  const existing = cart.items.find((item) => item.product.toString() === req.body.productId && item.variantId === req.body.variantId);
  if (existing) existing.quantity += Number(req.body.quantity || 1);
  else cart.items.push({ product: product._id, quantity: Number(req.body.quantity || 1), variantId: req.body.variantId });
  await cart.save();
  sendSuccess(res, { cart: await populatedCart(cart._id) });
});

export const updateItem = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  const item = cart.items.id(req.body.itemId);
  if (!item) throw new ApiError(404, 'Cart item not found');
  item.quantity = Math.max(1, Number(req.body.quantity || 1));
  await cart.save();
  sendSuccess(res, { cart: await populatedCart(cart._id) });
});

export const removeItem = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items.pull(req.params.itemId);
  await cart.save();
  sendSuccess(res, { cart: await populatedCart(cart._id) });
});

export const clearCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = [];
  await cart.save();
  sendSuccess(res, { cart });
});

export const saveForLater = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  const item = cart.items.id(req.params.itemId);
  if (!item) throw new ApiError(404, 'Cart item not found');
  item.savedForLater = true;
  await cart.save();
  sendSuccess(res, { cart: await populatedCart(cart._id) });
});

export const moveToCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  const item = cart.items.id(req.params.itemId);
  if (!item) throw new ApiError(404, 'Cart item not found');
  item.savedForLater = false;
  await cart.save();
  sendSuccess(res, { cart: await populatedCart(cart._id) });
});
