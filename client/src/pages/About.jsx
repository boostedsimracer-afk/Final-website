import Reveal from '../components/Reveal';

const REGIONAL_HUBS = [
  {
    city: 'Khobar',
    region: 'Eastern Province',
    description:
      'Golden-hour coastal runs along the corniche, modified street builds, and weekend enthusiast meets.',
  },
  {
    city: 'Manama',
    region: 'Kingdom of Bahrain',
    description:
      'Track nights and motorsport action at Bahrain International Circuit alongside late-night city shoots.',
  },
  {
    city: 'Riyadh',
    region: 'Central Region',
    description:
      'Diriyah circuit days, architectural night backdrops, and private garage collections across the capital.',
  },
  {
    city: 'Jeddah',
    region: 'Red Sea Coast',
    description:
      'Red Sea corniche rolling frames, cinematic short-form reels, and sunset sessions.',
  },
];

export default function About() {
  return (
    <main className="container page-section">
      {/* 1. Our Story Split */}
      <section className="about-split">
        <Reveal>
          <span className="section-eyebrow">OUR STORY</span>
          <h1 className="page-title">
            Born from passion.
            <br />
            Built for the community.
          </h1>

          <div className="about-story-body">
            <p>
              VeloceHub started with a problem we experienced ourselves: finding the right
              automotive photographer shouldn&apos;t be so difficult.
            </p>
            <p>
              As automotive enthusiasts, we know how frustrating it can be to search through
              countless social media accounts, ask around for recommendations and struggle to
              find a creator who truly understands your vision.
            </p>
            <p>
              We realized that the Gulf has an incredible automotive creative community, but
              discovering its talent isn&apos;t always easy.
            </p>
            <p>So we decided to build the platform we wished existed.</p>
            <p>
              VeloceHub brings automotive photographers, filmmakers and enthusiasts together in
              one place, making it easier to discover talent, explore portfolios and connect
              with the right people.
            </p>
            <p style={{ color: '#F2EFE9' }}>
              At its core, VeloceHub is built by automotive enthusiasts, for automotive
              enthusiasts.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="about-media-frame">
            <img
              src={`${import.meta.env.BASE_URL}about-community.jpg`}
              alt="Automotive enthusiasts gathered together with their sports cars in an underground garage"
            />
          </div>
        </Reveal>
      </section>

      {/* 2. The Problem & Our Mission */}
      <section>
        <div className="about-narrative-grid">
          <Reveal>
            <div className="process-step">
              <span className="section-eyebrow">Why VeloceHub Exists</span>
              <h2 className="block-title" style={{ fontSize: '3.4rem', marginBottom: '1.6rem' }}>
                Solving discovery without getting in the way.
              </h2>
              <p className="process-step-desc">
                Talented automotive photographers and filmmakers across the Gulf have always
                existed, but their work is often buried inside fast-moving social feeds.
                Enthusiasts spend hours messaging multiple accounts just to figure out who
                shoots in their city, what gear they run, and how to book a session.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="process-step">
              <span className="section-eyebrow">Our Mission</span>
              <h2 className="block-title" style={{ fontSize: '3.4rem', marginBottom: '1.6rem' }}>
                Making Gulf automotive creators easier to discover.
              </h2>
              <p className="process-step-desc">
                Our goal is straightforward: give independent automotive visual artists a
                dedicated home for their portfolios, camera rigs, and individual packages—and
                give car owners a clear, respectful way to find a creator who shares their
                appreciation for the craft.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Passion for Gulf Automotive Culture & Regional Presence */}
      <section>
        <Reveal>
          <div className="block-header">
            <span className="section-eyebrow">Regional Presence</span>
            <h2 className="block-title">Rooted in Gulf car culture.</h2>
            <p className="block-subtitle">
              From weekend meets to circuit nights, VeloceHub connects local scenes across
              four automotive hubs in Saudi Arabia and Bahrain.
            </p>
          </div>
        </Reveal>

        <div className="about-regions">
          {REGIONAL_HUBS.map((hub, idx) => (
            <Reveal key={hub.city} delay={idx * 0.07}>
              <div className="process-step">
                <div style={styles.hubRegion}>{hub.region}</div>
                <h3 className="block-title" style={{ fontSize: '3rem', marginBottom: '0.8rem' }}>
                  {hub.city}
                </h3>
                <p className="process-step-desc">{hub.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}

const styles = {
  hubRegion: {
    fontSize: '1.1rem',
    fontWeight: 600,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: '#969696',
    marginBottom: '0.6rem',
  },
};
