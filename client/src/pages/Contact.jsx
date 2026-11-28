import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Reveal from '../components/Reveal';

const initialContact = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(initialContact);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please enter a subject.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please enter a message (at least 10 characters).';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData({
      ...formData,
      ticketId: `VH-${Math.floor(1000 + Math.random() * 9000)}`,
    });
  };

  const handleReset = () => {
    setFormData(initialContact);
    setErrors({});
    setSubmittedData(null);
  };

  return (
    <main className="container page-section">
      <Reveal>
        <div style={styles.headerBlock}>
          <div className="section-pill">
            <span className="section-pill-dot" />
            Get In Touch
          </div>
          <h1 style={styles.title}>Contact VeloceHub</h1>
          <p style={styles.subtitle}>
            Planning a dealership campaign, track-day media pass, or custom rolling shoot?
            Reach out to our GCC coordination team.
          </p>
        </div>
      </Reveal>

      <div style={styles.grid}>
        <Reveal delay={0.06}>
          <aside className="bento-card" style={styles.infoPanel}>
          <h2 style={styles.infoHeading}>Regional Studio Hubs</h2>
          <p style={styles.infoText}>
            We connect car owners, collectors, and automotive brands with verified visual
            creators across the Eastern Province, Bahrain, Riyadh, and Jeddah.
          </p>

          <div style={styles.hubList}>
            <div style={styles.hubItem}>
              <span style={styles.hubDot} />
              <div>
                <div style={styles.hubCity}>Khobar &amp; Dammam</div>
                <div style={styles.hubDesc}>Corniche rollings &amp; coastal golden hour</div>
              </div>
            </div>

            <div style={styles.hubItem}>
              <span style={styles.hubDot} />
              <div>
                <div style={styles.hubCity}>Manama, Bahrain</div>
                <div style={styles.hubDesc}>BIC circuit coverage &amp; Seef night shoots</div>
              </div>
            </div>

            <div style={styles.hubItem}>
              <span style={styles.hubDot} />
              <div>
                <div style={styles.hubCity}>Riyadh &amp; Jeddah</div>
                <div style={styles.hubDesc}>KAFD editorial sets &amp; Diriyah events</div>
              </div>
            </div>
          </div>

          <div className="bento-tile" style={styles.directCard}>
            <div style={{ fontSize: '1.25rem', color: '#9ca3af' }}>Direct Dispatch Email</div>
            <div style={{ fontSize: '1.55rem', fontWeight: 700, color: '#ffffff' }}>
              bookings@velocehub.com
            </div>
            <div style={{ fontSize: '1.25rem', color: '#d1d5db', marginTop: '0.4rem' }}>
              ● Typical response under 2 hours
            </div>
          </div>
          </aside>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="bento-card" style={styles.formPanel}>
            {submittedData ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={styles.successBox}
              >
              <div className="section-pill" style={{ marginBottom: '1.6rem' }}>
                <span className="section-pill-dot" />
                Message Received ({submittedData.ticketId})
              </div>
              <h2 style={styles.successTitle}>Thanks, {submittedData.name}.</h2>
              <p style={styles.successText}>
                We have received your inquiry regarding{' '}
                <strong style={{ color: '#ffffff' }}>{submittedData.subject}</strong> and will
                reply to <strong style={{ color: '#ffffff' }}>{submittedData.email}</strong> shortly.
              </p>

              <div className="bento-tile" style={styles.quoteBox}>
                “{submittedData.message}”
              </div>

              <div style={styles.successActions}>
                <button type="button" onClick={handleReset} className="btn-white">
                  Send Another Message
                </button>
                <Link to="/explore" className="btn-dark">
                  Explore Creators
                </Link>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div style={styles.twoCol}>
                <div>
                  <label htmlFor="contact-name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    className="dark-input"
                    placeholder="Zaid Al-Mansoor"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <p className="form-error">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    className="dark-input"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <p className="form-error">{errors.email}</p>}
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  className="dark-input"
                  placeholder="e.g., Dealership Launch Shoot in Khobar"
                  value={formData.subject}
                  onChange={handleChange}
                />
                {errors.subject && <p className="form-error">{errors.subject}</p>}
              </div>

              <div style={{ marginBottom: '2.6rem' }}>
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  className="dark-textarea"
                  placeholder="Share your vehicle details, city, preferred date, and deliverables..."
                  value={formData.message}
                  onChange={handleChange}
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              <button type="submit" className="btn-white">
                Send Message →
              </button>
            </form>
          )}
          </div>
        </Reveal>
      </div>
    </main>
  );
}

const styles = {
  headerBlock: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(3.6rem, 4.6vw, 5.4rem)',
    fontWeight: 400,
    color: '#F2EFE9',
    marginBottom: '1rem',
    lineHeight: 1.04,
  },
  subtitle: {
    fontSize: '1.55rem',
    color: '#969696',
    maxWidth: '58rem',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(32rem, 1fr))',
    gap: '2.4rem',
    alignItems: 'start',
  },
  infoPanel: {
    padding: '3rem',
  },
  infoHeading: {
    fontSize: '2.1rem',
    fontWeight: 700,
    color: '#ffffff',
    marginBottom: '1rem',
  },
  infoText: {
    fontSize: '1.48rem',
    color: '#9ca3af',
    lineHeight: 1.65,
    marginBottom: '2.4rem',
  },
  hubList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.6rem',
    marginBottom: '2.6rem',
  },
  hubItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1.2rem',
  },
  hubDot: {
    width: '0.85rem',
    height: '0.85rem',
    borderRadius: '50%',
    background: '#ffffff',
    marginTop: '0.65rem',
    flexShrink: 0,
  },
  hubCity: {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#ffffff',
  },
  hubDesc: {
    fontSize: '1.35rem',
    color: '#9ca3af',
  },
  directCard: {
    padding: '1.8rem',
  },
  formPanel: {
    padding: '3.2rem',
  },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(21rem, 1fr))',
    gap: '1.8rem',
    marginBottom: '2rem',
  },
  successBox: {
    textAlign: 'center',
    padding: '2rem 1rem',
  },
  successTitle: {
    fontSize: '2.6rem',
    fontWeight: 800,
    color: '#ffffff',
    marginBottom: '1rem',
  },
  successText: {
    fontSize: '1.5rem',
    color: '#9ca3af',
    marginBottom: '2rem',
  },
  quoteBox: {
    padding: '1.6rem 2rem',
    color: '#d1d5db',
    fontStyle: 'italic',
    fontSize: '1.45rem',
    marginBottom: '2.4rem',
  },
  successActions: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '1.2rem',
  },
};
