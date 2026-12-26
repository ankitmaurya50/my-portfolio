import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolioData';

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">Process</span>
          <h2 className="section-title">How we go from idea to live site.</h2>
          <p className="section-subtitle">
            Simple steps, clear pricing upfront, and preview links at each stage so
            you can check everything before launch.
          </p>
        </motion.div>

        <div className="process-grid">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.article
              key={item.step}
              className="process-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <span className="process-card__step">Step {item.step}</span>
              <h3 className="process-card__title">{item.title}</h3>
              <p className="process-card__desc">{item.description}</p>
              <div className="process-card__duration">{item.duration}</div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
