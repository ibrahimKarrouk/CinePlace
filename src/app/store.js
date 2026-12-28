// This file handles the Redux store and saving data in the browser
import { configureStore, createAction, combineReducers } from '@reduxjs/toolkit';
import auth from '../features/auth/authSlice';
import films from '../features/films/filmsSlice';
import categories from '../features/categories/categoriesSlice';
import bookings from '../features/bookings/bookingsSlice';

const KEY = 'cineplace-v2';
const SESSION = 'cineplace-user';
const sync = createAction('sync');

// Read the saved data
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (!data) return undefined;
    return { films: data.films, categories: data.categories, bookings: data.bookings, auth: { users: data.users, current: sessionStorage.getItem(SESSION) } };
  } catch {
    return undefined;
  }
}

const appReducer = combineReducers({ auth, films, categories, bookings });

// Refresh data when it changes in another tab (for example a second account)
function rootReducer(state, action) {
  if (sync.match(action)) {
    const data = action.payload;
    return { ...data, auth: { users: data.auth.users, current: state.auth.current } };
  }
  return appReducer(state, action);
}

export const store = configureStore({ reducer: rootReducer, preloadedState: load() });

// Save after every change
store.subscribe(() => {
  const { auth, films, categories, bookings } = store.getState();
  try {
    localStorage.setItem(KEY, JSON.stringify({ users: auth.users, films, categories, bookings }));
  } catch {
    alert('Mémoire du navigateur pleine : les derniers changements ne sont pas sauvegardés.');
  }
  if (auth.current) sessionStorage.setItem(SESSION, auth.current);
  else sessionStorage.removeItem(SESSION);
});

window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return;
  const data = load();
  if (data) store.dispatch(sync(data));
});
