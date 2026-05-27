import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Wishlist from '../models/Wishlist.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { clearAuthCookies, generateAccessToken, generateRefreshToken, setAuthCookies } from '../utils/generateToken.js';
import { sendEmail, sendPasswordResetEmail } from '../services/email.service.js';

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  phone: user.phone,
  avatar: user.avatar,
  isEmailVerified: user.isEmailVerified,
  primeExpiry: user.primeExpiry
});

const issueTokens = (res, user) => {
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  setAuthCookies(res, accessToken, refreshToken);
  return { accessToken, refreshToken };
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;
  const exists = await User.findOne({ email });
  if (exists) throw new ApiError(409, 'An account with this email already exists');

  const user = await User.create({ name, email, password, phone });
  const wishlist = await Wishlist.create({ user: user._id, name: 'Shopping List' });
  user.wishlistIds = [wishlist._id];
  const verifyToken = user.createEmailVerificationToken();
  await user.save();

  const verifyUrl = `${process.env.CLIENT_URL || 'http://localhost:3000'}/verify-email?token=${verifyToken}`;
  await sendEmail({ to: user.email, subject: 'Verify your Amazon Clone email', text: `Verify your email: ${verifyUrl}` });
  issueTokens(res, user);
  sendSuccess(res, { user: publicUser(user) }, 201);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) throw new ApiError(401, 'Invalid email or password');
  if (user.isBanned) throw new ApiError(403, 'This account has been restricted');
  issueTokens(res, user);
  sendSuccess(res, { user: publicUser(user) });
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookies(res);
  sendSuccess(res, { message: 'Logged out' });
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken || req.body.refreshToken;
  if (!token) throw new ApiError(401, 'Refresh token missing');
  const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET || 'development_refresh_secret');
  const user = await User.findById(decoded.id);
  if (!user || user.tokenVersion !== decoded.tokenVersion) throw new ApiError(401, 'Invalid refresh token');
  issueTokens(res, user);
  sendSuccess(res, { user: publicUser(user) });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (user) {
    const token = user.createResetToken();
    await user.save();
    const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:3000'}/reset-password?token=${token}`;
    await sendPasswordResetEmail(user, resetUrl);
  }
  sendSuccess(res, { message: 'If the account exists, a password reset email has been sent' });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const hashed = crypto.createHash('sha256').update(req.body.token).digest('hex');
  const user = await User.findOne({ passwordResetToken: hashed, passwordResetExpires: { $gt: Date.now() } }).select('+password');
  if (!user) throw new ApiError(400, 'Password reset token is invalid or expired');
  user.password = req.body.password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  user.tokenVersion += 1;
  await user.save();
  issueTokens(res, user);
  sendSuccess(res, { user: publicUser(user) });
});

export const verifyEmail = asyncHandler(async (req, res) => {
  const hashed = crypto.createHash('sha256').update(req.body.token).digest('hex');
  const user = await User.findOne({ emailVerificationToken: hashed, emailVerificationExpires: { $gt: Date.now() } });
  if (!user) throw new ApiError(400, 'Email verification token is invalid or expired');
  user.isEmailVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpires = undefined;
  await user.save();
  sendSuccess(res, { user: publicUser(user) });
});

export const me = asyncHandler(async (req, res) => {
  sendSuccess(res, { user: publicUser(req.user) });
});
