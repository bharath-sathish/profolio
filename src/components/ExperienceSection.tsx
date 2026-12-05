import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>Career Journey</span>
          </div>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            Hands-on cybersecurity internships spanning Web Application VAPT,
            L1 SOC operations, threat analysis, and incident response.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline-track" aria-hidden="true" />

          {EXPERIENCES.map((exp, index) => (
            <article key={exp.id} className="timeline-item reveal">
              <div className="timeline-node" aria-hidden="true">
                <span className="timeline-node-core" />
              </div>

              <div className="timeline-card glass-card glass-card-interactive">
                <div className="timeline-card-top">
                  <div className="timeline-company-wrap">
                    <span className="timeline-index">0{index + 1}</span>
                    <div>
                      <h3 className="timeline-company">{exp.company}</h3>
                      <p className="timeline-role">
                        <Briefcase size={15} aria-hidden="true" />
                        <span>{exp.role}</span>
                      </p>
                    </div>
                  </div>

                  <div className="timeline-meta">
                    <span className="meta-pill">
                      <Calendar size={14} aria-hidden="true" />
                      <span>{exp.period}</span>
                    </span>
                    <span className="meta-pill">
                      <MapPin size={14} aria-hidden="true" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                <ul className="timeline-highlights">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

