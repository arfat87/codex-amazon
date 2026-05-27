import { ApiError } from '../utils/apiResponse.js';

export const notFound = (req, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

export const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || (err.name === 'ValidationError' ? 400 : 500);
  const message = err.message || 'Internal server error';
  if (process.env.NODE_ENV !== 'test') console.error(message);
  res.status(statusCode).json({
    success: false,
    message,
    details: err.details || err.errors || undefined
  });
};
