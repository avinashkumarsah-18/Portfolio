import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

function AboutSection({ about }) {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="Building fundamentals with product thinking"
          description={about.description}
        />

        <div className="about-layout">
          <motion.article
            className="card about-overview"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <span className="mini-label">Education</span>
              <h3>{about.education}</h3>
              <p>Focused on strengthening software fundamentals and applying them through projects.</p>
            </div>
            <div>
              <span className="mini-label">Interest Areas</span>
              <h3>{about.interests}</h3>
              <p>I enjoy pairing structured problem-solving with practical full stack development.</p>
            </div>
          </motion.article>

          <motion.article
            className="card about-focus"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <span className="mini-label">Current Focus</span>
            <div className="focus-list">
              {about.focusAreas.map((item) => (
                <div key={item} className="focus-item">
                  <span className="focus-marker" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
