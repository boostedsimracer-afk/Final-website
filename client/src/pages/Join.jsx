import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Reveal from '../components/Reveal';

const initialForm = {
  name: '',
  handle: '',
  city: '',
  specialty: '',
  portfolioUrl: '',
  bio: '',
};

export default function Join() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedProfile, setSubmittedProfile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!formData.handle.trim()) {
      newErrors.handle = 'Please enter your creator handle (e.g., @yourhandle).';
    }

    if (!formData.city) {
      newErrors.city = 'Please select your primary hub city.';
    }

    if (!formData.specialty.trim()) {
      newErrors.specialty = 'Please enter your photography or video specialty.';
    }

    const urlValue = formData.portfolioUrl.trim();
    if (!urlValue) {
      newErrors.portfolioUrl = 'Please provide a portfolio or Instagram URL.';
    } else if (!/^https?:\/\/.+\..+/.test(urlValue)) {
      newErrors.portfolioUrl = 'Enter a valid URL starting with http:// or https://';
    }

    if (!formData.bio.trim() || formData.bio.trim().length < 20) {
      newErrors.bio = 'Please write a short bio (at least 20 characters).';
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

    const normalizedHandle = formData.handle.trim().startsWith('@')
      ? formData.handle.trim()
      : `@${formData.handle.trim()}`;

    setSubmittedProfile({
      ...formData,
      handle: normalizedHandle,
    });
  };

  const handleReset = () => {
    setFormData(initialForm);
    setErrors({});
    setSubmittedProfile(null);
  };

  return (
    <main className="container page-section">
      <div style={styles.wrapper}>
        <Reveal>
          <div style={styles.headerBlock}>
            <div className="section-pill">
              <span className="section-pill-dot" />
              Creator Onboarding
            </div>
            <h1 style={styles.title}>Join VeloceHub as a Creator</h1>
            <p style={styles.subtitle}>
              Showcase your automotive photography and 4K rolling reels to car collectors,
              dealerships, and motorsport enthusiasts across the GCC.
            </p>
          </div>
        </Reveal>

        {submittedProfile ? (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="bento-card"
            style={styles.successCard}
          >
            <div className="section-pill" style={{ marginBottom: '1.6rem' }}>
              <span className="section-pill-dot" />
              Application Submitted
            </div>
            <h2 style={styles.successTitle}>Welcome aboard, {submittedProfile.name}.</h2>
            <p style={styles.successText}>
              Your creator profile has been received for verification. Summary below:
            </p>

            <div className="bento-tile" style={styles.previewBox}>
              <div style={styles.previewRow}>
                <span style={styles.previewLabel}>Handle</span>
                <span style={styles.previewValue}>{submittedProfile.handle}</span>
              </div>
              <div style={styles.previewRow}>
                <span style={styles.previewLabel}>Hub City</span>
                <span style={styles.previewValue}>{submittedProfile.city}</span>
              </div>
              <div style={styles.previewRow}>
                <span style={styles.previewLabel}>Specialty</span>
                <span style={styles.previewValue}>{submittedProfile.specialty}</span>
              </div>
              <div style={styles.previewRow}>
                <span style={styles.previewLabel}>Portfolio</span>
                <span style={styles.previewValue}>{submittedProfile.portfolioUrl}</span>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <span style={styles.previewLabel}>Bio</span>
                <p style={{ color: '#d1d5db', fontSize: '1.4rem', marginTop: '0.4rem' }}>
                  {submittedProfile.bio}
                </p>
              </div>
            </div>

            <div style={styles.successActions}>
              <Link to="/explore" className="btn-white">
                Explore Creators ↗
              </Link>
              <button type="button" onClick={handleReset} className="btn-dark">
                Submit Another Application
              </button>
            </div>
          </motion.div>
        ) : (
          <Reveal delay={0.08}>
            <form onSubmit={handleSubmit} className="bento-card" style={styles.formCard} noValidate>
            <div style={styles.twoCol}>
              <div>
                <label htmlFor="join-name" className="form-label">
                  Full Name
                </label>
                <input
                  id="join-name"
                  type="text"
                  name="name"
                  className="dark-input"
                  placeholder="e.g., Salman Al-Qahtani"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="join-handle" className="form-label">
                  Creator Handle
                </label>
                <input
                  id="join-handle"
                  type="text"
                  name="handle"
                  className="dark-input"
                  placeholder="e.g., @salman_rollers"
                  value={formData.handle}
                  onChange={handleChange}
                />
                {errors.handle && <p className="form-error">{errors.handle}</p>}
              </div>
            </div>

            <div style={styles.twoCol}>
              <div>
                <label htmlFor="join-city" className="form-label">
                  City Hub
                </label>
                <select
                  id="join-city"
                  name="city"
                  className="dark-select"
                  value={formData.city}
                  onChange={handleChange}
                >
                  <option value="">Select your city...</option>
                  <option value="Khobar">Khobar</option>
                  <option value="Manama">Manama</option>
                  <option value="Riyadh">Riyadh</option>
                  <option value="Jeddah">Jeddah</option>
                </select>
                {errors.city && <p className="form-error">{errors.city}</p>}
              </div>

              <div>
                <label htmlFor="join-specialty" className="form-label">
                  Specialty
                </label>
                <input
                  id="join-specialty"
                  type="text"
                  name="specialty"
                  className="dark-input"
                  placeholder="e.g., Highway Rollings & 4K Reels"
                  value={formData.specialty}
                  onChange={handleChange}
                />
                {errors.specialty && <p className="form-error">{errors.specialty}</p>}
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label htmlFor="join-portfolio" className="form-label">
                Portfolio URL
              </label>
              <input
                id="join-portfolio"
                type="url"
                name="portfolioUrl"
                className="dark-input"
                placeholder="https://instagram.com/yourprofile"
                value={formData.portfolioUrl}
                onChange={handleChange}
              />
              {errors.portfolioUrl && <p className="form-error">{errors.portfolioUrl}</p>}
            </div>

            <div style={{ marginBottom: '2.6rem' }}>
              <label htmlFor="join-bio" className="form-label">
                Creator Bio &amp; Camera Gear
              </label>
              <textarea
                id="join-bio"
                name="bio"
                rows="4"
                className="dark-textarea"
                placeholder="Tell clients about your automotive shooting style, camera body, lenses, and favorite locations..."
                value={formData.bio}
                onChange={handleChange}
              />
              {errors.bio && <p className="form-error">{errors.bio}</p>}
            </div>

            <div style={styles.submitRow}>
              <span style={{ fontSize: '1.3rem', color: '#9ca3af' }}>
                Verified profiles appear in the Explore directory within 24 hours.
              </span>
              <button type="submit" className="btn-white">
                Submit Application →
              </button>
            </div>
            </form>
          </Reveal>
        )}
      </div>
    </main>
  );
}

const styles = {
  wrapper: {
    maxWidth: '76rem',
    margin: '0 auto',
  },
  headerBlock: {
    textAlign: 'center',
    marginBottom: '3.6rem',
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
  formCard: {
    padding: '3.4rem',
  },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(24rem, 1fr))',
    gap: '2rem',
    marginBottom: '2rem',
  },
  submitRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1.6rem',
  },
  successCard: {
    padding: '4rem 3.2rem',
    textAlign: 'center',
  },
  successTitle: {
    fontSize: '2.8rem',
    fontWeight: 700,
    color: '#ffffff',
    marginBottom: '0.8rem',
  },
  successText: {
    fontSize: '1.5rem',
    color: '#9ca3af',
    marginBottom: '2.4rem',
  },
  previewBox: {
    textAlign: 'left',
    padding: '2.2rem',
    marginBottom: '2.8rem',
  },
  previewRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '1rem',
    padding: '0.7rem 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    flexWrap: 'wrap',
  },
  previewLabel: {
    fontSize: '1.3rem',
    color: '#9ca3af',
    fontWeight: 600,
  },
  previewValue: {
    fontSize: '1.4rem',
    color: '#ffffff',
    fontWeight: 600,
  },
  successActions: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '1.2rem',
  },
};
