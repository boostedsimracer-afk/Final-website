import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login({ user, onLogin, onLogout }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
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

    const cleanEmail = email.trim();
    const derivedName = cleanEmail.split('@')[0];

    const sessionUser = {
      name: derivedName.charAt(0).toUpperCase() + derivedName.slice(1),
      email: cleanEmail,
      loggedInAt: new Date().toISOString(),
    };

    onLogin(sessionUser);
    setEmail('');
    setPassword('');
    setErrors({});
    navigate('/account');
  };

  return (
    <main className="container page-section">
      <div style={styles.wrapper}>
        {user ? (
          <div className="bento-card" style={styles.card}>
            <span className="section-eyebrow">Active Session</span>
            <h1 style={styles.title}>Signed in as {user.name}</h1>
            <p style={styles.subtitle}>
              Your session (<strong style={{ color: '#F2EFE9' }}>{user.email}</strong>) is saved
              in <code>localStorage</code> and synced with the navigation bar.
            </p>

            <div style={styles.actionRow}>
              <Link to="/account" className="btn-white">
                My Account ↗
              </Link>
              <Link to="/explore" className="btn-dark">
                Explore Creators
              </Link>
              <button type="button" onClick={onLogout} className="btn-dark">
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <div className="bento-card" style={styles.card}>
            <span className="section-eyebrow">VeloceHub Account</span>
            <h1 style={styles.title}>Welcome Back.</h1>
            <p style={styles.subtitle}>
              Sign in to view your shoot requests, saved creators, and account details.
            </p>

            <form onSubmit={handleSubmit} noValidate style={{ textAlign: 'left' }}>
              <div style={{ marginBottom: '2rem' }}>
                <label htmlFor="login-email" className="form-label">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  className="dark-input"
                  placeholder="driver@velocehub.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                  }}
                />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>

              <div style={{ marginBottom: '2.6rem' }}>
                <label htmlFor="login-password" className="form-label">
                  Password
                </label>
                <div style={styles.passwordWrap}>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className="dark-input"
                    style={{ paddingRight: '8.5rem' }}
                    placeholder="Enter at least 6 characters"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    style={styles.toggleBtn}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {errors.password && <p className="form-error">{errors.password}</p>}
              </div>

              <button type="submit" className="btn-white" style={{ width: '100%' }}>
                Sign In to VeloceHub ↗
              </button>
            </form>

            <p style={styles.footerHint}>
              Want to list your automotive portfolio?{' '}
              <Link to="/join" style={{ color: '#F2EFE9', fontWeight: 600, textDecoration: 'underline' }}>
                Join as a Creator
              </Link>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

const styles = {
  wrapper: {
    maxWidth: '48rem',
    margin: '2rem auto 0',
  },
  card: {
    padding: '4rem 3.2rem',
    textAlign: 'center',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: '4rem',
    fontWeight: 400,
    color: '#F2EFE9',
    marginBottom: '1rem',
    lineHeight: 1.05,
  },
  subtitle: {
    fontSize: '1.5rem',
    color: '#969696',
    marginBottom: '2.8rem',
  },
  passwordWrap: {
    position: 'relative',
  },
  toggleBtn: {
    position: 'absolute',
    right: '0.8rem',
    top: '50%',
    transform: 'translateY(-50%)',
    padding: '0.5rem 1.1rem',
    borderRadius: '3px',
    background: '#101113',
    border: '1px solid #27292D',
    color: '#F2EFE9',
    fontSize: '1.2rem',
    fontWeight: 600,
  },
  footerHint: {
    marginTop: '2.4rem',
    fontSize: '1.4rem',
    color: '#969696',
  },
  actionRow: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '1.2rem',
  },
};
