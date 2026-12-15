import { CLIENT_DATA } from '../../data/clientData';
import { ArrowRightIcon } from '../common/Icons';
import { ScrollReveal } from '../common/ScrollReveal';
import './CtaSection.css';

export function CtaSection() {
  const { cta, social, email } = CLIENT_DATA;

  return (
    <section className="cta-section" aria-label="Design philosophy and inquiry">
      <div className="container-editorial">
        <ScrollReveal delay={0}>
          <div className="cta-plaque">
            <div className="cta-quote-col">

              <h2 className="cta-heading">
                {cta.headingPrefix}
                <em className="cta-emphasis">{cta.headingEmphasis}</em>
              </h2>

              <p className="cta-lines" aria-label={cta.lines?.join(' ')}>
                {cta.lines
                  ? cta.lines.map((line) => (
                    <span key={line} className="cta-line">
                      {line}
                    </span>
                  ))
                  : cta.description}
              </p>
            </div>

            <div className="cta-action-card">
              <span className="cta-action-kicker">Collaborate</span>
              <p className="cta-action-note">
                Available for architectural design, interiors, BIM coordination,
                and façade detailing.
              </p>

              <div className="cta-action-buttons">
                <a href={cta.buttonHref} className="cta-primary-pill">
                  <span>{cta.buttonLabel}</span>
                  <ArrowRightIcon />
                </a>
                <a href={social.email} className="cta-secondary-link">
                  {email}
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
