import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

function AchievementsSection({ achievements }) {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <SectionHeading
          eyebrow="Achievements"
          title="Proof of consistency, discipline, and problem-solving growth"
          description={achievements.intro}
        />

        <div className="achievements-layout">
          <div className="achievement-list">
            {achievements.highlights.map((achievement, index) => (
              <motion.article
                key={achievement}
                className="card achievement-card"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <span className="achievement-index">0{index + 1}</span>
                <p>{achievement}</p>
              </motion.article>
            ))}
          </div>

          <motion.div
            className="card achievement-panel"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <span className="mini-label">Snapshot</span>
            <div className="achievement-stats">
              {achievements.stats.map((stat) => (
                <div key={stat.label} className="achievement-stat">
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AchievementsSection;
