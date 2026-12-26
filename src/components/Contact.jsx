import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, SERVICES } from '../data/portfolioData';

const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  service: z.string().trim().min(1, 'Please select a service.'),
  budget: z
    .string()
    .trim()
    .min(2, 'Please enter your budget (e.g. ₹25,000 or $500).'),
  message: z
    .string()
    .trim()
    .min(12, 'Please write a short note about your project (min 12 chars).'),
});

function createZodResolver(schema) {
  return async (values) => {
    const result = schema.safeParse(values);
    if (result.success) {
      return { values: result.data, errors: {} };
    }
    const errors = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0];
      if (field && !errors[field]) {
        errors[field] = { type: issue.code, message: issue.message };
      }
    }
    return { values: {}, errors };
  };
}

export default function Contact({ selectedService, onNotify }) {
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY;

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: createZodResolver(inquirySchema),
    defaultValues: {
      name: '',
      email: '',
      service: SERVICES[0].serviceValue,
      budget: '',
      message: '',
    },
  });

  useEffect(() => {
    if (selectedService) {
      setValue('service', selectedService, { shouldValidate: true });
    }
  }, [selectedService, setValue]);

  const buildBriefText = (data) =>
    [
      `Hi ${PROFILE.fullName}, I want to discuss a project:`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Service: ${data.service}`,
      `Budget: ${data.budget}`,
      `Details: ${data.message}`,
    ].join('\n');

  const openWhatsAppWithData = (data) => {
    const url = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
      buildBriefText(data)
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const openMailWithData = (data) => {
    const subject = `Project Inquiry: ${data.service} (${data.name})`;
    const url = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildBriefText(data))}`;
    window.location.href = url;
  };

  const onSubmit = async (data) => {
    setStatus({ type: 'idle', message: '' });

    if (web3FormsKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `New Inquiry — ${data.service} (${data.name})`,
            from_name: `${PROFILE.brandName}`,
            ...data,
          }),
        });
        const json = await res.json();
        if (json.success) {
          setStatus({
            type: 'success',
            message: 'Thanks! I got your message and will reply soon.',
          });
          reset({
            name: '',
            email: '',
            service: data.service,
            budget: data.budget,
            message: '',
          });
          onNotify('Message sent');
          return;
        }
        throw new Error(json.message || 'Submission failed');
      } catch {
        setStatus({
          type: 'error',
          message:
            'Could not send automatically right now. Use the WhatsApp or Email button below instead.',
        });
        return;
      }
    }

    openWhatsAppWithData(data);
    setStatus({
      type: 'success',
      message:
        'Opened WhatsApp with your project details ready to send. You can also use "Send via Email".',
    });
    onNotify('Opening WhatsApp...');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify('Email copied');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(`Copy manually: ${PROFILE.email}`);
    }
  };

  const whatsappDirect = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    PROFILE.whatsappPrefill
  )}`;

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-grid">
          {/* Left: Direct Channels */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">Contact</span>
            <h2 className="contact-info__title">Let’s talk about your project.</h2>
            <p className="contact-info__desc">
              Send a short message about what you’re building or want fixed. I’ll get
              back with a clear estimate and timeline.
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <a href={`mailto:${PROFILE.email}`} className="contact-method__left">
                  <div className="contact-method__icon">
                    <Mail size={19} />
                  </div>
                  <div>
                    <div className="contact-method__label">Email</div>
                    <div className="contact-method__value">{PROFILE.email}</div>
                  </div>
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              <a
                href={whatsappDirect}
                target="_blank"
                rel="noreferrer"
                className="contact-method"
              >
                <div className="contact-method__left">
                  <div className="contact-method__icon contact-method__icon--wa">
                    <MessageCircle size={19} />
                  </div>
                  <div>
                    <div className="contact-method__label">WhatsApp</div>
                    <div className="contact-method__value">{PROFILE.whatsappDisplay}</div>
                  </div>
                </div>
                <span className="badge badge--accent" style={{ fontSize: '0.72rem' }}>
                  Chat
                </span>
              </a>

              <a href={PROFILE.phoneHref} className="contact-method">
                <div className="contact-method__left">
                  <div className="contact-method__icon">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="contact-method__label">Phone</div>
                    <div className="contact-method__value">{PROFILE.phoneDisplay}</div>
                  </div>
                </div>
                <span className="badge" style={{ fontSize: '0.72rem' }}>
                  Call
                </span>
              </a>
            </div>

            <div className="contact-meta">
              <span>
                <MapPin size={15} /> {PROFILE.location}
              </span>
              <span>
                <Clock size={15} /> {PROFILE.responseTime}
              </span>
            </div>

            <div className="social-row">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="GitHub profile"
              >
                <Github size={17} />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={17} />
              </a>
            </div>
          </motion.div>

          {/* Right: Validated Inquiry Form */}
          <motion.div
            className="form-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    type="text"
                    className="input"
                    placeholder="Your name"
                    {...register('name')}
                  />
                  {errors.name && <span className="field-error">{errors.name.message}</span>}
                </div>

                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    className="input"
                    placeholder="you@email.com"
                    {...register('email')}
                  />
                  {errors.email && <span className="field-error">{errors.email.message}</span>}
                </div>

                <div className="field">
                  <label htmlFor="service">What do you need?</label>
                  <select id="service" className="select" {...register('service')}>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.serviceValue}>
                        {s.serviceValue}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <span className="field-error">{errors.service.message}</span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="budget">Estimated budget</label>
                  <input
                    id="budget"
                    type="text"
                    className="input"
                    placeholder="e.g. ₹25,000 or $500"
                    {...register('budget')}
                  />
                  {errors.budget && <span className="field-error">{errors.budget.message}</span>}
                </div>

                <div className="field field--full">
                  <label htmlFor="message">Project details</label>
                  <textarea
                    id="message"
                    className="textarea"
                    placeholder="Briefly describe what you want to build, features needed, or any reference link..."
                    {...register('message')}
                  />
                  {errors.message && (
                    <span className="field-error">{errors.message.message}</span>
                  )}
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={16} />
                </button>

                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => openMailWithData(getValues())}
                >
                  <Mail size={16} /> Send via Email
                </button>
              </div>

              <p className="form-note">
                {web3FormsKey
                  ? 'Form goes directly to my email inbox.'
                  : 'Clicking Send Message opens WhatsApp with your details filled in (or click Send via Email).'}
              </p>

              {status.type !== 'idle' && (
                <div
                  className={`form-alert ${
                    status.type === 'success' ? 'form-alert--success' : 'form-alert--error'
                  }`}
                  role="status"
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} style={{ color: 'var(--accent-strong)', flexShrink: 0 }} />
                  ) : (
                    <AlertCircle size={18} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                  )}
                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
