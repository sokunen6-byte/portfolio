import { useEffect, useState } from 'react';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setProgress(100);
      setDone(true);
      onComplete?.();
      const t = setTimeout(() => setRemoved(true), 250);
      return () => clearTimeout(t);
    }

    let rafId;
    let finishTimer;
    let removeTimer;
    const start = performance.now();
    const duration = 950;

    const tick = (now) => {
      const ratio = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishTimer = setTimeout(() => {
          setDone(true);
          onComplete?.();
          removeTimer = setTimeout(() => setRemoved(true), 600);
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(finishTimer);
      clearTimeout(removeTimer);
    };
  }, [onComplete]);

  if (removed) return null;

  return (
    <div className={`preloader${done ? ' is-done' : ''}`} role="status" aria-live="polite">
      <div className="preloader-count">
        <span>{progress}</span>
        <span className="preloader-percent">%</span>
      </div>
      <div className="preloader-track">
        <div className="preloader-bar" style={{ width: `${progress}%` }} />
      </div>
      <p className="preloader-text">Loading assets...</p>
    </div>
  );
}
