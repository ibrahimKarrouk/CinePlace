// This file handles authentication: login, register, logout
import { createSlice } from '@reduxjs/toolkit';

export const ADMIN_EMAIL = 'admin@cine.ma';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    // Demo accounts: email and password
    users: { 'client1@cine.ma': '1111', 'client2@cine.ma': '2222', [ADMIN_EMAIL]: 'admin123' },
    current: null, // the currently logged in user
  },
  reducers: {
    // Login
    login: (state, action) => { state.current = action.payload; },
    // Logout
    logout: (state) => { state.current = null; },
    // Create a new account
    register: (state, action) => { state.users[action.payload.email] = action.payload.password; },
  },
});

export const { login, logout, register } = authSlice.actions;
export default authSlice.reducer;
