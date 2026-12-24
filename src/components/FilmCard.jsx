// This file displays a single film card (3D tilt that follows the mouse)
import { useRef } from 'react';
import { getPoster } from '../utils/posters';
import { reducedMotion, useCinemaNavigate } from '../utils/motion';

export default function FilmCard({ film, times, index }) {
  const posterRef = useRef(null);
  const go = useCinemaNavigate();
  const open = (time) => go(`/film/${film.id}/${time}`, posterRef.current);

  // Tilt the poster towards the mouse and move the light reflection
  const tilt = (e) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty('--ry', `${(x - 0.5) * 18}deg`);
    el.style.setProperty('--rx', `${(0.5 - y) * 14}deg`);
    el.style.setProperty('--gx', `${x * 100}%`);
    el.style.setProperty('--gy', `${y * 100}%`);
  };

  const reset = (e) => {
    e.currentTarget.style.setProperty('--ry', '0deg');
    e.currentTarget.style.setProperty('--rx', '0deg');
  };

  return (
    // The delay makes the cards appear one after the other
    <article className="film" style={{ animationDelay: `${index * 70}ms` }}>
      {/* Clicking the poster opens the earliest time */}
      <div className="tilt" onPointerMove={tilt} onPointerLeave={reset}>
        <button type="button" className="poster" aria-label={`Réserver ${film.title} à ${times[0]}`}
          onClick={() => open(times[0])}>
          <img ref={posterRef} src={getPoster(film.img)} alt={`Affiche de ${film.title}`} />
          <span className="glare" />
          <span className="poster-cta">Réserver · {times[0]}</span>
        </button>
      </div>
      <div className="film-info">
        <h3>{film.title}</h3>
        <p className="film-meta">{film.category}<span className="sep">·</span>{film.price} DH</p>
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
