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
              <div className="about-paragraphs">
                {about.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`editorial-body about-paragraph ${
                      index === 0 ? 'is-lead' : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <a href={about.ctaHref} className="arrow-link about-cta">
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
