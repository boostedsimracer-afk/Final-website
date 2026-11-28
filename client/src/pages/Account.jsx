import { Link, useNavigate } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { creatorsData, FALLBACK_AVATAR } from '../data/creators';

export default function Account({
  user,
  bookings,
  savedCreatorIds,
  onRemoveBooking,
  onToggleSaveCreator,
  onLogout,
}) {
  const navigate = useNavigate();

  const savedCreators = creatorsData.filter((creator) =>
    savedCreatorIds.includes(creator.id)
  );

  const handleSignOut = () => {
    onLogout();
    navigate('/');
  };

  return (
    <main className="container page-section">
      <Reveal>
        <div className="page-header">
          <span className="section-eyebrow">My Account</span>
          <h1 className="page-title">Welcome, {user.name}.</h1>
          <p className="page-subtitle">
            Manage your profile session, review shoot requests sent from creator portfolios,
            and revisit creators you have saved.
          </p>
        </div>
      </Reveal>

      <div className="account-grid">
        {/* Profile Summary */}
        <Reveal delay={0.06}>
          <aside className="bento-card" style={{ padding: '2.8rem' }}>
          <span className="section-eyebrow">Profile</span>
          <h2 className="block-title" style={{ fontSize: '2.8rem', marginBottom: '2rem' }}>
            Account Details
          </h2>

          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Name</span>
            <span style={styles.detailValue}>{user.name}</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Email</span>
            <span style={styles.detailValue}>{user.email}</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Session</span>
            <span style={styles.detailValue}>Active (localStorage)</span>
          </div>

          <div style={{ marginTop: '2.6rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link to="/explore" className="btn-white" style={{ width: '100%' }}>
              Explore Creators ↗
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="btn-dark"
              style={{ width: '100%' }}
            >
              Sign Out
            </button>
          </div>
          </aside>
        </Reveal>

        {/* Bookings & Saved Creators */}
        <Reveal delay={0.12}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.8rem' }}>
          {/* Booking History */}
          <section className="bento-card" style={{ padding: '2.8rem' }}>
            <div style={styles.sectionTop}>
              <div>
                <span className="section-eyebrow" style={{ marginBottom: '0.5rem' }}>
                  Shoot Requests
                </span>
                <h2 className="block-title" style={{ fontSize: '2.8rem', marginBottom: 0 }}>
                  Booking History
                </h2>
              </div>
              <span className="tabular-nums" style={styles.countText}>
                {bookings.length} {bookings.length === 1 ? 'request' : 'requests'}
              </span>
            </div>

            {bookings.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                {bookings.map((booking) => (
                  <div key={booking.id} className="account-row">
                    <div>
                      <div style={{ fontSize: '1.55rem', fontWeight: 600, color: '#F2EFE9' }}>
                        {booking.packageName} — {booking.creatorName}
                      </div>
                      <div className="tabular-nums" style={{ fontSize: '1.28rem', color: '#969696' }}>
                        {booking.creatorCity} • {booking.price} SAR • Requested{' '}
                        {new Date(booking.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <Link to={`/creator/${booking.creatorId}`} className="creator-card-link">
                        Portfolio ↗
                      </Link>
                      <button
                        type="button"
                        onClick={() => onRemoveBooking(booking.id)}
                        style={styles.removeBtn}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.emptyState}>
                <p style={styles.emptyText}>
                  You haven&apos;t requested any shoots yet. Open a creator&apos;s portfolio
                  and select a package to log a booking request here.
                </p>
                <Link to="/explore" className="btn-dark">
                  Browse Creators ↗
                </Link>
              </div>
            )}
          </section>

          {/* Saved Creators */}
          <section className="bento-card" style={{ padding: '2.8rem' }}>
            <div style={styles.sectionTop}>
              <div>
                <span className="section-eyebrow" style={{ marginBottom: '0.5rem' }}>
                  Shortlist
                </span>
                <h2 className="block-title" style={{ fontSize: '2.8rem', marginBottom: 0 }}>
                  Saved Creators
                </h2>
              </div>
              <span className="tabular-nums" style={styles.countText}>
                {savedCreators.length} saved
              </span>
            </div>

            {savedCreators.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                {savedCreators.map((creator) => (
                  <div key={creator.id} className="account-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                      <img
                        src={creator.avatar}
                        alt={creator.name}
                        style={styles.savedAvatar}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_AVATAR;
                        }}
                      />
                      <div>
                        <div style={{ fontSize: '1.55rem', fontWeight: 600, color: '#F2EFE9' }}>
                          {creator.name}
                        </div>
                        <div className="tabular-nums" style={{ fontSize: '1.28rem', color: '#969696' }}>
                          {creator.city} • {creator.specialty} • From {creator.startingRate} SAR
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <Link to={`/creator/${creator.id}`} className="creator-card-link">
                        View Portfolio ↗
                      </Link>
                      <button
                        type="button"
                        onClick={() => onToggleSaveCreator(creator.id)}
                        style={styles.removeBtn}
                      >
                        Unsave
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.emptyState}>
                <p style={styles.emptyText}>
                  No saved creators yet. Click &ldquo;Save Creator&rdquo; on any portfolio
                  page to shortlist photographers for your upcoming shoot.
                </p>
                <Link to="/explore" className="btn-dark">
                  Explore Directory ↗
                </Link>
              </div>
            )}
          </section>
          </div>
        </Reveal>
      </div>
    </main>
  );
}

const styles = {
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '1.2rem',
    padding: '1.1rem 0',
    borderBottom: '1px solid #27292D',
    flexWrap: 'wrap',
  },
  detailLabel: {
    fontSize: '1.25rem',
    color: '#969696',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
  },
  detailValue: {
    fontSize: '1.4rem',
    color: '#F2EFE9',
    fontWeight: 500,
  },
  sectionTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: '1rem',
    paddingBottom: '1.8rem',
    marginBottom: '2rem',
    borderBottom: '1px solid #27292D',
  },
  countText: {
    fontSize: '1.25rem',
    color: '#969696',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  emptyState: {
    padding: '2rem 0 0.6rem',
  },
  emptyText: {
    fontSize: '1.45rem',
    color: '#969696',
    lineHeight: 1.65,
    marginBottom: '1.8rem',
  },
  savedAvatar: {
    width: '4.2rem',
    height: '4.2rem',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '1px solid #27292D',
  },
  removeBtn: {
    padding: '0.7rem 1.2rem',
    borderRadius: '3px',
    background: 'transparent',
    border: '1px solid #27292D',
    color: '#969696',
    fontSize: '1.15rem',
    fontWeight: 600,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
};
