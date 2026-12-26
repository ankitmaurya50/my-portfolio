import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Mail, MessageCircle, Terminal } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';

const HeroScene = lazy(() => import('./HeroScene'));

export default function Hero({ theme }) {
  const whatsappUrl = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    PROFILE.whatsappPrefill
  )}`;

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero__grid">
          {/* Left Column */}
          <div>
            <motion.div
              className="hero__badge-row"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="badge badge--accent">
                <span className="pulse-dot" />
                {PROFILE.availability}
              </span>
              <span className="badge">{PROFILE.responseTime}</span>
            </motion.div>

            <motion.h1
              className="hero__title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              Full-stack websites &amp;{' '}
              <span className="hero__title-accent">web apps</span> built to work
              fast.
            </motion.h1>

            <motion.p
              className="hero__desc"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
            >
              Hi, I’m <strong>{PROFILE.fullName}</strong> — a freelance web developer
              working with <strong>React, Next.js, Node.js, and Laravel</strong>. I build
              business websites, admin panels, responsive UIs, and REST APIs with
              Stripe/Razorpay integration.
            </motion.p>

            <motion.div
              className="hero__cta-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
            >
              <a href="#contact" className="btn btn--primary btn--lg">
                Start a Project <ArrowRight size={17} />
              </a>
              <a href="#work" className="btn btn--secondary btn--lg">
                See My Work
              </a>
            </motion.div>

            <motion.div
              className="hero__quick-row"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="hero__quick-link"
              >
                <MessageCircle size={16} />
                {PROFILE.whatsappDisplay}
              </a>
              <a href={`mailto:${PROFILE.email}`} className="hero__quick-link">
                <Mail size={16} />
                {PROFILE.email}
              </a>
            </motion.div>

            <motion.div
              className="hero__metrics"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38 }}
            >
              {HERO_METRICS.map((item) => (
                <div key={item.label}>
                  <div className="metric__value">{item.value}</div>
                  <div className="metric__label">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Frame */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
          >
            <div className="hero-visual__bar">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>ankit.dev / canvas</span>
              <span>three.js</span>
            </div>

            <div className="hero-visual__stage">
              <Suspense
                fallback={
                  <div className="hero-fallback" aria-hidden="true">
                    <div className="hero-fallback__orb">Loading…</div>
                  </div>
                }
              >
                <HeroScene theme={theme} />
              </Suspense>

              <div className="floating-chip floating-chip--top">
                <Terminal size={16} />
                <div>
                  <div>Full-Stack Dev</div>
                  <div className="floating-chip__sub">Frontend + Backend APIs</div>
                </div>
              </div>

              <div className="floating-chip floating-chip--bottom">
                <Code2 size={16} />
                <div>
                  <div>React · Node · Laravel</div>
                  <div className="floating-chip__sub">Ready for Vercel</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
