import { http } from './http.js';
import { orderSamples } from '../../data/mockData.js';

export const orderApi = {
  list: async () => {
    try {
      return (await http.get('/orders')).data;
    } catch {
      return { orders: orderSamples };
    }
  },
  detail: async (id) => {
    try {
      return (await http.get(`/orders/${id}`)).data;
    } catch {
      return { order: orderSamples.find((order) => order.id === id) || orderSamples[0] };
    }
  },
  create: (payload) => http.post('/orders', payload).then((res) => res.data),
  cancel: (id, reason) => http.patch(`/orders/${id}/cancel`, { reason }).then((res) => res.data),
  track: (id) => http.get(`/orders/${id}/track`).then((res) => res.data)
};
