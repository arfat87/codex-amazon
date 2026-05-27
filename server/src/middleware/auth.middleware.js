import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { ApiError } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const authenticate = asyncHandler(async (req, _res, next) => {
  const bearer = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.split(' ')[1] : null;
  const token = req.cookies.accessToken || bearer;
  if (!token) throw new ApiError(401, 'Authentication required');

  const decoded = jwt.verify(token, process.env.JWT_SECRET || 'development_access_secret');
  const user = await User.findById(decoded.id).select('+password');
  if (!user || user.isBanned) throw new ApiError(401, 'Invalid or blocked user');
  req.user = user;
  next();
});
