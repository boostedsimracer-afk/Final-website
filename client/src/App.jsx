import { useState } from 'react';
import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import Explore from './pages/Explore';
import CreatorDetail from './pages/CreatorDetail';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Join from './pages/Join';
import Login from './pages/Login';
import Contact from './pages/Contact';
import Account from './pages/Account';
import NotFound from './pages/NotFound';
import {
  clearStoredUser,
  getStoredBookings,
  getStoredSavedCreators,
  getStoredUser,
  saveStoredBookings,
  saveStoredSavedCreators,
  saveStoredUser,
} from './utils/storage';

function AnimatedRoutes({
  user,
  bookings,
  savedCreatorIds,
  onLogin,
  onLogout,
  onBookPackage,
  onRemoveBooking,
  onToggleSaveCreator,
}) {
  const location = useLocation();

  const handleExitComplete = () => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route
            path="/creator/:id"
            element={
              <CreatorDetail
                user={user}
                savedCreatorIds={savedCreatorIds}
                onToggleSaveCreator={onToggleSaveCreator}
                onBookPackage={onBookPackage}
              />
            }
          />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/join" element={<Join />} />
          <Route path="/register" element={<Join />} />
          <Route
            path="/login"
            element={<Login user={user} onLogin={onLogin} onLogout={onLogout} />}
          />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/account"
            element={
              user ? (
                <Account
                  user={user}
                  bookings={bookings}
                  savedCreatorIds={savedCreatorIds}
                  onRemoveBooking={onRemoveBooking}
                  onToggleSaveCreator={onToggleSaveCreator}
                  onLogout={onLogout}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  const [user, setUser] = useState(getStoredUser);
  const [bookings, setBookings] = useState(getStoredBookings);
  const [savedCreatorIds, setSavedCreatorIds] = useState(getStoredSavedCreators);

  const handleLogin = (userData) => {
    setUser(userData);
    saveStoredUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    clearStoredUser();
  };

  const handleBookPackage = (creator, pkg) => {
    const newBooking = {
      id: `${creator.id}-${Date.now()}`,
      creatorId: creator.id,
      creatorName: creator.name,
      creatorCity: creator.city,
      packageName: pkg.name,
      price: pkg.price,
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => {
      const updated = [newBooking, ...prev];
      saveStoredBookings(updated);
      return updated;
    });
  };

  const handleRemoveBooking = (bookingId) => {
    setBookings((prev) => {
      const updated = prev.filter((item) => item.id !== bookingId);
      saveStoredBookings(updated);
      return updated;
    });
  };

  const handleToggleSaveCreator = (creatorId) => {
    setSavedCreatorIds((prev) => {
      const exists = prev.includes(creatorId);
      const updated = exists
        ? prev.filter((id) => id !== creatorId)
        : [creatorId, ...prev];
      saveStoredSavedCreators(updated);
      return updated;
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <div className="app-shell">
          <Navbar user={user} onLogout={handleLogout} />

          <div className="app-main">
            <AnimatedRoutes
              user={user}
              bookings={bookings}
              savedCreatorIds={savedCreatorIds}
              onLogin={handleLogin}
              onLogout={handleLogout}
              onBookPackage={handleBookPackage}
              onRemoveBooking={handleRemoveBooking}
              onToggleSaveCreator={handleToggleSaveCreator}
            />
          </div>

          <footer className="site-footer">
            <div className="container">
              <div className="footer-top">
                <div>
                  <div style={styles.footerBrand}>VELOCEHUB</div>
                  <p style={styles.footerCaption}>
                    Independent automotive photography &amp; 4K filmmaking marketplace across
                    Khobar, Manama, Riyadh, and Jeddah.
                  </p>
                  <p style={styles.demoDisclosure}>
                    University demonstration project — creator profiles and AI-generated portfolio
                    imagery are showcase samples.
                  </p>
                </div>

                <nav className="footer-links" aria-label="Footer navigation">
                  <Link to="/explore">Explore</Link>
                  <Link to="/gallery">Gallery</Link>
                  <Link to="/about">About</Link>
                  <Link to="/join">Join as Creator</Link>
                  <Link to="/contact">Contact</Link>
                  <Link to={user ? '/account' : '/login'}>
                    {user ? 'My Account' : 'Login'}
                  </Link>
                </nav>
              </div>

              <div className="footer-watermark" aria-hidden="true">
                VELOCEHUB
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </MotionConfig>
  );
}

const styles = {
  footerBrand: {
    fontFamily: 'var(--font-sans)',
    fontSize: '1.45rem',
    fontWeight: 700,
    letterSpacing: '0.26em',
    color: 'var(--text-primary)',
    marginBottom: '0.8rem',
  },
  footerCaption: {
    fontSize: '1.35rem',
    color: 'var(--text-muted)',
    maxWidth: '40rem',
    lineHeight: 1.6,
  },
  demoDisclosure: {
    fontSize: '1.18rem',
    color: '#6e6e73',
    marginTop: '0.8rem',
    maxWidth: '42rem',
  },
};
