// This file handles film categories (CRUD 2)
import { createSlice } from '@reduxjs/toolkit';

const names = ['Science-fiction', 'Drame', 'Thriller', 'Animation', 'Comédie', 'Policier', 'Aventure'];

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: names,
  reducers: {
    // Add a category
    addCategory: (state, action) => { state.push(action.payload); },
    // Rename a category
    renameCategory: (state, action) =>
      state.map((c) => (c === action.payload.oldName ? action.payload.newName : c)),
    // Delete a category
    deleteCategory: (state, action) => state.filter((c) => c !== action.payload),
  },
});

export const { addCategory, renameCategory, deleteCategory } = categoriesSlice.actions;
export default categoriesSlice.reducer;
