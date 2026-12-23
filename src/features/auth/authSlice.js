// الملف المسؤول عن المصادقة: الدخول، التسجيل، الخروج
import { createSlice } from '@reduxjs/toolkit';

export const ADMIN_EMAIL = 'admin@cine.ma';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    // الحسابات التجريبية: البريد وكلمة السر
    users: { 'client1@cine.ma': '1111', 'client2@cine.ma': '2222', [ADMIN_EMAIL]: 'admin123' },
    current: null, // المستخدم المتصل حالياً
  },
  reducers: {
    // تسجيل الدخول
    login: (state, action) => { state.current = action.payload; },
    // تسجيل الخروج
    logout: (state) => { state.current = null; },
    // إنشاء حساب جديد
    register: (state, action) => { state.users[action.payload.email] = action.payload.password; },
  },
});

export const { login, logout, register } = authSlice.actions;
export default authSlice.reducer;
