"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { brand, sections } from "@/data/nova";
import { setSound, blip } from "./sound";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);
  const [soundOn, setSoundOn] = useState(false);

  // Scroll position drives both the highlighted tab and the XP bar.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 1;
      setProgress(ratio);
      let current = sections[0].id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActive(ratio > 0.998 ? sections[sections.length - 1].id : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toggleSound = () => {
    setSound(!soundOn);
    setSoundOn(!soundOn);
    if (!soundOn) blip(440, 0.15, 2);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link href="/#home" className="brand" aria-label={`${brand.name}, home`}>
          <Image src="/images/logo-mark.png" alt="" width={80} height={50} priority />
        </Link>
        <nav aria-label="Main">
          {sections.map(({ id, label }) => (
            <Link key={id} href={`/#${id}`} className={active === id ? "active" : ""}>{label}</Link>
          ))}
        </nav>
        <button className="sound" onClick={toggleSound} aria-pressed={soundOn}>
          {soundOn ? "🔊" : "🔇"} <span>Sound</span>
        </button>
      </div>
      <div className="xp" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
    </header>
  );
}
