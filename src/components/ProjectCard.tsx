import type { Project } from '../data';
import ProjectArt from './ProjectArt';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project" aria-labelledby={`project-${project.id}`}>
      <div className="project-copy">
        <p className="kicker">{project.category}</p>
        <h3 id={`project-${project.id}`}>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-links">
          {project.links.map((link) => (
            <a key={link.href} href={link.href} aria-label={`${link.label}: ${project.title}`}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <ProjectArt kind={project.illustration} />
    </article>
  );
}
