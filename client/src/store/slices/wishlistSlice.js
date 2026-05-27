import { createSlice } from '@reduxjs/toolkit';

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    lists: [{ id: 'default', name: 'Shopping List', privacy: 'private', productIds: [] }]
  },
  reducers: {
    addToWishlist(state, action) {
      const list = state.lists.find((item) => item.id === (action.payload.listId || 'default'));
      if (list && !list.productIds.includes(action.payload.productId)) list.productIds.push(action.payload.productId);
    },
    removeFromWishlist(state, action) {
      const list = state.lists.find((item) => item.id === (action.payload.listId || 'default'));
      if (list) list.productIds = list.productIds.filter((id) => id !== action.payload.productId);
    },
    createList(state, action) {
      state.lists.push({ id: crypto.randomUUID(), name: action.payload, privacy: 'private', productIds: [] });
    },
    updateList(state, action) {
      const list = state.lists.find((item) => item.id === action.payload.id);
      if (list) Object.assign(list, action.payload);
    }
  }
});

export const { addToWishlist, removeFromWishlist, createList, updateList } = wishlistSlice.actions;
export default wishlistSlice.reducer;
