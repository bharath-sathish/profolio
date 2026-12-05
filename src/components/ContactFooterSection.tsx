import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { CONTACT_DATA } from '../data/portfolio';

export function ContactFooterSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_DATA.email}`;
    }
  };

  return (
    <>
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="contact-glass-panel glass-card reveal">
            <div className="contact-glow-orb" aria-hidden="true" />

            <div className="contact-grid">
              <div className="contact-copy">
                <div className="section-eyebrow">
                  <span className="section-eyebrow-dot" />
                  <span>Get In Touch</span>
                </div>
                <h2 className="contact-heading">{CONTACT_DATA.heading}</h2>
                <p className="contact-text">{CONTACT_DATA.text}</p>

                <div className="contact-cta-group">
                  <a
                    href={`mailto:${CONTACT_DATA.email}`}
                    className="btn-primary"
                  >
                    <Send size={16} />
                    <span>Contact Me</span>
                  </a>

                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={handleCopyEmail}
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
                  </button>
                </div>
              </div>

              <div className="contact-links-col">
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="contact-link-card glass-card glass-card-interactive"
                >
                  <div className="contact-link-icon" aria-hidden="true">
                    <Mail size={20} />
                  </div>
                  <div className="contact-link-meta">
                    <span className="contact-link-label">Email</span>
                    <span className="contact-link-value">
                      {CONTACT_DATA.email}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="contact-link-arrow"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={CONTACT_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-card glass-card glass-card-interactive"
                >
                  <div className="contact-link-icon" aria-hidden="true">
                    <Linkedin size={20} />
                  </div>
                  <div className="contact-link-meta">
                    <span className="contact-link-label">LinkedIn</span>
                    <span className="contact-link-value">
                      linkedin.com/in/-bharath-s-s
                    </span>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="contact-link-arrow"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={CONTACT_DATA.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-card glass-card glass-card-interactive"
                >
                  <div className="contact-link-icon" aria-hidden="true">
                    <Globe size={20} />
                  </div>
                  <div className="contact-link-meta">
                    <span className="contact-link-label">Portfolio</span>
                    <span className="contact-link-value">
                      bharath-sathish.github.io/BHARATH-PROTFOLIO
                    </span>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="contact-link-arrow"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-card glass-card">
            <div className="footer-brand">
              <div className="footer-name-row">
                <span className="nav-brand-orb" aria-hidden="true" />
                <span className="footer-name">Bharath S S</span>
              </div>
              <p className="footer-tagline">
                Designed with curiosity. Built with purpose.
              </p>
            </div>

            <div className="footer-actions">
              <a
                href={CONTACT_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon-link"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="footer-icon-link"
                aria-label="Email Bharath S S"
                title={CONTACT_DATA.email}
              >
                <Mail size={18} />
              </a>
              <a href="#top" className="footer-top-link">
                <span>Back to top</span>
                <ArrowUp size={15} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

