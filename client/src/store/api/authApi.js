import { http } from './http.js';

export const authApi = {
  register: (payload) => http.post('/auth/register', payload).then((res) => res.data),
  login: (payload) => http.post('/auth/login', payload).then((res) => res.data),
  logout: () => http.post('/auth/logout').then((res) => res.data),
  me: () => http.get('/auth/me').then((res) => res.data),
  forgotPassword: (payload) => http.post('/auth/forgot-password', payload).then((res) => res.data),
  resetPassword: (payload) => http.post('/auth/reset-password', payload).then((res) => res.data)
};
