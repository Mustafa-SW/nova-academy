import Image from "next/image";
import Section from "./Section";
import { brand } from "@/data/nova";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="split about-split">
        <div className="logo-panel" data-tilt>
          <Image src="/images/logo-full.png" alt="Nova Academy logo" width={600} height={420} />
        </div>
        <div className="panel about-text">
          <p>{brand.about}</p>
        </div>
      </div>
    </Section>
  );
}
