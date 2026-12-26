import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import './styles/sections.css';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Services from './components/Services';
import Projects from './components/Projects';
import Process from './components/Process';
import About from './components/About';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedService, setSelectedService] = useState('');
  const [toast, setToast] = useState('');

  const handleSelectService = (serviceValue) => {
    setSelectedService(serviceValue);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__portfolioToastTimer);
    window.__portfolioToastTimer = window.setTimeout(() => setToast(''), 2600);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <div className="ambient-bg" aria-hidden="true">
          <div className="ambient-grid" />
          <div className="ambient-glow ambient-glow--one" />
          <div className="ambient-glow ambient-glow--two" />
        </div>

        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main className="page-content">
          <Hero theme={theme} />
          <TechStack />
          <Services onSelectService={handleSelectService} />
          <Projects onRequestSimilar={handleSelectService} />
          <Process />
          <About />
          <Testimonials />
          <FAQ />
          <Contact selectedService={selectedService} onNotify={showToast} />
        </main>

        <Footer onSelectService={handleSelectService} />

        <AnimatePresence>
          {toast && (
            <motion.div
              className="toast"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              role="status"
              aria-live="polite"
            >
              <Check size={16} style={{ color: 'var(--accent-strong)' }} />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
