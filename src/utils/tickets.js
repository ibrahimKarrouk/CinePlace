export const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];
export const COLS = [1, 2, 3, 4, 5, 6, 7, 8];
export const CAPACITY = ROWS.length * COLS.length;
export const VIP = 15;
export const isVip = seat => seat.startsWith('A');
export const amount = (seats, price) => seats.length * price + seats.filter(isVip).length * VIP;
export const HOUR = 3600000;
export const starts = b => Date.parse(b.date + 'T' + b.time);
export const ends = b => b.endTime ? Date.parse(b.date + 'T' + b.endTime) : starts(b) + HOUR;
export const refundPolicy = 'Remboursement sous 48 h, ou sous 2 h pour un achat dans les 24 h avant la séance. Aucun remboursement dès le début du film ou après validation.';

// Original references encoded the purchase timestamp in base 36.
export function deadline(b) {
  const bought = b.purchasedAt ?? parseInt(b.ref.slice(3), 36);
  const start = starts(b);
  const hours = start - bought <= 24 * HOUR ? 2 : 48;
  return Math.min(start, bought + hours * HOUR, b.refundUntil ?? Infinity);
}

export function refundable(b, now = Date.now()) {
  return !b.usedAt && !b.refundedAt && now < deadline(b);
}

export const active = (b, now = Date.now()) => !b.usedAt && !b.refundedAt && ends(b) > now;

export function status(b, now = Date.now()) {
  if (b.refundedAt) return 'Remboursé';
  if (b.usedAt) return 'Déjà validé';
  if (ends(b) <= now) return 'Séance terminée';
  return 'Non validé';
}

export function available(bookings, session, editing) {
  const taken = {};
  bookings.filter(b => b !== editing && !b.refundedAt &&
    b.filmId === session.filmId && b.date === session.date && b.time === session.time)
    .forEach(b => b.seats.forEach(s => { taken[s] = b; }));
  return taken;
}

export function limit(taken, sameDayCounter) {
  return Math.max(0, CAPACITY - Object.keys(taken).length - (sameDayCounter ? 0 : 5));
}

export const reference = () => 'CP-' + crypto.randomUUID().replaceAll('-', '').slice(0, 16).toUpperCase();

export async function cinProof(value, salt) {
  const data = new TextEncoder().encode(value.toUpperCase().replace(/\s/g, ''));
  const key = await crypto.subtle.importKey('raw', data, 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 600000, hash: 'SHA-256',
  }, key, 256);
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
