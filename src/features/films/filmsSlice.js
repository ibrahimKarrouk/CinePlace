// This file handles films (CRUD 1)
import { createSlice } from '@reduxjs/toolkit';
import { assignHalls, keepsAssignments } from '../../utils/halls';

const film = (id, img, title, category, price, times, days = [0, 1, 2, 3, 4, 5, 6]) =>
  ({ id, img, title, category, price, times, days });

const initialState = assignHalls([
  film(1, 'orbite', 'La Dernière Orbite', 'Science-fiction', 45, ['14:00', '18:00', '21:30']),
  film(2, 'tetouan', 'Les Toits de Tétouan', 'Drame', 35, ['16:00', '20:00'], [1, 3, 5]),
  film(3, 'port', 'Minuit au port', 'Thriller', 40, ['20:45', '23:00']),
  film(4, 'phare', 'Le Petit Phare', 'Animation', 30, ['10:00', '15:00'], [0, 3, 6]),
  film(5, 'essaouira', 'L’Été à Essaouira', 'Comédie', 35, ['11:00', '17:30'], [2, 4, 6]),
  film(6, 'casablanca', 'Nuit blanche à Casablanca', 'Policier', 45, ['19:00', '21:45']),
  film(7, 'caravane', 'La Caravane de sel', 'Aventure', 40, ['14:30', '18:30'], [0, 5, 6]),
  film(8, 'jardin', 'Le Jardin de ma mère', 'Drame', 35, ['16:00', '20:15'], [1, 2, 4]),
]).films;

const filmsSlice = createSlice({
  name: 'films',
  initialState,
  reducers: {
    addFilm: (state, action) => {
      const current = assignHalls(state).films;
      const next = assignHalls([...current, { ...action.payload, id: Date.now() }]);
      return next.conflicts.length || !keepsAssignments(current, next.films) ? state : next.films;
    },
    updateFilm: (state, action) => {
      const current = assignHalls(state).films;
      const next = assignHalls(current.map((f) => f.id === action.payload.id ? { ...f, ...action.payload } : f));
      return next.conflicts.length || !keepsAssignments(current, next.films) ? state : next.films;
    },
    deleteFilm: (state, action) => assignHalls(state).films.filter((f) => f.id !== action.payload),
  },
});

export const { addFilm, updateFilm, deleteFilm } = filmsSlice.actions;
export default filmsSlice.reducer;
