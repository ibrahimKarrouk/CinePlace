// Opening scene: posters flash like a trailer, a 0-100 counter, then the screen splits into strips
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getPoster } from '../utils/posters';
import { reducedMotion } from '../utils/motion';

const SEEN = 'cineplace-intro-v2';
const LOADING = 2200; // time to count from 0 to 100 (ms)
const EXIT = 1100; // time for the strips to leave (ms)

// Show it only once per browser tab
const shouldPlay = () => !sessionStorage.getItem(SEEN) && !reducedMotion();

export default function Intro() {
  const films = useSelector((state) => state.films);
  const [visible, setVisible] = useState(shouldPlay);
  const [progress, setProgress] = useState(0);
  const leaving = progress === 100;

  const finish = () => {
    sessionStorage.setItem(SEEN, '1');
    setVisible(false);
  };

  // The counter: fast at the start, slow at the end
  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    let frame;
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / LOADING));
      setProgress(Math.round(100 * (1 - (1 - p) ** 2)));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  // At 100, wait for the exit animation then remove the intro
  useEffect(() => {
    if (!visible || !leaving) return;
    const timer = setTimeout(finish, EXIT);
    return () => clearTimeout(timer);
  }, [visible, leaving]);

  if (!visible) return null;

  // The poster changes as the counter goes up
  const film = films.length ? films[Math.floor(progress / 9) % films.length] : null;

  return (
    <div className={`intro ${leaving ? 'leaving' : ''}`}>
      {/* Five dark strips that slide up one after the other */}
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="strip" style={{ left: `${i * 20}%`, transitionDelay: `${250 + i * 80}ms` }} />
      ))}

      <div className="intro-content" aria-hidden="true">
        {film && <img className="intro-poster" src={getPoster(film.img)} alt="" />}
        <p className="intro-word">
          {[...'CinéPlace'].map((letter, i) => (
            <span key={i} style={{ animationDelay: `${200 + i * 60}ms` }}>{letter}</span>
          ))}
        </p>
        <div className="intro-bar"><i style={{ transform: `scaleX(${progress / 100})` }} /></div>
        <span className="intro-percent">{progress}</span>
      </div>

      <button type="button" className="intro-skip" onClick={finish}>Passer l’intro</button>
    </div>
  );
}
