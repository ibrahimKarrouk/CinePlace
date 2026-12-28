import { configureStore } from '@reduxjs/toolkit';
import bookings, { reserve, admit, refund } from './bookingsSlice';
import auth, { login, ADMIN_EMAIL } from '../auth/authSlice';
import films from '../films/filmsSlice';
import { HOUR, amount, deadline, refundable, starts, available, ROWS, COLS } from '../../utils/tickets';
import { nextDates } from '../../utils/dates';

const client = 'client1@cine.ma';
const seats = ROWS.flatMap(row => COLS.map(col => row + col));
let store, request;
beforeEach(() => {
  jest.spyOn(Date, 'now').mockReturnValue(new Date().getTime());
  store = configureStore({ reducer: { bookings, auth, films } });
  store.dispatch(login(client));
  request = { ref: 'CP-DEMO', filmId: 1, time: '21:30', date: nextDates()[3], name: 'Lina', seats: ['B2'], price: 45 };
});
afterEach(() => jest.restoreAllMocks());

test.each([[96, 48], [24, 2], [23, 2], [1, 1], [25, 25]])('purchase %i hours before screening allows %i hours', (ahead, window) => {
  const purchasedAt = starts(request) - ahead * HOUR;
  const b = { ...request, purchasedAt };
  const cutoff = purchasedAt + window * HOUR;
  expect(deadline(b)).toBe(cutoff);
  expect(refundable(b, cutoff - 1)).toBe(true);
  expect(refundable(b, cutoff)).toBe(false);
});

test('legacy reference retains purchase date', () => {
  const bought = starts(request) - 20 * HOUR;
  expect(deadline({ ...request, ref: 'CP-' + bought.toString(36) })).toBe(bought + 2 * HOUR);
});

test('VIP surcharge per front seat and no unpaid upgrades', () => {
  expect(amount(['A1', 'A8', 'B1'], 45)).toBe(165);
  expect(store.dispatch(reserve({ ...request, seats: ['A1'] }))).toBeTruthy();
  expect(store.dispatch(reserve(request))).toBe('');
  expect(store.dispatch(reserve({ ...request, seats: ['A1'], price: 60 }, request.ref))).toBeTruthy();
});

test('refund invalidates QR and releases seats', () => {
  store.dispatch(reserve(request));
  expect(store.dispatch(reserve({ ...request, ref: 'CP-2' }))).toBeTruthy();
  expect(store.dispatch(refund(request.ref))).toBe(true);
  expect(available(store.getState().bookings, request)).toEqual({});
  expect(store.dispatch(refund(request.ref))).toBe(false);
  store.dispatch(login(ADMIN_EMAIL));
  expect(store.dispatch(admit(request.ref))).toBeTruthy();
});

test('only an admin with matching CIN can admit once, then refund is blocked', () => {
  store.dispatch(reserve({ ...request, cin: 'proof' }));
  expect(store.dispatch(admit(request.ref, 'proof'))).toBeTruthy();
  store.dispatch(login(ADMIN_EMAIL));
  expect(store.dispatch(admit(request.ref, 'wrong'))).toBeTruthy();
  expect(store.dispatch(admit(request.ref, 'proof'))).toBe('');
  expect(store.dispatch(admit(request.ref, 'proof'))).toBeTruthy();
  store.dispatch(login(client));
  expect(store.dispatch(refund(request.ref))).toBe(false);
});

test('exchanges keep the original deadline and fail after it', () => {
  store.dispatch(reserve(request));
  const until = store.getState().bookings[0].refundUntil;
  Date.now.mockReturnValue(until - 1);
  const move = { ...request, date: nextDates()[4] };
  expect(store.dispatch(reserve(move, request.ref))).toBe('');
  expect(store.getState().bookings[0].refundUntil).toBe(until);
  Date.now.mockReturnValue(until);
  expect(store.dispatch(reserve(request, request.ref))).toBeTruthy();
  expect(store.dispatch(refund(request.ref))).toBe(false);
});

test('only same-day counter sales can consume the final five seats', () => {
  const date = nextDates()[0];
  Date.now.mockReturnValue(Date.parse(date + 'T08:00'));
  const group = seats.slice(0, 44);
  const order = { ...request, seats: group, price: amount(group, 45) };
  expect(store.dispatch(reserve({ ...order, date }))).toBeTruthy();
  const online = group.slice(0, 43);
  expect(store.dispatch(reserve({ ...order, seats: online, price: amount(online, 45) }))).toBe('');
  store.dispatch(login(ADMIN_EMAIL));
  expect(store.dispatch(reserve({ ...request, ref: 'CP-LAST', seats: ['F8'] }))).toBeTruthy();
  expect(store.dispatch(reserve({ ...order, date, ref: 'CP-COUNTER' }))).toBe('');
});
