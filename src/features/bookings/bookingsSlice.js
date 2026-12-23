// الملف المسؤول عن الحجوزات (CRUD رقم 3)
import { createSlice } from '@reduxjs/toolkit';

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState: [],
  reducers: {
    // حجز جديد
    addBooking: (state, action) => { state.unshift(action.payload); },
    // تعديل حجز (المقاعد أو التوقيت)
    updateBooking: (state, action) =>
      state.map((b) => (b.ref === action.payload.ref ? action.payload : b)),
    // إلغاء حجز
    deleteBooking: (state, action) => state.filter((b) => b.ref !== action.payload),
  },
});

export const { addBooking, updateBooking, deleteBooking } = bookingsSlice.actions;
export default bookingsSlice.reducer;
