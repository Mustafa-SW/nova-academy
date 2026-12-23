"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { sections } from "@/data/nova";
import { blip } from "./sound";

const KONAMI = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft",
  "arrowright", "arrowleft", "arrowright", "b", "a"];

// Crosshair cursor, 3D card tilt, hover sounds, toasts and the cheat code.
export default function GameFX() {
  const cursor = useRef(null);
  const pathname = usePathname();
  const found = useRef(new Set(["home"]));
  const timer = useRef(null);
  const [toast, setToast] = useState(null);

  const notify = (title, text) => {
    clearTimeout(timer.current);
    setToast({ title, text });
    timer.current = setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tilted = null, hovered = null, keys = [];

    const reset = () => {
      tilted?.style.removeProperty("--rx");
      tilted?.style.removeProperty("--ry");
      tilted = null;
    };
    const move = (e) => {
      if (!fine) return;
      const c = cursor.current;
      c.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      c.classList.add("visible");
      c.classList.toggle("locked", !!e.target.closest?.("a, button"));
      const card = e.target.closest?.("[data-tilt]");
      if (card !== tilted) reset();
      if (card && !still) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
        card.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
        tilted = card;
      }
    };
    const over = (e) => {
      const el = e.target.closest?.("a, button");
      if (el && el !== hovered) blip(320, 0.04);
      hovered = el;
    };
    const click = (e) => e.target.closest?.("a, button") && blip(520, 0.1, 2);
    const leave = () => { cursor.current?.classList.remove("visible"); reset(); };
    const key = (e) => {
      keys = [...keys, e.key.toLowerCase()].slice(-KONAMI.length);
      if (keys.join() === KONAMI.join()) {
        const on = document.documentElement.classList.toggle("godmode");
        notify("Cheat code accepted", on ? "God mode on" : "God mode off");
        blip(220, 0.4, 4);
        keys = [];
      }
    };

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.addEventListener("click", click);
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("click", click);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("keydown", key);
    };
  }, []);

  // Announce each section the first time the visitor reaches it.
  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const id = entry.target.id;
        if (!entry.isIntersecting || found.current.has(id)) continue;
        found.current.add(id);
        const label = sections.find((s) => s.id === id).label;
        const all = found.current.size === sections.length;
        notify(all ? "100% complete" : "Zone discovered",
          all ? "You explored the whole nova space" : `${label} (${found.current.size}/${sections.length})`);
        blip(660, 0.15);
      }
    }, { rootMargin: "-45% 0px -45% 0px" });
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <div ref={cursor} className="cursor" aria-hidden="true" />
      <div className="toast-area" role="status">
        {toast && (
          <div className="toast" key={toast.text}>
            <strong>{toast.title}</strong>
            <span>{toast.text}</span>
          </div>
        )}
      </div>
    </>
  );
}
