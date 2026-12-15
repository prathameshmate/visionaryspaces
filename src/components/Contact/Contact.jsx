import { useEffect, useRef, useState } from 'react';
import { CLIENT_DATA } from '../../data/clientData';
import { ArrowRightIcon } from '../common/Icons';
import { ScrollReveal } from '../common/ScrollReveal';
import './Contact.css';

export function Contact() {
  const { clientName, email, social, footer } = CLIENT_DATA;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(email);
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = social.email;
    }
  };

  const contactRows = [
    {
      label: 'Direct Email',
      value: email,
      href: social.email,
      external: false,
    },
    {
      label: 'Phone',
      value: '+91 9145027197',
      href: 'tel:+919145027197',
      external: false,
    },
    {
      label: 'Instagram',
      value: '@pranali_mate_',
      href: social.instagram,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: 'Pranali Mate',
      href: social.linkedin,
      external: true,
    },
  ];

  return (
    <>
      <section id="contact" className="contact-section" aria-label="Contact">
        <div className="container-editorial">
          <div className="contact-grid">
            <div className="contact-lead-col">
              <ScrollReveal delay={0}>
                <p className="contact-eyebrow">Get in Touch</p>
                <h2 className="contact-heading">
                  Let&apos;s discuss your next space.
                </h2>
                <p className="contact-summary">
                  Open to architectural design commissions, interior projects,
                  BIM coordination, and studio collaborations.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <div className="contact-email-box">
                  <span className="contact-email-text">{email}</span>
                  <div className="contact-email-actions">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={`contact-copy-btn${copied ? ' is-copied' : ''}`}
                      aria-live="polite"
                    >
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                    <a
                      href={social.email}
                      className="contact-mail-btn"
                      aria-label={`Compose email to ${clientName}`}
                    >
                      <span>Mail</span>
                      <ArrowRightIcon />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="contact-directory-col">
              <ScrollReveal delay={150}>
                <div className="contact-directory-header">
                  <span className="contact-directory-name">{clientName}</span>
                </div>

                <ul className="contact-directory-list">
                  {contactRows.map((row) => (
                    <li key={row.label} className="contact-directory-item">
                      <a
                        href={row.href}
                        target={row.external ? '_blank' : undefined}
                        rel={row.external ? 'noopener noreferrer' : undefined}
                        className="contact-directory-link"
                      >
                        <span className="contact-directory-label">
                          {row.label}
                        </span>
                        <span className="contact-directory-value-wrap">
                          <span className="contact-directory-value">
                            {row.value}
                          </span>
                          <ArrowRightIcon className="contact-directory-arrow" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      <footer className="contact-footer">
        <div className="container-editorial contact-footer-inner">
          <div className="contact-footer-bar">
            <p className="contact-footer-meta">{footer.copyright}</p>

            <nav className="contact-footer-nav" aria-label="Footer navigation">
              <a href="#gallery" className="contact-footer-link">
                Gallery
              </a>
              <a href="#work" className="contact-footer-link">
                Projects
              </a>
              <a href="#about" className="contact-footer-link">
                About
              </a>
              <a href="#services" className="contact-footer-link">
                Services
              </a>
              <a href="#hero" className="contact-footer-link">
                Top ↑
              </a>
            </nav>

            <p className="contact-footer-meta">{footer.studioLabel}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
