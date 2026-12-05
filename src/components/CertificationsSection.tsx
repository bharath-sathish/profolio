import { useState } from 'react';
import { Award, BadgeCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolio';

type FilterType = 'All' | CertificationItem['category'];

const FILTERS: FilterType[] = [
  'All',
  'Cybersecurity',
  'Internship',
  'AI & Tech',
  'Recognition',
];

export function CertificationsSection() {
  const [filter, setFilter] = useState<FilterType>('All');

  const items =
    filter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === filter);

  const renderIcon = (category: CertificationItem['category']) => {
    switch (category) {
      case 'Recognition':
        return <Award size={19} />;
      case 'Internship':
        return <BadgeCheck size={19} />;
      case 'AI & Tech':
        return <Sparkles size={19} />;
      default:
        return <ShieldCheck size={19} />;
    }
  };

  return (
    <section id="certifications" className="section certifications-section">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>Credentials</span>
          </div>
          <h2 className="section-title">Certifications &amp; Training</h2>
          <p className="section-subtitle">
            Verified cybersecurity simulations, internship completions, network
            security training, and continuous learning credentials.
          </p>
        </div>

        <div
          className="skills-filter-bar reveal"
          role="tablist"
          aria-label="Filter certifications"
        >
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`filter-pill ${filter === cat ? 'is-active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="cert-grid">
          {items.map((cert) => (
            <article
              key={cert.id}
              className="cert-card glass-card glass-card-interactive reveal"
            >
              <div className="cert-card-top">
                <div className="cert-icon-box" aria-hidden="true">
                  {renderIcon(cert.category)}
                </div>
                <div className="cert-badges">
                  <span className="cert-category-pill">{cert.category}</span>
                  {cert.year && (
                    <span className="cert-year-pill">{cert.year}</span>
                  )}
                </div>
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

