import { ArrowDownRight, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { HERO_DATA } from '../data/portfolio';
import { HeroCanvas3D } from './HeroCanvas3D';

export function HeroSection() {
  return (
    <section id="top" className="hero-section">
      {/* Decorative soft 3D glass orbs in CSS for layered depth */}
      <div className="hero-glass-orb hero-orb-left" aria-hidden="true" />
      <div className="hero-glass-orb hero-orb-right" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="section-eyebrow hero-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>B.E. CSE — Cyber Security</span>
          </div>

          <h1 className="hero-title">{HERO_DATA.greeting}</h1>

          <p className="hero-subheading">{HERO_DATA.subheading}</p>

          <p className="hero-intro">{HERO_DATA.intro}</p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn-primary">
              <span>Explore My Work</span>
              <ArrowRight size={17} strokeWidth={2.2} />
            </a>
            <a href="#contact" className="btn-secondary">
              <span>Let&apos;s Connect</span>
              <ArrowDownRight size={17} strokeWidth={2.1} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-sculpture-stage">
            <div className="hero-glow-halo" aria-hidden="true" />
            <HeroCanvas3D />

            {/* Floating Glass Skill Labels */}
            <div className="floating-skill-chip chip-1 glass-card">
              <ShieldCheck size={14} className="chip-icon" />
              <span>{HERO_DATA.floatingLabels[0]}</span>
            </div>
            <div className="floating-skill-chip chip-2 glass-card">
              <span className="chip-dot" />
              <span>{HERO_DATA.floatingLabels[1]}</span>
            </div>
            <div className="floating-skill-chip chip-3 glass-card">
              <Sparkles size={14} className="chip-icon" />
              <span>{HERO_DATA.floatingLabels[2]}</span>
            </div>
            <div className="floating-skill-chip chip-4 glass-card">
              <span className="chip-dot" />
              <span>{HERO_DATA.floatingLabels[3]}</span>
            </div>
            <div className="floating-skill-chip chip-5 glass-card">
              <span className="chip-dot" />
              <span>{HERO_DATA.floatingLabels[4]}</span>
            </div>
            <div className="floating-skill-chip chip-6 glass-card">
              <span className="chip-dot" />
              <span>{HERO_DATA.floatingLabels[5]}</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll to About Me">
        <span className="scroll-mouse">
          <span className="scroll-wheel" />
        </span>
        <span className="scroll-label">Scroll to explore</span>
      </a>
    </section>
  );
}

