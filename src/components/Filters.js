// This file handles the home page filters: name, category, price, time
const QUICK = [
  { label: 'Matin', from: '08:00', to: '12:00' },
  { label: 'Après-midi', from: '12:00', to: '18:00' },
  { label: '20h à 22h', from: '20:00', to: '22:00' },
];

export default function Filters({ filters, setFilters, categories, count, onReset }) {
  const { q, category, max, from, to } = filters;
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

      {/* Maximum price */}
      <div className="field f-range">
        <label htmlFor="max">Prix maximum : <output>{max >= 100 ? 'tous' : `${max} DH`}</output></label>
        <input id="max" type="range" min="20" max="100" step="5" value={max} onChange={(e) => change({ max: Number(e.target.value) })} />
      </div>

      {/* Time range */}
      <div className="field f-horaire">
        <span className="flabel">Horaire (de, à)</span>
        <div className="two">
          <input type="time" aria-label="De" value={from} onChange={(e) => change({ from: e.target.value })} />
          <input type="time" aria-label="À" value={to} onChange={(e) => change({ to: e.target.value })} />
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
