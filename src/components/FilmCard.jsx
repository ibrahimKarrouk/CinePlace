import { useRef } from 'react';
import { getPoster } from '../utils/posters';
import { DAY_NAMES } from '../utils/dates';
import { screeningRange } from '../utils/halls';
import { useCinemaNavigate, useReducedMotion } from '../utils/motion';

export default function FilmCard({ film, times, date, index = 0 }) {
  const poster = useRef(null);
  const go = useCinemaNavigate();
  const reduce = useReducedMotion();
  const open = (time) => go('/film/' + film.id + '/' + time + (date ? '?date=' + date : ''), poster.current);
  const days = film.days || [0, 1, 2, 3, 4, 5, 6];
  const tilt = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    const style = e.currentTarget.style;
    style.setProperty('--ry', (x - .5) * 12 + 'deg');
    style.setProperty('--rx', (.5 - y) * 10 + 'deg');
    style.setProperty('--gx', x * 100 + '%');
    style.setProperty('--gy', y * 100 + '%');
  };
  const reset = (e) => {
    e.currentTarget.style.setProperty('--ry', '0deg');
    e.currentTarget.style.setProperty('--rx', '0deg');
  };
  return (
    <article className="film" style={{ animationDelay: Math.min(index, 7) * 45 + 'ms' }}>
      <div className="tilt" onPointerMove={tilt} onPointerLeave={reset}>
        <button type="button" className="poster" aria-label={'Réserver ' + film.title + ' à ' + times[0]}
          onClick={() => open(times[0])}>
          <img ref={poster} src={getPoster(film.img)} alt={'Affiche de ' + film.title} />
          <span className="glare" aria-hidden="true" />
          <span className="poster-cta" aria-hidden="true">Réserver · {screeningRange(film, times[0])}</span>
        </button>
      </div>
      <div className="film-info">
        <h3>{film.title}</h3>
        <p className="film-meta">{film.category}<span className="sep">·</span>{film.price} DH</p>
        <p className="film-meta">{days.length === 7 ? 'Tous les jours' : 'Chaque ' + days.map((d) => DAY_NAMES[d]).join(', ')}</p>
        <div className="times-list">{times.map((time) => (
          <button key={time} className="time" aria-label={'Réserver ' + film.title + ' · ' + screeningRange(film, time)}
            onClick={() => open(time)}>{screeningRange(film, time)}</button>
        ))}</div>
      </div>
    </article>
  );
}
