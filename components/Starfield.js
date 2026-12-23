"use client";

import { useEffect, useRef } from "react";

// Drifting particle network that links up around the pointer.
export default function Starfield() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let stars = [], w, h, frame;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.min(140, Math.floor((w * h) / 11000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.6 + 0.4,
      }));
      if (still) draw();
    };

    const draw = () => {
      const styles = getComputedStyle(document.documentElement);
      const a = styles.getPropertyValue("--cyan").trim();
      const b = styles.getPropertyValue("--pink").trim();
      g.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!still) {
          s.x = (s.x + s.vx + w) % w;
          s.y = (s.y + s.vy + h) % h;
        }
        g.globalAlpha = 0.7;
        g.fillStyle = a;
        g.fillRect(s.x, s.y, s.r, s.r);
        const d = Math.hypot(s.x - mouse.x, s.y - mouse.y);
        if (d < 160) {
          g.globalAlpha = 1 - d / 160;
          g.strokeStyle = b;
          g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(mouse.x, mouse.y); g.stroke();
        }
      }
    };
    const loop = () => { draw(); frame = requestAnimationFrame(loop); };
    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };

    resize();
    window.addEventListener("resize", resize);
    if (!still) { window.addEventListener("pointermove", move); loop(); }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
