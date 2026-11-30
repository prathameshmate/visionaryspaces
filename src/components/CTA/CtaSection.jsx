import { CLIENT_DATA } from '../../data/clientData';
import { ArrowRightIcon } from '../common/Icons';
import { ScrollReveal } from '../common/ScrollReveal';
import './CtaSection.css';

export function CtaSection() {
  const { cta } = CLIENT_DATA;

  return (
    <section className="section-padding cta-section">
      <div className="container-editorial">
        <div className="cta-inner">
          <ScrollReveal delay={0}>
            <h2 className="editorial-h2 cta-heading">
              {cta.headingPrefix}
              <em className="cta-emphasis">{cta.headingEmphasis}</em>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <p className="editorial-body cta-description">{cta.description}</p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <a href={cta.buttonHref} className="cta-button">
              <span>{cta.buttonLabel}</span>
              <ArrowRightIcon />
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
