// الصفحة الرئيسية: الأفلام والفلاتر
import { useState } from 'react';
import { useSelector } from 'react-redux';
import Filters from '../components/Filters';
import FilmCard from '../components/FilmCard';

const DEFAULT = { q: '', category: '', max: 100, from: '', to: '' };

export default function Home() {
  const films = useSelector((state) => state.films);
  const categories = useSelector((state) => state.categories);
  const [filters, setFilters] = useState(DEFAULT);
  const { q, category, max, from, to } = filters;

  // هل التوقيت داخل الفترة المحددة؟
  const inRange = (time) => {
    const start = from || '00:00';
    const end = to || '23:59';
    // الفترة قد تتجاوز منتصف الليل (مثلاً من 22:00 إلى 01:00)
    return start <= end ? time >= start && time <= end : time >= start || time <= end;
  };

  // تطبيق جميع الفلاتر
  const list = films.filter((f) =>
    f.times.some(inRange) &&
    (!category || f.category === category) &&
    (max >= 100 || f.price <= max) &&
    f.title.toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <section id="home" className="on enter">
      <div className="page-head"><h1>Séances du jour</h1></div>
      <Filters filters={filters} setFilters={setFilters} categories={categories}
        count={list.length} onReset={() => setFilters(DEFAULT)} />
      <div className="films">
        {list.map((f) => <FilmCard key={f.id} film={f} times={f.times.filter(inRange)} />)}
        {list.length === 0 && <p className="empty">Aucun film ne correspond. Modifiez les filtres.</p>}
      </div>
    </section>
  );
}
