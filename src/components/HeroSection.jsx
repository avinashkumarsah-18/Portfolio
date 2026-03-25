import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

function HeroSection({ hero, contact }) {
  return (
    <section className="section hero-section" id="home">
      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={0.05}
        >
          <span className="hero-chip">{hero.availability}</span>
          <h1>{hero.name}</h1>
          <h2>{hero.title}</h2>
          <p>{hero.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={hero.resumeLink} download>
              Download Resume
            </a>
            <a className="button button-secondary" href={`mailto:${contact.email}`}>
              Contact Me
            </a>
          </div>
          <div className="hero-quick-facts">
            {hero.quickFacts.map((fact) => (
              <div key={fact} className="hero-fact">
                <span className="fact-bullet" />
                <p>{fact}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual card"
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={0.2}
        >
          <div className="hero-portrait-wrap">
            {hero.image ? (
              <img className="hero-portrait" src={hero.image} alt={hero.imageAlt} />
            ) : (
              <div className="hero-portrait hero-portrait-fallback" aria-label={hero.imageAlt}>
                <span>{hero.brand}</span>
                <small>Portrait slot ready</small>
              </div>
            )}
            <div className="hero-badge">
              <strong>Developer Profile</strong>
              <span>React, DSA, Core CS</span>
            </div>
          </div>

          <div className="hero-stats-grid">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
