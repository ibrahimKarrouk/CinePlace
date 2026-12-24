import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { getPoster } from '../utils/posters';
import { useReducedMotion } from '../utils/motion';

const key = 'cineplace-oualid-intro';
function shouldPlay() {
  try { return !sessionStorage.getItem(key); } catch { return false; }
}

export default function Intro() {
  const films = useSelector((state) => state.films);
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(shouldPlay);
  const [progress, setProgress] = useState(0);
  const dialog = useRef(null);
  const finish = () => {
    try { sessionStorage.setItem(key, '1'); } catch { /* Storage unavailable. */ }
    setVisible(false);
  };
  useEffect(() => {
    if (!visible || reduce) return;
    const element = dialog.current;
    element?.showModal();
    const start = performance.now();
    let frame;
    const step = (now) => {
      const p = Math.min(1, (now - start) / 1800);
      setProgress(Math.round(100 * p));
      if (p < 1) frame = requestAnimationFrame(step);
      else {
        try { sessionStorage.setItem(key, '1'); } catch { /* Storage unavailable. */ }
        setVisible(false);
      }
    };
    frame = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(frame); element?.close(); };
  }, [visible, reduce]);
  if (!visible || reduce) return null;
  const film = films.length ? films[Math.floor(progress / 12) % films.length] : null;
  return (
    <dialog ref={dialog} className="intro" aria-label="Bienvenue sur CinéPlace" onCancel={finish}>
      <div className="intro-content">
        {film && <img className="intro-poster" src={getPoster(film.img)} alt="" />}
        <p className="intro-word" aria-hidden="true">Ciné<span>Place</span></p>
        <div className="intro-bar" aria-hidden="true"><i style={{ transform: 'scaleX(' + progress / 100 + ')' }} /></div>
      </div>
      <button type="button" className="intro-skip" onClick={finish}>Passer l’intro</button>
    </dialog>
  );
}
