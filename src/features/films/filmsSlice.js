// This file handles films (CRUD 1)
import { createSlice } from '@reduxjs/toolkit';

const film = (id, img, title, category, price, times) => ({ id, img, title, category, price, times });

// Initial films
const initialState = [
  film(1, 'orbite', 'La Dernière Orbite', 'Science-fiction', 45, ['14:00', '18:00', '21:30']),
  film(2, 'tetouan', 'Les Toits de Tétouan', 'Drame', 35, ['16:00', '20:00']),
  film(3, 'port', 'Minuit au port', 'Thriller', 40, ['20:45', '23:00']),
  film(4, 'phare', 'Le Petit Phare', 'Animation', 30, ['10:00', '15:00']),
  film(5, 'essaouira', 'L’Été à Essaouira', 'Comédie', 35, ['11:00', '17:30']),
  film(6, 'casablanca', 'Nuit blanche à Casablanca', 'Policier', 45, ['19:00', '21:45']),
  film(7, 'caravane', 'La Caravane de sel', 'Aventure', 40, ['14:30', '18:30']),
  film(8, 'jardin', 'Le Jardin de ma mère', 'Drame', 35, ['16:00', '20:15']),
];

const filmsSlice = createSlice({
  name: 'films',
  initialState,
  reducers: {
    // Add a film
    addFilm: (state, action) => { state.push({ ...action.payload, id: Date.now() }); },
    // Update a film
    updateFilm: (state, action) =>
      state.map((f) => (f.id === action.payload.id ? { ...f, ...action.payload } : f)),
    // Delete a film
    deleteFilm: (state, action) => state.filter((f) => f.id !== action.payload),
  },
});

export const { addFilm, updateFilm, deleteFilm } = filmsSlice.actions;
export default filmsSlice.reducer;
