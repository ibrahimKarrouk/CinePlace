import { createSlice } from '@reduxjs/toolkit';
import { ADMIN_EMAIL } from '../auth/authSlice';
import { active, amount, available, deadline, limit, refundable, starts } from '../../utils/tickets';
import { nextDates } from '../../utils/dates';
import { endTimeFor, hallFor } from '../../utils/halls';

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState: [],
  reducers: {
    save(state, { payload }) {
      const index = state.findIndex(b => b.ref === payload.ref);
      if (index < 0) state.unshift(payload);
      else state[index] = payload;
    },
  },
});

const { save } = bookingsSlice.actions;
export default bookingsSlice.reducer;

// Re-check the current session and price after the payment dialog closes.
export const reserve = (request, editRef) => (dispatch, getState) => {
  const { bookings, auth, films } = getState();
  const { filmId, date, time, seats, name, ref, price } = request;
  const now = Date.now();
  const user = auth.current;
  const counter = user === ADMIN_EMAIL;
  const old = bookings.find(b => b.ref === editRef);
  const film = films.find(f => f.id === filmId);
  const hall = hallFor(films, filmId, date, time);
  const days = nextDates();
  if (!user || !name?.trim() || !film || !hall || !days.includes(date) || !(starts(request) > now))
    return 'Séance indisponible. Vérifiez la date et le nom.';
  if (editRef && (!old || old.user !== user || old.filmId !== filmId || !refundable(old, now) || old.ref !== ref))
    return 'Ce billet ne peut plus être modifié.';
  if (!old && bookings.some(b => b.ref === ref)) return 'Référence déjà utilisée.';
  const taken = available(bookings, request, old);
  if (!seats.length || seats.length !== new Set(seats).size || seats.some(s => !/^[A-F][1-8]$/.test(s) || taken[s]))
    return 'Sélection indisponible. Choisissez de nouveau vos places.';
  if (seats.length > limit(taken, counter && date === days[0]))
    return 'Les cinq dernières places sont réservées au guichet le jour de la séance.';
  if (amount(seats, film.price) !== price || (old && old.price !== price))
    return 'Le tarif a changé. Les échanges doivent conserver le même montant.';
  const booking = {
    ref, user, name: name.trim(), filmId, title: film.title, date, time, hall, seats, price,
    counter, endTime: endTimeFor(film, time), cin: old ? old.cin : request.cin,
    purchasedAt: old ? old.purchasedAt ?? parseInt(old.ref.slice(3), 36) : now,
    refundUntil: old ? deadline(old) : undefined,
  };
  booking.refundUntil = deadline(booking);
  dispatch(save(booking));
  return '';
};

export const refund = ref => (dispatch, getState) => {
  const { auth, bookings } = getState();
  const ticket = bookings.find(b => b.ref === ref);
  const now = Date.now();
  if (!ticket || ticket.user !== auth.current || !refundable(ticket, now)) return false;
  dispatch(save({ ...ticket, refundedAt: now }));
  return true;
};

export const admit = (ref, proof) => (dispatch, getState) => {
  const { auth, bookings } = getState();
  const b = bookings.find(item => item.ref === ref);
  const now = Date.now();
  if (auth.current !== ADMIN_EMAIL || !b || !active(b, now))
    return 'Billet indisponible ou déjà validé.';
  if (b.cin && b.cin !== proof) return 'La CIN ne correspond pas.';
  dispatch(save({ ...b, usedAt: now }));
  return '';
};
