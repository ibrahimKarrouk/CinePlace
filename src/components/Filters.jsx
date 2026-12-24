// This file handles the home page filters: name, category, price, time
import { formatDate, nextDates } from '../utils/dates';

const QUICK = [
  { label: 'Matin', from: '08:00', to: '12:00' },
  { label: 'Après-midi', from: '12:00', to: '18:00' },
  { label: '20h à 22h', from: '20:00', to: '22:00' },
];

// Time choices every 30 minutes: 00:00, 00:30 ... 23:30
const TIMES = Array.from({ length: 48 }, (_, i) =>
  `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`
);

export default function Filters({ filters, setFilters, categories, count, onReset }) {
  const { q, category, max, from, to, date } = filters;
  // Change one or more filter values
  const change = (values) => setFilters({ ...filters, ...values });

  return (
    <div className="filters">
      {/* Search by film name */}
      <div className="field q">
        <label htmlFor="q">Rechercher un film</label>
        <input id="q" type="search" placeholder="Nom du film" value={q} onChange={(e) => change({ q: e.target.value })} />
      </div>

      {/* Category */}
      <div className="field">
        <label htmlFor="cat">Catégorie</label>
        <select id="cat" value={category} onChange={(e) => change({ category: e.target.value })}>
          <option value="">Toutes</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {/* Day */}
      <div className="field">
        <label htmlFor="day">Jour</label>
        <select id="day" value={date} onChange={(e) => change({ date: e.target.value })}>
          <option value="">Toute la semaine</option>
          {nextDates().slice(0, 7).map((d) => <option key={d} value={d}>{formatDate(d)}</option>)}
        </select>
      </div>

      {/* Maximum price */}
      <div className="field f-range">
        <label htmlFor="max">Prix maximum : <output>{max >= 100 ? 'tous' : `${max} DH`}</output></label>
        <input id="max" type="range" min="20" max="100" step="5" value={max} onChange={(e) => change({ max: Number(e.target.value) })} />
      </div>

      {/* Time range */}
      <div className="field f-horaire">
        <span className="flabel">Horaire (de, à)</span>
        <div className="two">
          <select aria-label="De" value={from} onChange={(e) => change({ from: e.target.value })} style={{ flex: 1 }}>
            <option value="">De</option>
            {TIMES.map((t) => <option key={t}>{t}</option>)}
          </select>
          <select aria-label="À" value={to} onChange={(e) => change({ to: e.target.value })} style={{ flex: 1 }}>
            <option value="">À</option>
            {TIMES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Quick buttons */}
      <div className="quickbar">
        {QUICK.map((item) => (
          <button key={item.label} className={`chip ${from === item.from && to === item.to ? 'on' : ''}`}
            onClick={() => change({ from: item.from, to: item.to })}>
            {item.label}
          </button>
        ))}
        <button className="chip ghost" onClick={onReset}>Réinitialiser</button>
        <span id="count" className="meta">{count} film{count > 1 ? 's' : ''}</span>
      </div>
    </div>
  );
}
