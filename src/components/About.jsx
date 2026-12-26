import { motion } from 'framer-motion';
import { ArrowRight, Code2, Gauge, MessageSquare, Wrench } from 'lucide-react';
import { ABOUT_PILLARS, PROFILE } from '../data/portfolioData';

const ICON_MAP = {
  Gauge,
  Code2,
  MessageSquare,
  Wrench,
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <motion.div
            className="about-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">About</span>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.25rem)' }}>
              A developer who cares about both UI and backend.
            </h2>
            <p>
              I build web apps, business sites, and admin dashboards for founders, local
              businesses, and teams who want things done properly without agency overhead.
            </p>
            <p>
              My regular stack includes React, Next.js, Node.js/Express, Laravel, MongoDB,
              and PostgreSQL — along with real-world integrations like Razorpay, Stripe,
              Firebase Auth, Excel import/export, and WhatsApp Cloud API.
            </p>

            <div className="about-list">
              <span className="tag">Remote Freelancing</span>
              <span className="tag">Fixed / Milestone Pricing</span>
              <span className="tag">Direct WhatsApp Chat</span>
              <span className="tag">GitHub Source Handover</span>
            </div>

            <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a href="#contact" className="btn btn--primary">
                Discuss Your Project <ArrowRight size={16} />
              </a>
              <span className="badge" style={{ height: 46 }}>
                {PROFILE.location}
              </span>
            </div>
          </motion.div>

          <div className="pillars-grid">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = ICON_MAP[pillar.icon] || Code2;
              return (
                <motion.div
                  key={pillar.title}
                  className="pillar-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <div className="pillar-card__icon">
                    <Icon size={19} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
