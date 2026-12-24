import { useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from '../utils/motion';

export default function Confetti() {
  const reduce = useReducedMotion();
  const pieces = useMemo(() => Array.from({ length: 36 }, (_, i) => ({
    left: ((i * 37) % 100) + '%',
    delay: ((i * 7) % 12) * 35 + 'ms',
    drift: (((i * 29) % 180) - 90) + 'px',
  })), []);
  if (reduce) return null;
  return createPortal(
    <div className="cinema-confetti" aria-hidden="true">
      {pieces.map((piece, i) => <i key={i} style={{
        left: piece.left, animationDelay: piece.delay, '--drift': piece.drift,
      }} />)}
    </div>, document.body
  );
}
