import { http } from './http.js';

export const reviewApi = {
  forProduct: (productId, params) => http.get(`/reviews/product/${productId}`, { params }).then((res) => res.data),
  create: (payload) => http.post('/reviews', payload).then((res) => res.data),
  update: (id, payload) => http.put(`/reviews/${id}`, payload).then((res) => res.data),
  remove: (id) => http.delete(`/reviews/${id}`).then((res) => res.data),
  summary: (productId) => http.get(`/reviews/summary/${productId}`).then((res) => res.data)
};
