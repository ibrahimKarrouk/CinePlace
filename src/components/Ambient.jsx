// Background atmosphere: dust in the projector light and a spotlight following the mouse
import { useEffect, useRef } from 'react';
import { reducedMotion } from '../utils/motion';

export default function Ambient() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frame;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    // Positions are between 0 and 1 so they stay valid after a resize
    const dust = Array.from({ length: 70 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.6 + 0.3,
      speed: Math.random() * 0.0004 + 0.0001,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dust.forEach((d) => {
        d.y = d.y < 0 ? 1 : d.y - d.speed;
        const x = d.x * canvas.width + Math.sin(time / 1800 + d.phase) * 18;
        ctx.globalAlpha = 0.18 + 0.22 * Math.sin(time / 900 + d.phase);
        ctx.fillStyle = '#ffd99a';
        ctx.beginPath();
        ctx.arc(x, d.y * canvas.height, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    // The spotlight position is sent to the CSS with two variables
    const move = (e) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <div className="ambient" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="spot" />
      <div className="grain" />
    </div>
  );
}
