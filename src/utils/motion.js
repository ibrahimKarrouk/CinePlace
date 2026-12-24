import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';

const query = '(prefers-reduced-motion: reduce)';
export const reducedMotion = () => window.matchMedia(query).matches;
const subscribe = (callback) => {
  const media = window.matchMedia(query);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
};
export const useReducedMotion = () => useSyncExternalStore(subscribe, reducedMotion, () => true);

export function useCinemaNavigate() {
  const navigate = useNavigate();
  return useCallback((path, poster) => {
    if (!poster || !document.startViewTransition || reducedMotion()) {
      navigate(path);
      return;
    }
    poster.style.viewTransitionName = 'poster';
    try {
      const transition = document.startViewTransition(() => flushSync(() => navigate(path)));
      const cleanup = () => { poster.style.viewTransitionName = ''; };
      transition.finished.then(cleanup, cleanup);
      transition.ready.catch(() => {});
    } catch {
      poster.style.viewTransitionName = '';
      navigate(path);
    }
  }, [navigate]);
}

export function useCountUp(target, duration = 350) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    if (reduce) {
      current.current = target;
      setValue(target);
      return;
    }
    const from = current.current;
    const start = performance.now();
    let frame;
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / duration));
      current.current = Math.round(from + (target - from) * (1 - (1 - p) ** 3));
      setValue(current.current);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, reduce]);
  return value;
}
