import { createSlice } from '@reduxjs/toolkit';

const loadCart = () => JSON.parse(localStorage.getItem('amazonCloneCart') || '[]');
const persistCart = (items) => localStorage.setItem('amazonCloneCart', JSON.stringify(items));

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: loadCart(),
    saveForLater: []
  },
  reducers: {
    addToCart(state, action) {
      const product = action.payload.product || action.payload;
      const quantity = action.payload.quantity || 1;
      const existing = state.items.find((item) => item.product.id === product.id);
      if (existing) existing.quantity += quantity;
      else state.items.push({ id: `${product.id}-${Date.now()}`, product, quantity, selected: true });
      persistCart(state.items);
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find((entry) => entry.id === id);
      if (item) item.quantity = Math.max(1, quantity);
      persistCart(state.items);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      persistCart(state.items);
    },
    toggleSelected(state, action) {
      const item = state.items.find((entry) => entry.id === action.payload);
      if (item) item.selected = !item.selected;
      persistCart(state.items);
    },
    moveToSaveForLater(state, action) {
      const item = state.items.find((entry) => entry.id === action.payload);
      if (item) {
        state.saveForLater.push(item);
        state.items = state.items.filter((entry) => entry.id !== action.payload);
      }
      persistCart(state.items);
    },
    clearCart(state) {
      state.items = [];
      persistCart([]);
    }
  }
});

export const selectCartCount = (state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartSubtotal = (state) =>
  state.cart.items.filter((item) => item.selected).reduce((sum, item) => sum + item.product.price * item.quantity, 0);

export const { addToCart, updateQuantity, removeFromCart, toggleSelected, moveToSaveForLater, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
