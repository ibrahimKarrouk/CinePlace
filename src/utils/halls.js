import { dayOf, DAY_NAMES } from './dates';

export const HALL_COUNT = 3;
export const slotKey = (day, time) => day + '|' + time;
const hourKey = (day, time) => day + '|' + time.slice(0, 2);

// Each weekly screening occupies one hall for its starting clock hour.
export function assignHalls(films) {
  const occupied = new Map();
  const result = films.map((film) => ({ ...film, halls: {} }));
  const slots = [];
  films.forEach((film, index) => {
    (film.days || []).forEach((day) => (film.times || []).forEach((time) => {
      slots.push({ index, day, time, key: slotKey(day, time), hour: hourKey(day, time) });
    }));
  });
  const reserve = (slot, hall) => {
    const used = occupied.get(slot.hour) || new Set();
    used.add(hall);
    occupied.set(slot.hour, used);
    result[slot.index].halls[slot.key] = hall;
  };
  // Keep existing assignments whenever possible.
  slots.forEach((slot) => {
    const hall = films[slot.index].halls?.[slot.key];
    if (Number.isInteger(hall) && hall >= 1 && hall <= HALL_COUNT && !occupied.get(slot.hour)?.has(hall)) {
      reserve(slot, hall);
    }
  });
  const conflicts = [];
  slots.forEach((slot) => {
    if (result[slot.index].halls[slot.key]) return;
    const used = occupied.get(slot.hour) || new Set();
    const hall = Array.from({ length: HALL_COUNT }, (_, i) => i + 1).find((n) => !used.has(n));
    if (hall) reserve(slot, hall);
    else conflicts.push({ day: slot.day, time: slot.time });
  });
  return { films: result, conflicts };
}

export function hallFor(films, filmId, date, time) {
  if (!date || !time) return null;
  const film = assignHalls(films).films.find((item) => item.id === filmId);
  return film?.halls[slotKey(dayOf(date), time)] || null;
}

export const conflictLabel = ({ day, time }) => DAY_NAMES[day] + ' ' + time.slice(0, 2) + 'h';
