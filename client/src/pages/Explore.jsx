import { useState } from 'react';
import CreatorCard from '../components/CreatorCard';
import Reveal from '../components/Reveal';
import { creatorsData } from '../data/creators';

export default function Explore() {
  const [selectedCity, setSelectedCity] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const cities = ['All', 'Khobar', 'Manama', 'Riyadh', 'Jeddah'];

  const filteredCreators = creatorsData.filter((creator) => {
    const matchesCity = selectedCity === 'All' || creator.city === selectedCity;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      creator.name.toLowerCase().includes(query) ||
      creator.handle.toLowerCase().includes(query) ||
      creator.specialty.toLowerCase().includes(query) ||
      creator.city.toLowerCase().includes(query) ||
      creator.gear.toLowerCase().includes(query);

    return matchesCity && matchesSearch;
  });

  return (
    <main className="container page-section">
      <Reveal>
        <div className="page-header">
          <span className="section-eyebrow">Creator Directory</span>
          <h1 className="page-title">Behind the Lens.</h1>
          <p className="page-subtitle">
            Discover independent automotive photographers and filmmakers across Khobar, Manama,
            Riyadh, and Jeddah. Filter by hub or search by camera rig and specialty.
          </p>
        </div>
      </Reveal>

      {/* Live Search & Interactive City Filter */}
      <Reveal delay={0.07}>
        <div className="controls-bar">
          <div className="search-wrap">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input
              type="text"
              className="dark-input search-input"
              placeholder="Search by creator, specialty, city, or camera..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search creators"
            />
          </div>

          <div className="city-pills" role="group" aria-label="Filter creators by city">
            {cities.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setSelectedCity(city)}
                className={`city-pill ${selectedCity === city ? 'active' : ''}`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div style={styles.directoryMeta}>
        <span style={styles.directoryHubLabel}>
          {selectedCity === 'All' ? 'All Gulf Hubs' : `${selectedCity} Hub`}
        </span>
        <span className="tabular-nums" style={styles.directoryCount}>
          Showing {filteredCreators.length} of {creatorsData.length} creators
        </span>
      </div>

      {/* Creator Cards Grid — revealed once at container level so filtering never re-triggers animations */}
      <Reveal delay={0.12}>
        {filteredCreators.length > 0 ? (
          <div className="creators-grid">
            {filteredCreators.map((creator) => (
              <CreatorCard key={creator.id} creator={creator} />
            ))}
          </div>
        ) : (
          <div style={styles.emptyState}>
            <h2 className="block-title" style={{ fontSize: '2.8rem', marginBottom: '0.8rem' }}>
              No creators matched your filters.
            </h2>
            <p style={{ fontSize: '1.45rem', color: '#969696', marginBottom: '2.2rem' }}>
              Reset your search query or switch back to all city hubs.
            </p>
            <button
              type="button"
              className="hero-editorial-cta"
              onClick={() => {
                setSelectedCity('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </Reveal>
    </main>
  );
}

const styles = {
  directoryMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
    marginBottom: '2.2rem',
  },
  directoryHubLabel: {
    fontSize: '1.25rem',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#F2EFE9',
  },
  directoryCount: {
    fontSize: '1.3rem',
    color: '#969696',
  },
  emptyState: {
    padding: '5.6rem 2.4rem',
    textAlign: 'center',
    border: '1px solid #27292D',
    borderRadius: '4px',
    background: '#14161A',
  },
};
