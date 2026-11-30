import { CLIENT_DATA } from '../../data/clientData';
import { ArrowRightIcon } from '../common/Icons';
import { ScrollReveal } from '../common/ScrollReveal';
import './Services.css';

export function Services() {
  const { services } = CLIENT_DATA;

  return (
    <section id="services" className="section-padding services-section">
      <div className="container-editorial">
        <ScrollReveal>
          <div className="services-header">
            <p className="eyebrow services-eyebrow">{services.eyebrow}</p>
            <h2 className="editorial-h2">{services.heading}</h2>
          </div>
        </ScrollReveal>

        <div className="services-grid">
          {services.items.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 100}>
              <div className="service-card">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <div className="services-footer-cta">
            <a href={services.ctaHref} className="arrow-link">
              <span>{services.ctaLabel}</span>
              <ArrowRightIcon />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
