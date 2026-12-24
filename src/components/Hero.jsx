import { useEffect, useRef, useState } from 'react';
import { getPoster } from '../utils/posters';
import { screeningRange } from '../utils/halls';
import { useCinemaNavigate, useReducedMotion } from '../utils/motion';

export default function Hero({ films }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const poster = useRef(null);
  const go = useCinemaNavigate();
  const reduce = useReducedMotion();
  const count = films.length;
  const active = count ? index % count : 0;

  useEffect(() => {
    if (reduce || paused || hovered || focused || count < 2) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, 6000);
    return () => clearInterval(timer);
  }, [count, reduce, paused, hovered, focused]);

  if (!count) return null;
  const film = films[active];
  const book = (time) => go('/film/' + film.id + '/' + time, poster.current);
  return (
    <section className="hero" aria-label="À l’affiche"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)} onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}>
      <img key={'bg-' + film.id} className="hero-bg" src={getPoster(film.img)} alt="" />
      <div className="hero-text" key={film.id}>
        <p className="hero-kicker"><i aria-hidden="true" />À l’affiche</p>
        <h2 aria-label={film.title}>{film.title.split(' ').map((word, i) => (
          <span key={i} className="word" aria-hidden="true"><span style={{ animationDelay: i * 70 + 'ms' }}>{word}</span></span>
        ))}</h2>
        <p className="hero-meta">{film.category} · {film.price} DH la place</p>
        <div className="hero-times">
          {film.times.map((time) => <button key={time} type="button"
            aria-label={'Réserver ' + film.title + ' · ' + screeningRange(film, time)} onClick={() => book(time)}>{screeningRange(film, time)}</button>)}
        </div>
      </div>
      <div className="hero-art" key={'art-' + film.id}>
        <img ref={poster} src={getPoster(film.img)} alt={'Affiche de ' + film.title} />
      </div>
      {count > 1 && <div className="hero-dots">
        {films.map((item, i) => <button key={item.id} type="button" aria-label={'Voir ' + item.title}
          aria-pressed={i === active} className={i === active ? 'on' : ''} onClick={() => setIndex(i)} />)}
        {!reduce && <button type="button" className="hero-pause" aria-pressed={paused}
          onClick={() => setPaused(!paused)}>{paused ? 'Reprendre' : 'Pause'}</button>}
      </div>}
    </section>
  );
}
