import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

function SkillsSection({ skills }) {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="A practical toolkit across programming, web, and core CS"
          description="Technologies and concepts I actively use while building projects and strengthening my engineering base."
        />
        <div className="skills-grid">
          {skills.map((group, index) => (
            <motion.article
              key={group.title}
              className="card skill-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <span className="mini-label">{group.title}</span>
              <h3>{group.title}</h3>
              <div className="tag-list">
                {group.items.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
