import { createSlice } from '@reduxjs/toolkit';
import { orderSamples } from '../../data/mockData.js';

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    items: orderSamples,
    currentOrder: null
  },
  reducers: {
    setOrders(state, action) {
      state.items = action.payload;
    },
    setCurrentOrder(state, action) {
      state.currentOrder = action.payload;
    },
    addOrder(state, action) {
      state.items.unshift(action.payload);
      state.currentOrder = action.payload;
    }
  }
});

export const { setOrders, setCurrentOrder, addOrder } = orderSlice.actions;
export default orderSlice.reducer;
