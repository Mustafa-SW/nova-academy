"use client";

import { useEffect, useRef, useState } from "react";
import { blip } from "./sound";

const W = 480, H = 560;

// "Bug Blaster": steer the ship, shoot the bugs, don't let them through.
export default function Arcade() {
  const dialog = useRef(null);
  const canvas = useRef(null);
  const [open, setOpen] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const show = () => { setOpen(true); setRun((n) => n + 1); };
    window.addEventListener("open-arcade", show);
    return () => window.removeEventListener("open-arcade", show);
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!open) { if (d.open) d.close(); return; }
    if (!d.open) d.showModal();
    document.body.style.overflow = "hidden";
    const c = canvas.current;
    const g = c.getContext("2d");
    c.focus();

    let x = W / 2, shots = [], bugs = [], sparks = [];
    let score = 0, lives = 3, tick = 0, frame, last = 0, acc = 0, best = 0;
    try { best = Number(localStorage.getItem("bug-best")) || 0; } catch {}
    const held = new Set();

    const update = () => {
      tick++;
      if (held.has("ArrowLeft") || held.has("a")) x -= 6;
      if (held.has("ArrowRight") || held.has("d")) x += 6;
      x = Math.max(20, Math.min(W - 20, x));
      if (tick % 11 === 0) shots.push({ x, y: H - 60 });
      if (tick % Math.max(18, 55 - Math.floor(score / 40)) === 0)
        bugs.push({ x: 30 + Math.random() * (W - 60), y: -20, v: 1.3 + score / 600 + Math.random() });
      shots.forEach((s) => (s.y -= 9));
      bugs.forEach((b) => { b.y += b.v; b.x += Math.sin((b.y + b.v * 40) / 28); });
      for (const b of bugs) {
        for (const s of shots) {
          if (!b.dead && !s.dead && Math.hypot(b.x - s.x, b.y - s.y) < 20) {
            b.dead = s.dead = true;
            score += 10;
            blip(180, 0.08, 0.4);
            for (let i = 0; i < 12; i++)
              sparks.push({ x: b.x, y: b.y, vx: Math.random() * 6 - 3, vy: Math.random() * 6 - 3, life: 25 });
          }
        }
        if (!b.dead && (b.y > H - 20 || Math.hypot(b.x - x, b.y - (H - 40)) < 26)) {
          b.dead = true;
          lives--;
          blip(110, 0.3, 0.5);
        }
      }
      sparks.forEach((p) => { p.x += p.vx; p.y += p.vy; p.life--; });
      shots = shots.filter((s) => !s.dead && s.y > 0);
      bugs = bugs.filter((b) => !b.dead);
      sparks = sparks.filter((p) => p.life > 0);
      if (lives <= 0 && score > best) {
        best = score;
        try { localStorage.setItem("bug-best", String(best)); } catch {}
      }
    };

    const draw = () => {
      g.fillStyle = "#0a0720"; g.fillRect(0, 0, W, H);
      g.fillStyle = "#ffc83d";
      shots.forEach((s) => g.fillRect(s.x - 2, s.y, 4, 12));
      g.font = "28px serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillStyle = "#fff";
      bugs.forEach((b) => g.fillText("🐛", b.x, b.y));
      g.fillStyle = "#ff3d9a";
      sparks.forEach((p) => g.fillRect(p.x, p.y, 4, 4));
      g.fillStyle = "#3df5ff";
      g.beginPath(); g.moveTo(x, H - 62); g.lineTo(x + 20, H - 24); g.lineTo(x, H - 34); g.lineTo(x - 20, H - 24); g.fill();
      g.font = "12px 'Press Start 2P', monospace"; g.fillStyle = "#ece9ff";
      g.textAlign = "left"; g.fillText(`SCORE ${score}`, 14, 22);
      g.textAlign = "right"; g.fillText(`LIVES ${Math.max(lives, 0)}`, W - 14, 22);
      if (lives <= 0) {
        g.textAlign = "center";
        g.font = "24px 'Press Start 2P', monospace"; g.fillStyle = "#ff3d9a";
        g.fillText("GAME OVER", W / 2, H / 2 - 30);
        g.font = "12px 'Press Start 2P', monospace"; g.fillStyle = "#ece9ff";
        g.fillText(`BEST ${best}`, W / 2, H / 2 + 10);
        g.fillText("TAP OR PRESS ENTER", W / 2, H / 2 + 45);
      }
    };

    // Fixed 60 updates per second, so speed matches on every screen.
    const loop = (t) => {
      acc += Math.min(t - (last || t), 100); last = t;
      while (acc >= 1000 / 60) { if (lives > 0) update(); acc -= 1000 / 60; }
      draw();
      frame = requestAnimationFrame(loop);
    };
    const restart = () => { if (lives <= 0) setRun((n) => n + 1); };
    const point = (e) => {
      const r = c.getBoundingClientRect();
      x = ((e.clientX - r.left) / r.width) * W;
    };
    const down = (e) => {
      if (e.target === c && (e.key.startsWith("Arrow") || e.key === " ")) e.preventDefault();
      held.add(e.key);
      if (e.key === "Enter" && e.target === c) restart();
    };
    const up = (e) => held.delete(e.key);

    c.addEventListener("pointermove", point);
    c.addEventListener("pointerdown", restart);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      c.removeEventListener("pointermove", point);
      c.removeEventListener("pointerdown", restart);
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      document.body.style.overflow = "";
    };
  }, [open, run]);

  return (
    <dialog ref={dialog} className="arcade" onClose={() => setOpen(false)} aria-label="Bug Blaster mini game">
      <div className="arcade-head">
        <h2>Bug Blaster</h2>
        <button className="button small ghost" onClick={() => setOpen(false)}>Close</button>
      </div>
      <canvas ref={canvas} width={W} height={H} tabIndex={0} />
      <p>Move with the mouse, touch or arrow keys. Your ship fires on its own.</p>
    </dialog>
  );
}
