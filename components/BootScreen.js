"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { brand } from "@/data/nova";

export default function BootScreen() {
  const pathname = usePathname();
  const [state, setState] = useState("on"); // on -> leaving -> off
  const button = useRef(null);

  const start = () => {
    try { sessionStorage.setItem("booted", "1"); } catch {}
    setState("leaving");
    setTimeout(() => {
      document.documentElement.dataset.booted = "1";
      document.body.style.overflow = "";
      window.dispatchEvent(new Event("booted"));
      setState("off");
    }, 500);
  };

  useEffect(() => {
    if (document.documentElement.dataset.booted || pathname !== "/") {
      document.documentElement.dataset.booted = "1";
      setState("off");
      return;
    }
    document.body.style.overflow = "hidden";
    button.current?.focus();
    const onKey = (e) => e.key === "Escape" && start();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // Only decided on the first page load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (state === "off") return null;
  return (
    <div className={`boot ${state}`} role="dialog" aria-modal="true" aria-label="Start screen">
      <Image className="boot-logo" src="/images/logo-mark.png" alt="" width={80} height={50} priority />
      <p className="boot-name">{brand.name}</p>
      <div className="boot-bar"><span /></div>
      <button ref={button} className="boot-start" onClick={start}>Press start</button>
      <p className="boot-hint">Click, or press Enter</p>
    </div>
  );
}
