import { useEffect, useRef } from 'react';

export default function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let stars = [];
    let shoots = [];
    let rafId = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(165, Math.floor((width * height) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.25 + 0.25,
        a: Math.random() * Math.PI * 2,
        s: Math.random() * 0.018 + 0.004,
        vx: (Math.random() - 0.5) * 0.08,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.a += s.s;
        s.x += s.vx;
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        ctx.globalAlpha = 0.25 + Math.abs(Math.sin(s.a)) * 0.7;
        ctx.fillStyle = '#cfe0ff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion && Math.random() < 0.0045 && shoots.length < 2) {
        shoots.push({
          x: Math.random() * width * 0.8,
          y: Math.random() * height * 0.35,
          progress: 0,
          max: 90 + Math.random() * 60,
        });
      }

      shoots = shoots.filter((sh) => sh.progress < sh.max);
      for (const sh of shoots) {
        sh.progress += 4;
        sh.x += 5.2;
        sh.y += 3.1;
        const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - 72, sh.y - 42);
        grad.addColorStop(0, 'rgba(147, 197, 253, 0.92)');
        grad.addColorStop(1, 'rgba(147, 197, 253, 0)');
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - 72, sh.y - 42);
        ctx.stroke();
      }

      if (!reduceMotion && !document.hidden) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const handleVisibility = () => {
      cancelAnimationFrame(rafId);
      if (!document.hidden && !reduceMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
