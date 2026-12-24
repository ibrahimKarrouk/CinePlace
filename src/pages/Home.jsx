// Home page: films and filters
import { useState } from 'react';
import { useSelector } from 'react-redux';
import Filters from '../components/Filters';
import FilmCard from '../components/FilmCard';
import Hero from '../components/Hero';

const DEFAULT = { q: '', category: '', max: 100, from: '', to: '' };

export default function Home() {
  const films = useSelector((state) => state.films);
  const categories = useSelector((state) => state.categories);
  const [filters, setFilters] = useState(DEFAULT);
  const { q, category, max, from, to } = filters;

  // Is the time inside the selected range?
  const inRange = (time) => {
    const start = from || '00:00';
    const end = to || '23:59';
    // The range can go past midnight (for example 22:00 to 01:00)
    return start <= end ? time >= start && time <= end : time >= start || time <= end;
  };

  // Apply all the filters
  const list = films.filter((f) =>
    f.times.some(inRange) &&
    (!category || f.category === category) &&
    (max >= 100 || f.price <= max) &&
    f.title.toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <section id="home" className="on enter">
      <Hero films={films} />
      <div className="page-head"><h1>Séances du jour</h1></div>
      <Filters filters={filters} setFilters={setFilters} categories={categories}
        count={list.length} onReset={() => setFilters(DEFAULT)} />
      <div className="films">
        {list.map((f, i) => <FilmCard key={f.id} film={f} index={i} times={f.times.filter(inRange)} />)}
        {list.length === 0 && <p className="empty">Aucun film ne correspond. Modifiez les filtres.</p>}
      </div>
    </section>
  );
}
