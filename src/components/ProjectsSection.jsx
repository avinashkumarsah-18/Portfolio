import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';

function ProjectsSection({ projects }) {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Projects that reflect both learning and execution"
          description="A selection of work across full stack development, logic building, and UI implementation."
        />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
