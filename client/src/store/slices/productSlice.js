import { createSlice } from '@reduxjs/toolkit';
import { products } from '../../data/mockData.js';

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: products,
    filters: {
      category: '',
      brand: [],
      minPrice: 0,
      maxPrice: 100000,
      rating: 0,
      prime: false,
      sort: 'featured',
      query: ''
    }
  },
  reducers: {
    setProducts(state, action) {
      state.items = action.payload;
    },
    setFilter(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters(state) {
      state.filters = productSlice.getInitialState().filters;
    }
  }
});

export const { setProducts, setFilter, clearFilters } = productSlice.actions;
export default productSlice.reducer;
