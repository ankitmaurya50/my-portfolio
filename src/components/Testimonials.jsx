import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ENGAGEMENT_MODELS } from '../data/portfolioData';

export default function Testimonials() {
  return (
    <section className="section section--compact" aria-label="Ways to work together">
      <div className="container">
        <motion.div
          className="section-header section-header--center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">Working Options</span>
          <h2 className="section-title">Flexible ways to hire me.</h2>
          <p className="section-subtitle">
            Pick what fits your project — a single fixed build, ongoing monthly help, or
            a quick turnaround task.
          </p>
        </motion.div>

        <div className="testimonials-grid">
          {ENGAGEMENT_MODELS.map((item, idx) => (
            <motion.article
              key={item.title}
              className="testimonial-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <span
                className="badge badge--accent"
                style={{ width: 'fit-content', marginBottom: 16, fontSize: '0.74rem' }}
              >
                {item.tag}
              </span>
              <h3 style={{ fontSize: '1.22rem', marginBottom: 10 }}>{item.title}</h3>
              <p className="testimonial-card__quote" style={{ color: 'var(--text-secondary)' }}>
                {item.description}
              </p>

              <ul
                style={{
                  listStyle: 'none',
                  margin: 'auto 0 0',
                  padding: '16px 0 0',
                  borderTop: '1px solid var(--border)',
                  display: 'grid',
                  gap: 8,
                }}
              >
                {item.points.map((point) => (
                  <li
                    key={point}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <Check
                      size={15}
                      style={{ color: 'var(--accent-strong)', flexShrink: 0, marginTop: 4 }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
