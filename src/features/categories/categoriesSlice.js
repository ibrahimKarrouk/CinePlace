// الملف المسؤول عن فئات الأفلام (CRUD رقم 2)
import { createSlice } from '@reduxjs/toolkit';

const names = ['Science-fiction', 'Drame', 'Thriller', 'Animation', 'Comédie', 'Policier', 'Aventure'];

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: names,
  reducers: {
    // إضافة فئة
    addCategory: (state, action) => { state.push(action.payload); },
    // تعديل اسم فئة
    renameCategory: (state, action) =>
      state.map((c) => (c === action.payload.oldName ? action.payload.newName : c)),
    // حذف فئة
    deleteCategory: (state, action) => state.filter((c) => c !== action.payload),
  },
});

export const { addCategory, renameCategory, deleteCategory } = categoriesSlice.actions;
export default categoriesSlice.reducer;
