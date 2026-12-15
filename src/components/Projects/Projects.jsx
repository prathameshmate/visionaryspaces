import { CLIENT_DATA } from '../../data/clientData';
import { FEATURED_PROJECTS } from '../../data/projectsData';
import { ArrowRightIcon } from '../common/Icons';
import { ScrollReveal } from '../common/ScrollReveal';
import './Projects.css';

function ProjectCardContent({ project }) {
  return (
    <>
      <div
        className="project-card-media"
        style={{ aspectRatio: project.aspectRatio }}
      >
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          decoding="async"
          className="project-card-image"
          style={{ objectPosition: project.objectPosition || 'center' }}
        />
        <div className="project-card-overlay" aria-hidden="true" />
      </div>

      <div className="project-card-meta">
        <h3 className="project-card-title">{project.title}</h3>
        <div className="project-card-details">
          <span className="project-card-category">{project.category}</span>
          {project.href && (
            <>
              <span className="project-card-dot" aria-hidden="true" />
              <span className="project-card-link-hint">View Project</span>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export function Projects() {
  return (
    <section id="work" className="section-padding projects-section">
      <div className="container-editorial">
        <ScrollReveal>
          <div className="projects-header">
            <p className="eyebrow projects-eyebrow">Selected Work</p>
            <h2 className="editorial-h2">Projects</h2>
          </div>
        </ScrollReveal>

        <div className="projects-grid">
          {FEATURED_PROJECTS.map((project) => (
            <ScrollReveal key={project.id} delay={project.delay}>
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card"
                  aria-label={`${project.title} — View project on INI Design Studio`}
                >
                  <ProjectCardContent project={project} />
                </a>
              ) : (
                <article className="project-card project-card--static">
                  <ProjectCardContent project={project} />
                </article>
              )}
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <div className="projects-footer-cta">
            <a
              href={CLIENT_DATA.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-link"
            >
              <span>View All Projects</span>
              <ArrowRightIcon />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
