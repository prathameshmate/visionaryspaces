import { CLIENT_DATA } from '../../data/clientData';
import { ArrowRightIcon } from '../common/Icons';
import './Hero.css';

export function Hero() {
  const { hero, images } = CLIENT_DATA;

  return (
    <section id="hero" className="hero-section">
      <div className="container-editorial hero-container">
        <div className="hero-grid">
          <div className="hero-text-col">
            <p className="eyebrow hero-eyebrow">{hero.eyebrow}</p>
            <h1 className="editorial-h1 hero-title">
              <span className="hero-title-small">{hero.headingSmall}</span>
              <span className="hero-title-large">{hero.headingLarge}</span>
            </h1>
            <p className="hero-subtitle">{hero.subtitle}</p>
            <a href={hero.ctaHref} className="arrow-link">
              <span>{hero.ctaLabel}</span>
              <ArrowRightIcon />
            </a>
          </div>

          <div className="hero-image-col">
            <div className="hero-image-frame">
              <img
                src={images.portrait}
                alt={images.portraitAlt}
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
