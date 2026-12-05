import { useState } from 'react';
import {
  Code2,
  Cpu,
  Layers,
  Lock,
  ShieldAlert,
  TerminalSquare,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  cybersecurity: ShieldAlert,
  tools: TerminalSquare,
  development: Layers,
  'ai-data': Cpu,
  'core-areas': Lock,
};

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const visibleCategories: SkillCategory[] =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>Capabilities</span>
          </div>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Structured across programming, offensive and defensive security,
            tooling, software development, and intelligent systems.
          </p>
        </div>

        <div
          className="skills-filter-bar reveal"
          role="tablist"
          aria-label="Filter skill categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            className={`filter-pill ${activeFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === category.id}
              className={`filter-pill ${activeFilter === category.id ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(category.id)}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <article
                key={category.id}
                className="skill-card glass-card glass-card-interactive reveal"
              >
                <div className="skill-card-head">
                  <div className="skill-icon-box" aria-hidden="true">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="skill-card-title">{category.title}</h3>
                    <p className="skill-card-subtitle">{category.subtitle}</p>
                  </div>
                </div>

                <div className="skill-pills">
                  {category.items.map((skill) => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

