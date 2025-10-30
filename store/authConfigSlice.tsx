import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  token: null,
  isAuthenticated: false,
  isVerified: false,
  is2FaEnabled: false,
};

const authConfigSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken(state, { payload }) {
      if (payload) {
        state.token = payload;
        state.isAuthenticated = true;
      }
    },
    clearToken(state) {
      state.token = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setToken, clearToken } = authConfigSlice.actions;

export default authConfigSlice.reducer;
