// This file displays a single film card
import { useNavigate } from 'react-router-dom';
import { getPoster } from '../utils/posters';
import { DAY_NAMES } from '../utils/dates';

export default function FilmCard({ film, times, date }) {
  const navigate = useNavigate();
  // Keep the day chosen in the filter
  const open = (time) => navigate(`/film/${film.id}/${time}${date ? `?date=${date}` : ''}`);

  return (
    <article className="film">
      {/* Clicking the poster opens the earliest time */}
      <button type="button" className="poster" aria-label={`Réserver ${film.title} à ${times[0]}`}
        onClick={() => open(times[0])}
        style={{ display: 'block', width: '100%', padding: 0, cursor: 'pointer' }}>
        <img src={getPoster(film.img)} alt={`Affiche de ${film.title}`} />
      </button>
      <div className="film-info">
        <h3>{film.title}</h3>
        <p className="film-meta">{film.category}<span className="sep">·</span>{film.price} DH</p>
        <p className="film-meta">
          {film.days.length === 7 ? 'Tous les jours' : `Chaque ${film.days.map((d) => DAY_NAMES[d]).join(', ')}`}
        </p>
        {/* Clicking a time opens the seats page */}
        <div className="times-list">
          {times.map((t) => (
            <button key={t} className="time" onClick={() => open(t)}>{t}</button>
          ))}
        </div>
      </div>
    </article>
  );
}
