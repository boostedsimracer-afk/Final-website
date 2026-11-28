import { Link } from 'react-router-dom';
import { FALLBACK_AVATAR, FALLBACK_CAR_IMAGE } from '../data/creators';

export default function CreatorCard({ creator }) {
  const previewThumbs = (creator.gallery || []).slice(0, 3);

  return (
    <article className="creator-card">
      {/* Large Cinematic Cover Image */}
      <Link to={`/creator/${creator.id}`} className="creator-card-cover">
        <img
          src={creator.coverImage}
          alt={creator.coverAlt || `${creator.name} automotive showcase`}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_CAR_IMAGE;
          }}
        />
        <span style={styles.cityTag}>{creator.city}</span>
      </Link>

      {/* Editorial Body */}
      <div style={styles.body}>
        <div style={styles.headerRow}>
          <div style={styles.identityRow}>
            <img
              src={creator.avatar}
              alt={`${creator.name} portrait`}
              style={styles.avatar}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_AVATAR;
              }}
            />
            <div>
              <h3 style={styles.name}>{creator.name}</h3>
              <span style={styles.handle}>{creator.handle}</span>
            </div>
          </div>

          <span className="tabular-nums" style={styles.ratingText}>
            ★ {creator.rating.toFixed(1)}
          </span>
        </div>

        <p style={styles.specialty}>{creator.specialty}</p>
        <p style={styles.gear}>{creator.gear}</p>

        {/* Integrated Portfolio Preview Strip */}
        {previewThumbs.length > 0 && (
          <div style={styles.thumbStrip}>
            {previewThumbs.map((item, idx) => {
              const imgSrc = typeof item === 'string' ? item : item.src;
              const imgAlt =
                typeof item === 'string'
                  ? `${creator.name} work ${idx + 1}`
                  : item.alt;

              return (
                <div key={idx} className="creator-card-thumb">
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
              );
            })}
          </div>
        )}

        <div style={styles.footerRow}>
          <div>
            <span style={styles.rateLabel}>Starting from</span>
            <span className="tabular-nums" style={styles.rateValue}>
              {creator.startingRate} SAR
            </span>
          </div>

          <Link to={`/creator/${creator.id}`} className="creator-card-link">
            View Portfolio <span className="cta-arrow">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

const styles = {
  cityTag: {
    position: 'absolute',
    top: '1.2rem',
    left: '1.2rem',
    background: 'rgba(9, 9, 11, 0.78)',
    border: '1px solid #27292D',
    borderRadius: '2px',
    color: '#F2EFE9',
    fontSize: '1.1rem',
    fontWeight: '600',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    padding: '0.4rem 0.9rem',
  },
  body: {
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1.2rem',
  },
  identityRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.1rem',
    minWidth: 0,
  },
  avatar: {
    width: '3.8rem',
    height: '3.8rem',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '1px solid #27292D',
    flexShrink: 0,
  },
  name: {
    fontSize: '1.7rem',
    fontWeight: '600',
    color: '#F2EFE9',
    lineHeight: 1.2,
  },
  handle: {
    fontSize: '1.25rem',
    color: '#969696',
  },
  ratingText: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#F2EFE9',
    flexShrink: 0,
  },
  specialty: {
    fontSize: '1.35rem',
    color: '#F2EFE9',
    fontWeight: '500',
    marginBottom: '0.35rem',
  },
  gear: {
    fontSize: '1.25rem',
    color: '#969696',
    marginBottom: '1.6rem',
    lineHeight: 1.45,
  },
  thumbStrip: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '0.6rem',
    marginBottom: '1.8rem',
  },
  footerRow: {
    marginTop: 'auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: '1.4rem',
    borderTop: '1px solid #27292D',
  },
  rateLabel: {
    display: 'block',
    fontSize: '1.05rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#969696',
    marginBottom: '0.2rem',
  },
  rateValue: {
    fontSize: '1.55rem',
    fontWeight: '600',
    color: '#F2EFE9',
  },
};
