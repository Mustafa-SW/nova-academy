import Section from "./Section";
import { policies } from "@/data/nova";

function Block({ b }) {
  if (b.h) return <h4>{b.h}</h4>;
  if (b.p) return <p>{b.p}</p>;
  if (b.ul) return <ul>{b.ul.map((t) => <li key={t}>{t}</li>)}</ul>;
  return (
    <ol>{b.ol.map(([lead, rest]) => <li key={lead}><strong>{lead}</strong>{rest}</li>)}</ol>
  );
}

export default function Terms() {
  return (
    <Section id="terms" title="Terms and Conditions">
      <div className="policies">
        {policies.map((p) => (
          <details key={p.id} className="panel policy">
            <summary>
              <span>{p.title}</span>
              <small>Last Updated: {p.updated}</small>
            </summary>
            <div className="policy-body">
              {p.blocks.map((b, i) => <Block key={i} b={b} />)}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
