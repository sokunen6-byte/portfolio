import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SCRAMBLE_CHARS = '!<>-_\\/[]{}=+*^?#';

export default function ScrambleHeading({ text, id, tabIndex }) {
  const headingRef = useRef(null);
  const [displayed, setDisplayed] = useState(text);

  useEffect(() => {
    setDisplayed(text);
    const el = headingRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let intervalId = null;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          let frame = 0;
          const totalFrames = 22;
          intervalId = window.setInterval(() => {
            frame += 1;
            const next = [...text]
              .map((ch, idx) => {
                if (ch === ' ') return ' ';
                if (idx < (frame / totalFrames) * text.length) return ch;
                return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
              })
              .join('');
            setDisplayed(next);
            if (frame >= totalFrames) {
              clearInterval(intervalId);
              setDisplayed(text);
            }
          }, 34);
        },
      });
    }, el);

    return () => {
      if (intervalId) clearInterval(intervalId);
      ctx.revert();
    };
  }, [text]);

  return (
    <h2 ref={headingRef} id={id} tabIndex={tabIndex} className="section-heading">
      {displayed}
    </h2>
  );
}
