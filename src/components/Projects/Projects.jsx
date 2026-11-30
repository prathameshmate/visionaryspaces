import { CLIENT_DATA } from '../../data/clientData';
import { FEATURED_PROJECTS } from '../../data/projectsData';
import { ArrowRightIcon } from '../common/Icons';
import { ScrollReveal } from '../common/ScrollReveal';
import './Projects.css';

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
              <a
                href={CLIENT_DATA.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card"
                aria-label={`${project.title} (${project.category}, ${project.year}) — View on Instagram`}
              >
                <div
                  className="project-card-media"
                  style={{ aspectRatio: project.aspectRatio }}
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="project-card-image"
                  />
                  <div className="project-card-overlay" aria-hidden="true" />
                </div>

                <div className="project-card-meta">
                  <h3 className="project-card-title">{project.title}</h3>
                  <div className="project-card-details">
                    <span className="project-card-category">
                      {project.category}
                    </span>
                    <span className="project-card-dot" aria-hidden="true" />
                    <span>{project.year}</span>
                  </div>
                </div>
              </a>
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
