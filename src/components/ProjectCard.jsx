import { motion } from 'framer-motion';

function ProjectCard({ project, index }) {
  const links = [
    {
      key: 'github',
      label: 'GitHub',
      href: project.github,
      fallback: project.githubLabel,
    },
    {
      key: 'live',
      label: 'Live Demo',
      href: project.live,
      fallback: project.liveLabel,
    },
  ];

  return (
    <motion.article
      className="card project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
    >
      <div className="project-content">
        <span className="project-label">Featured Project</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.techStack.map((item) => (
            <span key={item} className="tag">
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="project-links">
        {links.map((link) =>
          link.href ? (
            <a key={link.key} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ) : (
            <span key={link.key} className="disabled-link">
              {link.fallback}
            </span>
          ),
        )}
      </div>
    </motion.article>
  );
}

export default ProjectCard;
