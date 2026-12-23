// This file displays a single film card
import { useNavigate } from 'react-router-dom';
import { getPoster } from '../utils/posters';

export default function FilmCard({ film, times }) {
  const navigate = useNavigate();

  return (
    <article className="film">
      {/* Clicking the poster opens the earliest time */}
      <button type="button" className="poster" aria-label={`Réserver ${film.title} à ${times[0]}`}
        onClick={() => navigate(`/film/${film.id}/${times[0]}`)}
        style={{ display: 'block', width: '100%', padding: 0, cursor: 'pointer' }}>
        <img src={getPoster(film.img)} alt={`Affiche de ${film.title}`} />
      </button>
      <div className="film-info">
        <h3>{film.title}</h3>
        <p className="film-meta">{film.category}<span className="sep">·</span>{film.price} DH</p>
        {/* Clicking a time opens the seats page */}
        <div className="times-list">
          {times.map((t) => (
            <button key={t} className="time" onClick={() => navigate(`/film/${film.id}/${t}`)}>{t}</button>
          ))}
        </div>
      </div>
    </article>
  );
}
