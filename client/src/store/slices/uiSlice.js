import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    megaMenuOpen: false,
    addressModalOpen: false,
    gridMode: 'grid'
  },
  reducers: {
    setMegaMenuOpen(state, action) {
      state.megaMenuOpen = action.payload;
    },
    setAddressModalOpen(state, action) {
      state.addressModalOpen = action.payload;
    },
    setGridMode(state, action) {
      state.gridMode = action.payload;
    }
  }
});

export const { setMegaMenuOpen, setAddressModalOpen, setGridMode } = uiSlice.actions;
export default uiSlice.reducer;
