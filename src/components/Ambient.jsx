import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../utils/motion';

export default function Ambient() {
  const layer = useRef(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        layer.current?.style.setProperty('--spot-x', x + 'px');
        layer.current?.style.setProperty('--spot-y', y + 'px');
        frame = 0;
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
    };
  }, [reduce]);
  return <div className="cinema-ambient" ref={layer} aria-hidden="true" />;
}
