import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import CreatorCard from '../components/CreatorCard';
import Reveal from '../components/Reveal';
import { creatorsData } from '../data/creators';

const HUB_STRIP = ['Khobar', 'Manama', 'Riyadh', 'Jeddah', 'Rolling Shots', 'Track Days'];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'Explore automotive photographers and filmmakers across the Gulf.',
  },
  {
    number: '02',
    title: 'Find your style',
    description:
      'Browse portfolios, compare individual packages and find a creator who matches your vision.',
  },
  {
    number: '03',
    title: 'Connect & create',
    description: 'Book your chosen creator and bring your next automotive shoot to life.',
  },
];

const FAQS = [
  {
    question: 'How do I book an automotive creator on VeloceHub?',
    answer:
      'Filter creators by your city hub, open their portfolio to review their individual packages, rates, and camera gear, and submit a shoot request directly from their profile.',
  },
  {
    question: 'Which cities are currently supported?',
    answer:
      'Our directory connects clients with independent creators across Khobar (Eastern Province), Manama (Bahrain), Riyadh, and Jeddah.',
  },
  {
    question: 'How do pricing and deliverables work?',
    answer:
      'VeloceHub does not set fixed or standardized packages. Every independent creator sets their own rates, deliverables, equipment, turnaround times, and usage terms on their portfolio page.',
  },
  {
    question: 'How can photographers and filmmakers join VeloceHub?',
    answer:
      'Use the Join as Creator page to submit your handle, hub city, specialty, portfolio link, and bio. Profiles are reviewed before appearing in the directory.',
  },
];

export default function Home() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const featuredCreators = creatorsData.slice(0, 3);

  return (
    <main>
      {/* 1. CINEMATIC STUDIO HERO */}
      <section className="hero-cinematic">
        <img
          src={`${import.meta.env.BASE_URL}hero-automotive.jpg`}
          alt="Black Mercedes-AMG G63, red Porsche 911 GT3 RS, and black Land Rover Defender in a dark studio"
          className="hero-bg-image"
        />

        <div className="hero-top-scrim" aria-hidden="true" />
        <div className="hero-bottom-scrim" aria-hidden="true" />
        <div className="hero-side-scrim" aria-hidden="true" />

        <div className="hero-top-content">
          <h1 className="hero-editorial-title">
            For Those Who
            <br />
            See Differently.
          </h1>
        </div>

        <div className="hero-bottom-content">
          <p className="hero-editorial-desc">
            Discover exceptional automotive photographers and filmmakers across the Gulf.
          </p>
          <Link to="/explore" className="hero-editorial-cta">
            Explore Creators <span className="cta-arrow">↗</span>
          </Link>
        </div>
      </section>

      {/* 2. REGIONAL HUB STRIP */}
      <div className="hero-hub-strip-bar">
        <div className="container">
          <div className="hub-strip">
            {HUB_STRIP.map((item) => (
              <span key={item} className="hub-strip-item">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3. FEATURED CREATORS SECTION */}
      <section className="editorial-block">
        <div className="container">
          <Reveal>
            <div style={styles.featuredHeaderRow}>
              <div className="block-header" style={{ marginBottom: 0 }}>
                <span className="section-eyebrow">Featured Creators</span>
                <h2 className="block-title">Behind the Lens.</h2>
                <p className="block-subtitle">
                  Discover the talent shaping automotive culture across the Gulf.
                </p>
              </div>

              <Link to="/explore" className="hero-editorial-cta">
                View All Creators <span className="cta-arrow">↗</span>
              </Link>
            </div>
          </Reveal>

          <div className="creators-grid">
            {featuredCreators.map((creator, idx) => (
              <Reveal key={creator.id} delay={idx * 0.08}>
                <CreatorCard creator={creator} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW VELOCEHUB WORKS SECTION */}
      <section className="editorial-block editorial-block-alt">
        <div className="container">
          <Reveal>
            <div className="block-header">
              <span className="section-eyebrow">THE PROCESS</span>
              <h2 className="block-title">From vision to reality.</h2>
              <p className="block-subtitle">
                Finding the right automotive creator has never been simpler.
              </p>
            </div>
          </Reveal>

          <div className="process-grid">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.08}>
                <div className="process-step">
                  <div className="process-step-num tabular-nums">{step.number}</div>
                  <h3 className="process-step-title">
                    {step.number} — {step.title}
                  </h3>
                  <p className="process-step-desc">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. APPLY AS A CREATOR SECTION */}
      <section className="editorial-block">
        <div className="container">
          <div className="recruit-grid">
            <Reveal>
              <div className="recruit-copy">
                <span className="section-eyebrow">JOIN THE NETWORK</span>
                <h2 className="recruit-title">
                  Your talent.
                  <br />
                  Your stage.
                </h2>
                <p className="recruit-desc">
                  Showcase your portfolio, set your own rates and connect with automotive
                  enthusiasts across the Gulf.
                </p>
                <Link to="/join" className="hero-editorial-cta">
                  Apply as a Creator <span className="cta-arrow">↗</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="recruit-media">
                <img
                  src={`${import.meta.env.BASE_URL}creator-apply.jpg`}
                  alt="Automotive photographer framing a sports coupe inside a lit studio"
                />
                <div className="recruit-media-edge" aria-hidden="true" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="editorial-block editorial-block-alt">
        <div className="container">
          <Reveal>
            <div className="block-header">
              <span className="section-eyebrow">FAQ</span>
              <h2 className="block-title">Questions Answered.</h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <span style={{ fontSize: '1.8rem', color: '#969696' }}>
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="faq-answer">{item.answer}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

const styles = {
  featuredHeaderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: '2rem',
    marginBottom: '4rem',
  },
};
