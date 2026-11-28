import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from '../components/Reveal';
import { creatorsData, FALLBACK_AVATAR, FALLBACK_CAR_IMAGE } from '../data/creators';

export default function CreatorDetail({
  user,
  savedCreatorIds = [],
  onToggleSaveCreator,
  onBookPackage,
}) {
  const { id } = useParams();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [bookedPackage, setBookedPackage] = useState(null);

  const creator = creatorsData.find((c) => c.id === id);
  const gallery = creator?.gallery || [];

  useEffect(() => {
    if (selectedIndex === null || gallery.length === 0) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, gallery.length]);

  if (!creator) {
    return (
      <main className="container page-section" style={{ textAlign: 'center' }}>
        <div className="bento-card" style={{ padding: '5rem 3rem', maxWidth: '54rem', margin: '0 auto' }}>
          <h2 className="block-title" style={{ fontSize: '3.2rem', marginBottom: '1rem' }}>
            Creator Not Found
          </h2>
          <p style={{ fontSize: '1.5rem', color: '#969696', marginBottom: '2.4rem' }}>
            The portfolio you requested does not exist or may have been moved.
          </p>
          <Link to="/explore" className="btn-white">
            ← Back to Explore
          </Link>
        </div>
      </main>
    );
  }

  const selectedItem = selectedIndex !== null ? gallery[selectedIndex] : null;
  const selectedPhotoSrc =
    typeof selectedItem === 'string' ? selectedItem : selectedItem?.src;
  const selectedPhotoAlt =
    typeof selectedItem === 'string'
      ? `${creator.name} portfolio frame`
      : selectedItem?.alt || `${creator.name} portfolio frame`;
  const selectedPhotoCaption =
    typeof selectedItem === 'string' ? '' : selectedItem?.caption || '';

  const isSaved = savedCreatorIds.includes(creator.id);

  const showPrevPhoto = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const showNextPhoto = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  const handleBookClick = (pkg) => {
    setBookedPackage(pkg);
    if (onBookPackage) {
      onBookPackage(creator, pkg);
    }
  };

  return (
    <main className="container page-section">
      <div style={styles.topBar}>
        <Link to="/explore" className="btn-dark" style={{ padding: '0.85rem 1.8rem' }}>
          ← Back to Explore
        </Link>

        {onToggleSaveCreator && (
          <button
            type="button"
            className={isSaved ? 'btn-white' : 'btn-dark'}
            style={{ padding: '0.85rem 1.8rem' }}
            onClick={() => onToggleSaveCreator(creator.id)}
          >
            {isSaved ? '✓ Saved to Shortlist' : 'Save Creator'}
          </button>
        )}
      </div>

      {/* Cover Banner */}
      <div className="bento-card" style={{ overflow: 'hidden', marginBottom: '3.2rem' }}>
        <div style={{ height: '34rem', width: '100%', position: 'relative' }}>
          <img
            src={creator.coverImage}
            alt={creator.coverAlt || creator.name}
            loading="eager"
            decoding="async"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_CAR_IMAGE;
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, #14161A 6%, transparent 72%)',
            }}
          />
        </div>

        <div style={styles.bannerBody}>
          <div style={styles.profileIdentity}>
            <img
              src={creator.avatar}
              alt={`${creator.name} portrait`}
              loading="eager"
              decoding="async"
              style={styles.avatarLarge}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_AVATAR;
              }}
            />
            <div>
              <span style={styles.cityTag}>{creator.city}</span>
              <h1 style={styles.creatorName}>{creator.name}</h1>
              <p style={styles.creatorSubtitle}>
                {creator.handle} • {creator.specialty}
              </p>
            </div>
          </div>

          <div className="bento-tile" style={styles.ratingBox}>
            <span style={styles.ratingLabel}>Verified Rating</span>
            <div className="tabular-nums" style={styles.ratingScore}>
              ★ {creator.rating.toFixed(1)}
            </div>
            <span className="tabular-nums" style={styles.ratingCount}>
              {creator.reviewsCount} client reviews
            </span>
          </div>
        </div>
      </div>

      {/* Bio/Gear & Packages */}
      <Reveal delay={0.08}>
        <div style={styles.twoColGrid}>
          <div className="bento-card" style={{ padding: '2.8rem' }}>
            <span className="section-eyebrow">Profile</span>
            <h2 style={styles.sectionHeading}>About Creator</h2>
            <p style={styles.bioText}>{creator.bio}</p>

            <h3 style={styles.subHeading}>Camera &amp; Rig</h3>
            <div className="bento-tile" style={styles.gearBox}>
              {creator.gear}
            </div>
          </div>

          <div className="bento-card" style={{ padding: '2.8rem' }}>
            <span className="section-eyebrow">Independent Rates</span>
            <h2 style={styles.sectionHeading}>Packages &amp; Deliverables</h2>

            <AnimatePresence>
              {bookedPackage && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  style={styles.bookingAlert}
                >
                  <div>
                    <strong>Request Sent:</strong> {bookedPackage.name} ({bookedPackage.price} SAR)
                    with {creator.name}.{' '}
                    <Link
                      to={user ? '/account' : '/login'}
                      style={{ textDecoration: 'underline', color: '#F2EFE9' }}
                    >
                      {user ? 'View in My Account ↗' : 'Sign in to view history ↗'}
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBookedPackage(null)}
                    style={styles.dismissBtn}
                    aria-label="Dismiss booking notice"
                  >
                    ✕
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
              {creator.packages.map((pkg, idx) => (
                <div key={idx} className="bento-tile" style={styles.packageCard}>
                  <div>
                    <h4 style={styles.packageName}>{pkg.name}</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {pkg.features.map((feat, fIdx) => (
                        <li key={fIdx} style={styles.packageFeature}>
                          ✓ {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div className="tabular-nums" style={styles.packagePrice}>
                      {pkg.price}{' '}
                      <span style={{ fontSize: '1.2rem', color: '#969696', fontWeight: 600 }}>
                        SAR
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn-white"
                      style={{ marginTop: '0.8rem', padding: '0.75rem 1.5rem', fontSize: '1.15rem' }}
                      onClick={() => handleBookClick(pkg)}
                    >
                      Book Shoot
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Portfolio Gallery (All 6 Unique Works) */}
      <Reveal>
        <div style={{ marginBottom: '2rem' }}>
          <span className="section-eyebrow">Portfolio ({gallery.length} Frames)</span>
          <h2 className="block-title" style={{ fontSize: '3.2rem', marginBottom: '0.6rem' }}>
            Featured Work
          </h2>
          <p style={{ fontSize: '1.4rem', color: '#969696' }}>
            Click any frame to open the full-screen lightbox.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="portfolio-grid">
          {gallery.map((item, index) => {
            const imgSrc = typeof item === 'string' ? item : item.src;
            const imgAlt =
              typeof item === 'string'
                ? `${creator.name} work ${index + 1}`
                : item.alt;
            const caption = typeof item === 'string' ? '' : item.caption;

            return (
              <div
                key={index}
                onClick={() => setSelectedIndex(index)}
                className="bento-card bento-card-hover portfolio-item-card"
              >
                <div className="portfolio-item-media">
                  <img
                    src={imgSrc}
                    alt={imgAlt}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_CAR_IMAGE;
                    }}
                  />
                </div>
                {caption && <div className="portfolio-item-caption">{caption}</div>}
              </div>
            );
          })}
        </div>
      </Reveal>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {selectedPhotoSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedIndex(null)}
            style={styles.lightboxBackdrop}
          >
            <div style={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedPhotoSrc}
                  src={selectedPhotoSrc}
                  alt={selectedPhotoAlt}
                  style={styles.lightboxImage}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_CAR_IMAGE;
                  }}
                />
              </AnimatePresence>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevPhoto}
                    style={{ ...styles.navArrow, left: '1.4rem' }}
                    aria-label="Previous photo"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={showNextPhoto}
                    style={{ ...styles.navArrow, right: '1.4rem' }}
                    aria-label="Next photo"
                  >
                    ›
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                style={styles.closeBtn}
                aria-label="Close lightbox"
              >
                ✕
              </button>

              <div className="tabular-nums" style={styles.lightboxCaption}>
                {selectedPhotoCaption ? `${selectedPhotoCaption} • ` : ''}
                {creator.name} • Shot {selectedIndex + 1} of {gallery.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

const styles = {
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1.2rem',
    marginBottom: '2.4rem',
  },
  bannerBody: {
    padding: '3rem',
    marginTop: '-6.5rem',
    position: 'relative',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: '2.4rem',
  },
  profileIdentity: {
    display: 'flex',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: '2rem',
  },
  avatarLarge: {
    width: '9rem',
    height: '9rem',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '1px solid #27292D',
    background: '#14161A',
  },
  cityTag: {
    display: 'inline-block',
    background: '#09090B',
    border: '1px solid #27292D',
    color: '#F2EFE9',
    padding: '0.35rem 1rem',
    borderRadius: '2px',
    fontSize: '1.1rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.12rem',
  },
  creatorName: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(3.2rem, 4vw, 4.4rem)',
    fontWeight: 400,
    color: '#F2EFE9',
    margin: '0.7rem 0 0.2rem',
    lineHeight: 1.05,
  },
  creatorSubtitle: {
    fontSize: '1.45rem',
    color: '#969696',
  },
  ratingBox: {
    textAlign: 'right',
    padding: '1.4rem 2rem',
  },
  ratingLabel: {
    fontSize: '1.1rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#969696',
    display: 'block',
  },
  ratingScore: {
    fontSize: '2.4rem',
    fontWeight: 700,
    color: '#F2EFE9',
  },
  ratingCount: {
    fontSize: '1.25rem',
    color: '#969696',
  },
  twoColGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(32rem, 1fr))',
    gap: '2.4rem',
    marginBottom: '4.4rem',
  },
  sectionHeading: {
    fontFamily: 'var(--font-display)',
    fontSize: '2.8rem',
    fontWeight: 400,
    color: '#F2EFE9',
    marginBottom: '1.4rem',
  },
  subHeading: {
    fontSize: '1.4rem',
    fontWeight: 600,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#F2EFE9',
    marginBottom: '1rem',
  },
  bioText: {
    fontSize: '1.5rem',
    color: '#969696',
    lineHeight: 1.7,
    marginBottom: '2.4rem',
  },
  gearBox: {
    fontSize: '1.4rem',
    color: '#F2EFE9',
    padding: '1.3rem 1.6rem',
  },
  bookingAlert: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1.6rem',
    padding: '1.2rem 1.6rem',
    borderRadius: '3px',
    background: '#101113',
    border: '1px solid rgba(242, 239, 233, 0.28)',
    color: '#F2EFE9',
    fontSize: '1.35rem',
  },
  dismissBtn: {
    background: 'transparent',
    color: '#969696',
    fontSize: '1.5rem',
  },
  packageCard: {
    padding: '1.8rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1.6rem',
    flexWrap: 'wrap',
  },
  packageName: {
    fontSize: '1.65rem',
    color: '#F2EFE9',
    fontWeight: 600,
    marginBottom: '0.6rem',
  },
  packageFeature: {
    fontSize: '1.32rem',
    color: '#969696',
    marginBottom: '0.2rem',
  },
  packagePrice: {
    fontSize: '2rem',
    fontWeight: 700,
    color: '#F2EFE9',
  },
  lightboxBackdrop: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(9, 9, 11, 0.94)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '2.4rem',
  },
  lightboxContent: {
    maxWidth: '92rem',
    maxHeight: '85vh',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  lightboxImage: {
    maxWidth: '100%',
    maxHeight: '78vh',
    borderRadius: '4px',
    border: '1px solid #27292D',
    objectFit: 'contain',
  },
  closeBtn: {
    position: 'absolute',
    top: '-1.5rem',
    right: '-1.5rem',
    background: '#F2EFE9',
    color: '#09090B',
    width: '3.6rem',
    height: '3.6rem',
    borderRadius: '3px',
    fontSize: '1.6rem',
    fontWeight: 700,
  },
  navArrow: {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '4.2rem',
    height: '4.2rem',
    borderRadius: '3px',
    background: '#14161A',
    border: '1px solid #27292D',
    color: '#F2EFE9',
    fontSize: '2.4rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightboxCaption: {
    marginTop: '1.2rem',
    fontSize: '1.35rem',
    color: '#969696',
  },
};
