import Image from "next/image";
import Section from "./Section";
import ArcadeButton from "./ArcadeButton";
import { brand, whyJoin } from "@/data/nova";

export default function Home() {
  return (
    <Section id="home">
      <div className="horizon" aria-hidden="true"><div className="sun" /><div className="floor" /></div>
      {/* Grid stretches both panels to the same height */}
      <div className="split home-split">
        <div className="panel intro">
          <div>
            <Image className="logo-mark" src="/images/logo-mark.png" alt="Nova Academy logo" width={80} height={50} />
            <h1 className="glitch" data-text={brand.name}>{brand.name}</h1>
            <p className="lead">{brand.description}</p>
          </div>
          <div className="actions">
            <a className="button" href="#courses">Explore courses</a>
            <ArcadeButton />
          </div>
        </div>

        <div className="panel trophies">
          <h2>Why Join?</h2>
          <ul>
            {whyJoin.map((w, i) => (
              <li key={w.text} style={{ "--i": i }}>
                <span className="trophy" aria-hidden="true">{w.icon}</span>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
          <Image className="skills-gif" src="/images/level-up.gif" width={640} height={300} unoptimized
            alt="Animated progress bar filling up: Level up your future" />
        </div>
      </div>
    </Section>
  );
}
