import { dayOf, DAY_NAMES } from './dates';

export const HALL_COUNT = 3;
export const slotKey = (day, time) => day + '|' + time;
const minutesOf = (time) => {
  if (time === '24:00') return 1440;
  const [hour, minute] = String(time).split(':').map(Number);
  return hour * 60 + minute;
};
const clockTime = (minutes) => {
  const hour = String(Math.floor(minutes / 60)).padStart(2, '0');
  const minute = String(minutes % 60).padStart(2, '0');
  return hour + ':' + minute;
};

// Older schedules only have a start. Give those screenings a one-hour default.
export const endTimeFor = (film, start) =>
  film?.endTimes?.[start] || clockTime(Math.min(1440, minutesOf(start) + 60));

export const screeningRange = (film, start) => start + ' – ' + endTimeFor(film, start);

// A hall is occupied on the half-open interval [start, end).
export function assignHalls(films) {
  const occupied = new Map();
  const result = films.map((film) => ({
    ...film,
    halls: {},
    endTimes: Object.fromEntries((film.times || []).map((time) => [time, endTimeFor(film, time)])),
  }));
  const slots = [];
  const conflicts = [];
  films.forEach((film, index) => {
    (film.days || []).forEach((day) => (film.times || []).forEach((time) => {
      const end = endTimeFor(film, time);
      const startMinute = minutesOf(time);
      const endMinute = minutesOf(end);
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time) ||
          !/^(([01]\d|2[0-3]):[0-5]\d|24:00)$/.test(end) || endMinute <= startMinute) {
        conflicts.push({ day, time });
        return;
      }
      slots.push({ index, day, time, startMinute, endMinute, key: slotKey(day, time) });
    }));
  });
  slots.sort((a, b) => a.day - b.day || a.startMinute - b.startMinute || a.index - b.index);
  const canReserve = (slot, hall) => {
    const day = occupied.get(slot.day) || [];
    // Keep the existing limit of three starts per clock hour as well.
    const startsInHour = day.filter((s) => Math.floor(s.startMinute / 60) === Math.floor(slot.startMinute / 60)).length;
    return startsInHour < HALL_COUNT && !day.some((s) =>
      s.hall === hall && slot.startMinute < s.endMinute && s.startMinute < slot.endMinute);
  };
  const reserve = (slot, hall) => {
    const day = occupied.get(slot.day) || [];
    day.push({ ...slot, hall });
    occupied.set(slot.day, day);
    result[slot.index].halls[slot.key] = hall;
  };
  // Preserve existing hall assignments where they remain compatible.
  slots.forEach((slot) => {
    const hall = films[slot.index].halls?.[slot.key];
    if (Number.isInteger(hall) && hall >= 1 && hall <= HALL_COUNT && canReserve(slot, hall)) reserve(slot, hall);
  });
  slots.forEach((slot) => {
    if (result[slot.index].halls[slot.key]) return;
    const hall = Array.from({ length: HALL_COUNT }, (_, i) => i + 1).find((n) => canReserve(slot, n));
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

export const conflictLabel = ({ day, time }) => DAY_NAMES[day] + ' ' + time;

/** Existing screenings retain their hall when a schedule is edited. */
export function keepsAssignments(previous, next) {
  return previous.every((film) => {
    const updated = next.find((item) => item.id === film.id);
    if (!updated) return true;
    return Object.entries(film.halls || {}).every(([key, hall]) =>
      !Object.prototype.hasOwnProperty.call(updated.halls, key) || updated.halls[key] === hall);
  });
}