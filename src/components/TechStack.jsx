import { TECH_STACK } from '../data/portfolioData';

export default function TechStack() {
  return (
    <section className="stack-strip" aria-label="Technologies I work with">
      <p className="stack-strip__label">Tools &amp; stack I use daily</p>
      <div className="marquee">
        <div className="marquee__track">
          {TECH_STACK.map((tech) => (
            <span key={tech} className="stack-pill">
              <span className="stack-pill__dot" />
              {tech}
            </span>
          ))}
        </div>
        <div className="marquee__track" aria-hidden="true">
          {TECH_STACK.map((tech) => (
            <span key={`dup-${tech}`} className="stack-pill">
              <span className="stack-pill__dot" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
