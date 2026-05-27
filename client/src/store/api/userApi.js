import { http } from './http.js';

export const userApi = {
  profile: () => http.get('/users/profile').then((res) => res.data),
  updateProfile: (payload) => http.put('/users/profile', payload).then((res) => res.data),
  addresses: () => http.get('/users/addresses').then((res) => res.data),
  addAddress: (payload) => http.post('/users/addresses', payload).then((res) => res.data),
  updateAddress: (id, payload) => http.put(`/users/addresses/${id}`, payload).then((res) => res.data),
  deleteAddress: (id) => http.delete(`/users/addresses/${id}`).then((res) => res.data),
  paymentMethods: () => http.get('/users/payment-methods').then((res) => res.data)
};
