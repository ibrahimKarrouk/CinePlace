// This file handles bookings (CRUD 3)
import { createSlice } from '@reduxjs/toolkit';

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState: [],
  reducers: {
    // New booking
    addBooking: (state, action) => { state.unshift(action.payload); },
    // Edit a booking (seats or time)
    updateBooking: (state, action) =>
      state.map((b) => (b.ref === action.payload.ref ? action.payload : b)),
    // Cancel a booking
    deleteBooking: (state, action) => state.filter((b) => b.ref !== action.payload),
  },
});

export const { addBooking, updateBooking, deleteBooking } = bookingsSlice.actions;
export default bookingsSlice.reducer;
