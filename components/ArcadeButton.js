"use client";

export default function ArcadeButton() {
  return (
    <button className="button ghost" onClick={() => window.dispatchEvent(new Event("open-arcade"))}>
      🕹️ Play Bug Blaster
    </button>
  );
}
