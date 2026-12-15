import { CLIENT_DATA } from '../../data/clientData';
import { ArrowRightIcon } from '../common/Icons';
import { ScrollReveal } from '../common/ScrollReveal';
import './About.css';

function renderParagraphBody(paragraph) {
  if (paragraph.highlight) {
    return (
      <>
        {paragraph.before}
        <strong className="about-highlight">{paragraph.highlight}</strong>
        {paragraph.after}
      </>
    );
  }
  return paragraph.lead || paragraph.text;
}

export function About() {
  const { about, images } = CLIENT_DATA;

  return (
    <section id="about" className="section-padding about-section">
      <div className="container-editorial">
        <div className="about-grid">
          <div className="about-text-col">
            <ScrollReveal delay={0}>
              <h2 className="about-heading">{about.heading}</h2>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="about-paragraphs">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index} className="about-paragraph">
                    {renderParagraphBody(paragraph)}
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
            <ScrollReveal delay={150}>
              <div className="about-image-frame">
                <img
                  src={images.portrait}
                  alt={images.portraitAlt}
                  loading="lazy"
                  decoding="async"
                  className="about-image"
                />
              </div>

              <div className="about-profile-meta">
                <h3 className="about-profile-name">
                  {about.profile.fullName}
                </h3>
                <dl className="about-profile-details">
                  {about.profile.details.map((item) => (
                    <div key={item.label} className="about-profile-row">
                      <dt className="about-profile-label">{item.label}</dt>
                      <dd className="about-profile-value">
                        {item.href ? (
                          <a href={item.href} className="about-profile-link">
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
