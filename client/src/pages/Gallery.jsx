import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from '../components/Reveal';
import { galleryData } from '../data/gallery';
import { FALLBACK_CAR_IMAGE } from '../data/creators';

const CATEGORIES = ['All', 'Supercars', 'Classics', 'JDM', 'Off-Road'];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos =
    selectedCategory === 'All'
      ? galleryData
      : galleryData.filter((item) => item.categories.includes(selectedCategory));

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null || filteredPhotos.length === 0) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === 0 ? filteredPhotos.length - 1 : prev - 1
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === filteredPhotos.length - 1 ? 0 : prev + 1
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const showPrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredPhotos.length - 1 : prev - 1));
  };

  const showNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredPhotos.length - 1 ? 0 : prev + 1));
  };

  return (
    <main className="container page-section">
      <Reveal>
        <div className="page-header">
          <span className="section-eyebrow">Editorial Exhibition</span>
          <h1 className="page-title">Selected Works.</h1>
          <p className="page-subtitle">
            An exclusive curated exhibition spanning supercars, air-cooled and homologation
            classics, JDM icons, and desert off-road builds. Click any plate to inspect
            full-frame.
          </p>
        </div>
      </Reveal>

      {/* Category Filters */}
      <Reveal delay={0.07}>
        <div className="controls-bar">
          <div className="city-pills" role="group" aria-label="Filter gallery by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`city-pill ${selectedCategory === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>

          <span className="tabular-nums" style={styles.metaCount}>
            {filteredPhotos.length} of {galleryData.length} plates
          </span>
        </div>
      </Reveal>

      {/* Exhibition Grid (natural 1500x837 proportions preserved with rhythmic editorial scale) */}
      <Reveal delay={0.12}>
        <div className="gallery-exhibition-grid">
          {filteredPhotos.map((item, idx) => {
            const isFeatured = idx % 5 === 0 && filteredPhotos.length > 2;
            return (
              <article
                key={item.id}
                className={`gallery-tile ${isFeatured ? 'gallery-tile-featured' : ''}`}
              >
                <button
                  type="button"
                  className="gallery-tile-image-btn"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_CAR_IMAGE;
                    }}
                  />
                  <div className="gallery-tile-caption">
                    <span className="gallery-tile-title">{item.title}</span>
                    <span className="gallery-tile-cats">
                      {item.categories.join(' · ')}
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </Reveal>

      <p style={styles.demoNote}>
        Demonstration exhibition: curated automotive imagery shown here is AI-generated
        content created for a university project.
      </p>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIndex(null)}
            style={styles.lightboxBackdrop}
          >
            <div style={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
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

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    style={{ ...styles.navArrow, left: '1.4rem' }}
                    aria-label="Previous image"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    style={{ ...styles.navArrow, right: '1.4rem' }}
                    aria-label="Next image"
                  >
                    ›
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                style={styles.closeBtn}
                aria-label="Close lightbox"
              >
                ✕
              </button>

              <div style={styles.lightboxFooter}>
                <div>
                  <div style={{ fontSize: '1.65rem', fontWeight: 600, color: '#F2EFE9' }}>
                    {activePhoto.title}
                  </div>
                  <div className="tabular-nums" style={{ fontSize: '1.28rem', color: '#969696' }}>
                    {activePhoto.categories.join(' / ')} • Plate {lightboxIndex + 1} of{' '}
                    {filteredPhotos.length}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

const styles = {
  metaCount: {
    fontSize: '1.28rem',
    color: '#969696',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  demoNote: {
    marginTop: '4rem',
    paddingTop: '2rem',
    borderTop: '1px solid #27292D',
    fontSize: '1.25rem',
    color: '#969696',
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
    width: '100%',
    maxWidth: '96rem',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  lightboxImage: {
    maxWidth: '100%',
    maxHeight: '75vh',
    borderRadius: '3px',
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
    top: '44%',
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
  lightboxFooter: {
    width: '100%',
    marginTop: '1.8rem',
    paddingTop: '1.4rem',
    borderTop: '1px solid #27292D',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1.2rem',
  },
};
