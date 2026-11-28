import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="container page-section" style={{ textAlign: 'center' }}>
      <div className="bento-card" style={styles.card}>
        <div className="tabular-nums" style={styles.code}>
          404
        </div>
        <h1 style={styles.title}>Page Not Found.</h1>
        <p style={styles.text}>
          The route you requested does not exist. Return to VeloceHub to explore automotive
          visual creators across the Gulf.
        </p>
        <Link to="/" className="btn-white">
          ← Back Home
        </Link>
      </div>
    </main>
  );
}

const styles = {
  card: {
    maxWidth: '54rem',
    margin: '3rem auto 0',
    padding: '5rem 3.2rem',
  },
  code: {
    fontFamily: 'var(--font-display)',
    fontSize: '7.6rem',
    fontWeight: 400,
    lineHeight: 1,
    color: '#F2EFE9',
    marginBottom: '1.2rem',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: '3.2rem',
    fontWeight: 400,
    color: '#F2EFE9',
    marginBottom: '1rem',
  },
  text: {
    fontSize: '1.5rem',
    color: '#969696',
    marginBottom: '2.6rem',
  },
};
