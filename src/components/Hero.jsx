// Big "now showing" banner: the films change automatically
import { useEffect, useRef, useState } from 'react';
import { getPoster } from '../utils/posters';
import { reducedMotion, useCinemaNavigate } from '../utils/motion';

export default function Hero({ films }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const posterRef = useRef(null);
  const go = useCinemaNavigate();

  useEffect(() => {
    if (paused || reducedMotion() || films.length < 2) return;
    const timer = setTimeout(() => setIndex((i) => i + 1), 6000);
    return () => clearTimeout(timer);
  }, [index, paused, films.length]);

  if (!films.length) return null;

  // The modulo keeps the index valid even if the admin deletes a film
  const active = index % films.length;
  const film = films[active];
  const book = (time) => go(`/film/${film.id}/${time}`, posterRef.current);

  return (
    <div className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <img key={`bg-${film.id}`} className="hero-bg" src={getPoster(film.img)} alt="" />

      {/* The key restarts the animations each time the film changes */}
      <div className="hero-text" key={film.id}>
        <p className="hero-kicker"><i />À l’affiche aujourd’hui</p>
        <h2 aria-label={film.title}>
          {film.title.split(' ').map((word, i) => (
            <span key={i} className="word" aria-hidden="true">
              <span style={{ animationDelay: `${i * 90}ms` }}>{word}</span>
            </span>
          ))}
        </h2>
        <p className="hero-meta">{film.category} · {film.price} DH</p>
        <div className="hero-times">
          {film.times.map((t) => (
            <button key={t} type="button" onClick={() => book(t)}>{t}</button>
          ))}
        </div>
      </div>

      <div className="hero-art">
        <img key={film.id} ref={posterRef} src={getPoster(film.img)} alt={`Affiche de ${film.title}`} />
      </div>

      <div className="hero-dots">
        {films.map((f, i) => (
          <button key={f.id} type="button" aria-label={`Voir ${f.title}`}
            className={i === active ? 'on' : ''} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
}
