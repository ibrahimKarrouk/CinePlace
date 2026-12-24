// Golden confetti after a successful booking
import { useState } from 'react';
import { createPortal } from 'react-dom';

const COLORS = ['#ffcb6b', '#e9a94a', '#d9392c', '#fff3da'];

export default function Confetti() {
  // Random values are created once
  const [pieces] = useState(() => Array.from({ length: 90 }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    time: 1.8 + Math.random() * 1.6,
    drift: (Math.random() - 0.5) * 240,
    color: COLORS[i % COLORS.length],
  })));

  // A portal puts the confetti directly in the body, above the whole page
  return createPortal(
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i key={i} style={{
          left: `${p.left}%`, background: p.color, '--drift': `${p.drift}px`,
          animationDelay: `${p.delay}s`, animationDuration: `${p.time}s`,
        }} />
      ))}
    </div>,
    document.body
  );
}
