import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import './Navbar.css';

export default function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`navbar-header ${scrolled ? 'navbar-scrolled' : ''} ${!isHome ? 'navbar-solid' : ''}`}
      >
        <div className="navbar-container">
          <div className="navbar-left">
            <Link
              to="/explore"
              onClick={closeMenu}
              className={`nav-link ${isActive('/explore') ? 'nav-link-active' : ''}`}
            >
              Explore
            </Link>
            <Link
              to="/gallery"
              onClick={closeMenu}
              className={`nav-link nav-hide-mobile ${isActive('/gallery') ? 'nav-link-active' : ''}`}
            >
              Gallery
            </Link>
            <Link
              to="/about"
              onClick={closeMenu}
              className={`nav-link nav-hide-mobile ${isActive('/about') ? 'nav-link-active' : ''}`}
            >
              About
            </Link>
          </div>

          <Link to="/" className="navbar-logo" onClick={closeMenu}>
            VELOCEHUB
          </Link>

          <div className="navbar-right">
            <Link
              to="/join"
              onClick={closeMenu}
              className={`nav-link nav-hide-mobile ${isActive('/join') || isActive('/register') ? 'nav-link-active' : ''}`}
            >
              Join as Creator
            </Link>
            <Link
              to="/contact"
              onClick={closeMenu}
              className={`nav-link nav-hide-mobile ${isActive('/contact') ? 'nav-link-active' : ''}`}
            >
              Contact
            </Link>

            {user ? (
              <div className="nav-user-session nav-hide-mobile">
                <Link
                  to="/account"
                  onClick={closeMenu}
                  className={`nav-link ${isActive('/account') ? 'nav-link-active' : ''}`}
                >
                  My Account
                </Link>
                <button
                  type="button"
                  className="nav-logout-btn"
                  onClick={() => {
                    onLogout();
                    closeMenu();
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={closeMenu}
                className={`nav-link nav-hide-mobile ${isActive('/login') ? 'nav-link-active' : ''}`}
              >
                Login
              </Link>
            )}

            <button
              type="button"
              className="navbar-menu-btn"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              <span aria-hidden="true">{menuOpen ? '✕' : '≡'}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            role="dialog"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to="/explore" className="mobile-drawer-link" onClick={closeMenu}>
              Explore Creators
            </Link>
            <Link to="/gallery" className="mobile-drawer-link" onClick={closeMenu}>
              Gallery
            </Link>
            <Link to="/about" className="mobile-drawer-link" onClick={closeMenu}>
              About
            </Link>
            <Link to="/join" className="mobile-drawer-link" onClick={closeMenu}>
              Join as Creator
            </Link>
            <Link to="/contact" className="mobile-drawer-link" onClick={closeMenu}>
              Contact
            </Link>

            {user ? (
              <div className="mobile-drawer-actions">
                <Link to="/account" className="mobile-drawer-link" onClick={closeMenu}>
                  My Account
                </Link>
                <button
                  type="button"
                  className="nav-logout-btn"
                  onClick={() => {
                    onLogout();
                    closeMenu();
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="mobile-drawer-link" onClick={closeMenu}>
                Login
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
