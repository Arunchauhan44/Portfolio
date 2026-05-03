import { useState } from 'react';
import { personalInfo, skills, tools, aboutCards } from '../data';
import useFadeIn from '../hooks/useFadeIn';
import './About.css';

export default function About() {
  const f0 = useFadeIn(0);
  const f1 = useFadeIn(0.1);
  const f2 = useFadeIn(0.15, 'scale');
  const f3 = useFadeIn(0.2, 'right');

  return (
    <section id="about" className="section about">
      <p {...f0} className="section-tag">Introduction</p>
      <h2 {...f1} className="section-title">About me</h2>

      <div className="about__grid">
        <div {...f2} className="about__avatar-wrap">
          <div className="about__avatar">🧑‍💻</div>
        </div>

        <div {...f3} className="about__content">
          <p className="about__bio">{personalInfo.bio}</p>

          <div className="about__cards">
            {aboutCards.map((card, i) => (
              <AboutCard key={card.title} card={card} delay={i * 0.08} />
            ))}
          </div>

          <h4 className="about__sub-label">Skills</h4>
          <div className="about__skills">
            {skills.map((s) => (
              <span key={s.name} className="about__skill-chip">
                {s.icon} {s.name}
              </span>
            ))}
          </div>

          <h4 className="about__sub-label">Tools I use</h4>
          <div className="about__tools">
            {tools.map((t) => (
              <ToolIcon key={t.name} tool={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutCard({ card }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className={`about-card ${hover ? 'about-card--hover' : ''}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="about-card__icon">{card.icon}</div>
      <h3 className="about-card__title">{card.title}</h3>
      <p className="about-card__desc">{card.desc}</p>
    </div>
  );
}

function ToolIcon({ tool }) {
  return (
    <div className="tool-icon" title={tool.name}>
      <span>{tool.icon}</span>
    </div>
  );
}
