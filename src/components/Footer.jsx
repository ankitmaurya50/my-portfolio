import { ArrowUp, Github, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';
import { PROFILE, SERVICES } from '../data/portfolioData';

export default function Footer({ onSelectService }) {
  const year = new Date().getFullYear();
  const whatsappUrl = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    PROFILE.whatsappPrefill
  )}`;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <a href="#top" className="brand">
              <span className="brand__mark">{PROFILE.monogram}</span>
              <span>
                {PROFILE.brandName.split('.')[0]}
                <span className="brand__dot">.{PROFILE.brandName.split('.')[1] || 'dev'}</span>
              </span>
            </a>
            <p className="footer__desc">
              Freelance web developer working on React, Next.js, Node.js, and Laravel
              projects. Based in India, available remotely.
            </p>
            <div className="social-row">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="icon-btn"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
              <a
                href={PROFILE.phoneHref}
                className="icon-btn"
                aria-label="Phone"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4>Links</h4>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#work">Projects</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Services</h4>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#contact"
                    onClick={() => onSelectService(s.serviceValue)}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>Contact</h4>
            <ul>
              <li><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
              <li><a href={PROFILE.phoneHref}>{PROFILE.phoneDisplay}</a></li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  WhatsApp Chat
                </a>
              </li>
              <li>
                <span style={{ color: 'var(--accent-strong)', fontSize: '0.86rem' }}>
                  ● {PROFILE.availabilityShort}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {PROFILE.fullName} ({PROFILE.brandName})</span>
          <a
            href="#top"
            className="btn btn--ghost btn--sm"
            aria-label="Back to top"
          >
            Top <ArrowUp size={14} />
          </a>
        </div>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="floating-wa"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </footer>
  );
}
