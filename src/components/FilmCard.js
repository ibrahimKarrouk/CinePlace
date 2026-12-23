// This file displays a single film card
import { useNavigate } from 'react-router-dom';
import { getPoster } from '../utils/posters';

export default function FilmCard({ film, times }) {
  const navigate = useNavigate();

  return (
    <article className="film">
      <div className="poster">
        <img src={getPoster(film.img)} alt={`Affiche de ${film.title}`} />
      </div>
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
