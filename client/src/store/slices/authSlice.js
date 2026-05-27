import { createSlice } from '@reduxjs/toolkit';

const savedUser = JSON.parse(localStorage.getItem('amazonCloneUser') || 'null');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: savedUser,
    status: 'idle'
  },
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
      if (action.payload) localStorage.setItem('amazonCloneUser', JSON.stringify(action.payload));
      else localStorage.removeItem('amazonCloneUser');
    },
    setAuthStatus(state, action) {
      state.status = action.payload;
    },
    logout(state) {
      state.user = null;
      localStorage.removeItem('amazonCloneUser');
    }
  }
});

export const { setUser, setAuthStatus, logout } = authSlice.actions;
export default authSlice.reducer;
