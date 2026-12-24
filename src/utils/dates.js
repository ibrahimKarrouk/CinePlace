// Helpers for days: films are shown every week on fixed days
export const DAY_NAMES = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']; // 0 = Sunday

const two = (n) => String(n).padStart(2, '0');

// Today and the next 7 days, as "2026-12-24"
export const nextDates = () =>
  Array.from({ length: 8 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  });

export const dayOf = (date) => new Date(`${date}T12:00`).getDay();

// "2026-12-24" => "Jeu 24/12"
export const formatDate = (date) =>
  `${DAY_NAMES[dayOf(date)]} ${date.slice(8)}/${date.slice(5, 7)}`;
