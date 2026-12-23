// الملف المسؤول عن Redux store وحفظ البيانات في المتصفح
import { configureStore, createAction, combineReducers } from '@reduxjs/toolkit';
import auth from '../features/auth/authSlice';
import films from '../features/films/filmsSlice';
import categories from '../features/categories/categoriesSlice';
import bookings from '../features/bookings/bookingsSlice';

const KEY = 'cineplace';
const SESSION = 'cineplace-user';
const sync = createAction('sync');

// قراءة البيانات المحفوظة
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (!data) return undefined;
    return { ...data, auth: { users: data.users, current: sessionStorage.getItem(SESSION) } };
  } catch {
    return undefined;
  }
}

const appReducer = combineReducers({ auth, films, categories, bookings });

// تحديث البيانات عندما تتغير من نافذة أخرى (حساب ثاني مثلاً)
function rootReducer(state, action) {
  if (sync.match(action)) {
    const data = action.payload;
    return { ...data, auth: { users: data.auth.users, current: state.auth.current } };
  }
  return appReducer(state, action);
}

export const store = configureStore({ reducer: rootReducer, preloadedState: load() });

// الحفظ بعد كل تغيير
store.subscribe(() => {
  const { auth, films, categories, bookings } = store.getState();
  localStorage.setItem(KEY, JSON.stringify({ users: auth.users, films, categories, bookings }));
  if (auth.current) sessionStorage.setItem(SESSION, auth.current);
  else sessionStorage.removeItem(SESSION);
});

window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return;
  const data = load();
  if (data) store.dispatch(sync(data));
});
