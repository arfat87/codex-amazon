import Address from '../models/Address.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getProfile = asyncHandler(async (req, res) => {
  const user = await req.user.populate('addresses');
  const profile = user.toObject();
  delete profile.password;
  sendSuccess(res, { user: profile });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const allowed = ['name', 'phone', 'avatar'];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) req.user[field] = req.body[field];
  });
  await req.user.save();
  sendSuccess(res, { user: req.user });
});

export const listAddresses = asyncHandler(async (req, res) => {
  const addresses = await Address.find({ user: req.user._id }).sort({ isDefault: -1, createdAt: -1 });
  sendSuccess(res, { addresses });
});

export const addAddress = asyncHandler(async (req, res) => {
  const address = await Address.create({ ...req.body, user: req.user._id });
  req.user.addresses.addToSet(address._id);
  await req.user.save();
  sendSuccess(res, { address }, 201);
});

export const updateAddress = asyncHandler(async (req, res) => {
  const address = await Address.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true, runValidators: true });
  if (!address) throw new ApiError(404, 'Address not found');
  sendSuccess(res, { address });
});

export const deleteAddress = asyncHandler(async (req, res) => {
  const address = await Address.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!address) throw new ApiError(404, 'Address not found');
  req.user.addresses.pull(address._id);
  await req.user.save();
  sendSuccess(res, { message: 'Address deleted' });
});

export const paymentMethods = asyncHandler(async (req, res) => {
  sendSuccess(res, { paymentMethods: req.user.savedPaymentMethods });
});

export const deletePaymentMethod = asyncHandler(async (req, res) => {
  req.user.savedPaymentMethods = req.user.savedPaymentMethods.filter((id) => id !== req.params.id);
  await req.user.save();
  sendSuccess(res, { paymentMethods: req.user.savedPaymentMethods });
});
