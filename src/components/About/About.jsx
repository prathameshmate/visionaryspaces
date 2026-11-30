import { CLIENT_DATA } from '../../data/clientData';
import { ArrowRightIcon } from '../common/Icons';
import { ScrollReveal } from '../common/ScrollReveal';
import './About.css';

export function About() {
  const { about, images } = CLIENT_DATA;

  return (
    <section id="about" className="section-padding about-section">
      <div className="container-editorial">
        <div className="about-grid">
          <div className="about-text-col">
            <ScrollReveal delay={0}>
              <p className="eyebrow about-eyebrow">{about.eyebrow}</p>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <blockquote className="about-quote">{about.quote}</blockquote>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="editorial-body about-description">
                {about.description}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <a href={about.ctaHref} className="arrow-link">
                <span>{about.ctaLabel}</span>
                <ArrowRightIcon />
              </a>
            </ScrollReveal>
          </div>

          <div className="about-image-col">
            <ScrollReveal delay={200}>
              <div className="about-image-frame">
                <img
                  src={images.portrait}
                  alt={images.portraitAlt}
                  loading="lazy"
                  className="about-image"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
