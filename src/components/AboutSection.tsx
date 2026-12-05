import { ABOUT_DATA } from '../data/portfolio';
import { AboutCanvas3D } from './AboutCanvas3D';

export function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-visual-col reveal">
            <div className="about-visual-card glass-card">
              <div className="about-visual-glow" aria-hidden="true" />
              <AboutCanvas3D />
              <div className="about-visual-caption glass-card">
                <span className="caption-pill">Chennai, Tamil Nadu</span>
                <span className="caption-text">
                  Dhanalakshmi College of Engineering
                </span>
              </div>
            </div>
          </div>

          <div className="about-content-col reveal">
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              <span>About Me</span>
            </div>

            <h2 className="section-title">{ABOUT_DATA.title}</h2>

            <div className="about-paragraphs">
              {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="about-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about-highlights">
              {ABOUT_DATA.highlights.map((item) => (
                <div key={item.label} className="about-highlight-card glass-card">
                  <span className="highlight-label">{item.label}</span>
                  <span className="highlight-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

