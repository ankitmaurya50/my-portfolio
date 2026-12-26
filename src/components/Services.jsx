import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Database,
  Globe,
  Layers,
  Layout,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const ICON_MAP = {
  Layers,
  Layout,
  Globe,
  Database,
};

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">Services</span>
          <h2 className="section-title">What I can build for you.</h2>
          <p className="section-subtitle">
            One developer for design implementation, frontend, backend APIs, and
            deployment — whether it’s a quick landing page or a full web app.
          </p>
        </motion.div>

        <div className="services-grid">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Layers;
            return (
              <motion.article
                key={service.id}
                className="service-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <div className="service-card__top">
                  <div className="service-card__icon">
                    <Icon size={22} />
                  </div>
                  <span className="service-card__index">{service.index}</span>
                </div>

                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>

                <ul className="service-card__list">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-card__footer">
                  <span className="service-card__meta">Est. {service.timeline}</span>
                  <button
                    type="button"
                    className="service-card__cta"
                    onClick={() => onSelectService(service.serviceValue)}
                  >
                    Ask about this <ArrowRight size={15} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
