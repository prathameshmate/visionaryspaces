import { CLIENT_DATA } from '../../data/clientData';
import { MessageCircleIcon } from '../common/Icons';
import './Contact.css';

export function Contact() {
  const { clientName, roleTitle, social, images, footer } = CLIENT_DATA;

  return (
    <>
      <section id="contact" className="contact-section" aria-label="Contact">
        <div className="contact-container">
          <div className="contact-card">
            <img
              src={images.contactBackground}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="contact-bg-image"
            />
            <div className="contact-bg-overlay" aria-hidden="true" />

            <div className="contact-content">
              <nav
                className="contact-glass-pill"
                aria-label="Direct contact links"
              >
                <a href={social.email} className="contact-pill-link">
                  Email
                </a>
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-pill-link"
                >
                  Instagram
                </a>
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-pill-link"
                >
                  LinkedIn
                </a>
                <a
                  href={social.email}
                  className="contact-pill-icon-btn"
                  aria-label={`Email ${clientName}`}
                >
                  <MessageCircleIcon className="contact-pill-icon" />
                </a>
              </nav>

              <div className="contact-identity">
                <div className="contact-selection-box">
                  <div
                    className="selection-handle-bar is-left"
                    aria-hidden="true"
                  >
                    <div className="selection-handle-dot is-top" />
                  </div>
                  <div
                    className="selection-handle-bar is-right"
                    aria-hidden="true"
                  >
                    <div className="selection-handle-dot is-bottom" />
                  </div>
                  <h2 className="contact-name">{clientName}</h2>
                </div>
                <p className="contact-role">{roleTitle}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="contact-footer">
        <div className="container-editorial contact-footer-inner">
          <div className="contact-footer-bar">
            <p className="contact-footer-meta">{footer.copyright}</p>
            <p className="contact-footer-meta">{footer.studioLabel}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
