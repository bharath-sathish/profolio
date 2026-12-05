import { Calendar, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION } from '../data/portfolio';

export function EducationAchievementsSection() {
  return (
    <>
      <section id="education" className="section education-section">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              <span>Academic Background</span>
            </div>
            <h2 className="section-title">Education</h2>
            <p className="section-subtitle">
              Academic foundation in Computer Science and Engineering with a
              dedicated specialization in Cyber Security.
            </p>
          </div>

          <div className="education-timeline">
            <div className="timeline-track" aria-hidden="true" />
            {EDUCATION.map((edu) => (
              <article key={edu.id} className="timeline-item reveal">
                <div className="timeline-node" aria-hidden="true">
                  <span className="timeline-node-core" />
                </div>

                <div className="edu-card glass-card glass-card-interactive">
                  <div className="edu-icon-box" aria-hidden="true">
                    <GraduationCap size={22} />
                  </div>
                  <div className="edu-body">
                    <div className="edu-top-row">
                      <h3 className="edu-institution">{edu.institution}</h3>
                      <div className="timeline-meta">
                        <span className="meta-pill">
                          <Calendar size={14} aria-hidden="true" />
                          <span>{edu.period}</span>
                        </span>
                        <span className="meta-pill">
                          <MapPin size={14} aria-hidden="true" />
                          <span>{edu.location}</span>
                        </span>
                      </div>
                    </div>
                    <p className="edu-degree">{edu.degree}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="achievements" className="section achievements-section">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              <span>Milestones</span>
            </div>
            <h2 className="section-title">Achievements</h2>
            <p className="section-subtitle">
              Recognition earned through academic dedication, practical
              internships, and industry-aligned training programs.
            </p>
          </div>

          <div className="achievements-grid">
            {ACHIEVEMENTS.map((item, idx) => (
              <article
                key={item.id}
                className="achievement-card glass-card glass-card-interactive reveal"
              >
                <div className="achievement-top">
                  <div className="achievement-icon-box" aria-hidden="true">
                    <Trophy size={20} />
                  </div>
                  <span className="achievement-index">0{idx + 1}</span>
                </div>
                <span className="achievement-tag">{item.tag}</span>
                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-detail">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

