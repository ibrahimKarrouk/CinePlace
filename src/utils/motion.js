// Animation helpers
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';

// Some users turn animations off in their system settings
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Navigate with a transition: the clicked poster "flies" to the next page
export function useCinemaNavigate() {
  const navigate = useNavigate();

  return (path, posterElement) => {
    if (!document.startViewTransition || reducedMotion()) return navigate(path);
    if (posterElement) posterElement.style.viewTransitionName = 'poster';
    // flushSync: React must update the page before the browser takes the "after" picture
    const transition = document.startViewTransition(() => flushSync(() => navigate(path)));
    transition.finished.finally(() => {
      if (posterElement) posterElement.style.viewTransitionName = '';
    });
  };
}

// A number that counts up or down to its new value (used for the total price)
export function useCountUp(target, duration = 450) {
  const [value, setValue] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    const from = current.current;
    const start = performance.now();
    let frame;
    const step = (now) => {
      const p = reducedMotion() ? 1 : Math.min(1, Math.max(0, (now - start) / duration));
      current.current = Math.round(from + (target - from) * (1 - (1 - p) ** 3));
      setValue(current.current);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}
