import Image from "next/image";
import Section from "./Section";
import { brand, courses } from "@/data/nova";

export default function Courses() {
  return (
    <Section id="courses" title="Courses">
      <div className="course-grid">
        {courses.map((c, i) => {
          const msg = encodeURIComponent(`Hi Nova Academy, I want to register for ${c.name}.`);
          return (
            <article key={c.id} className="panel course" data-tilt>
              <Image src={c.image} alt={`${c.name} course`} width={800} height={450} />
              <h3>{i + 1}. {c.name}</h3>
              <ul className="checks">{c.topics.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="buy">
                <a className="button" href={`https://wa.me/${brand.whatsappNumber}?text=${msg}`} target="_blank" rel="noopener noreferrer">
                  Register Now
                </a>
                <p className="price">
                  <span className="sr-only">Was {c.oldPrice}, now {c.price}.</span>
                  <s aria-hidden="true">{c.oldPrice}</s> <b aria-hidden="true">{c.price}</b>
                </p>
                <p className="offer">{c.offer}</p>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
