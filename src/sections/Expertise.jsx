import { useState } from 'react';
import { expertise } from '../data';
import useFadeIn from '../hooks/useFadeIn';
import './Expertise.css';

export default function Expertise() {
  const f0 = useFadeIn(0);
  const f1 = useFadeIn(0.1);
  const f2 = useFadeIn(0.15);

  return (
    <section id="expertise" className="section expertise">
      <p {...f0} className="section-tag">What I do</p>
      <h2 {...f1} className="section-title">Areas of Expertise</h2>
      <p {...f2} className="section-desc">
        Building modern, scalable web applications end-to-end — from clean UIs to robust APIs and solid database architecture.
      </p>

      <div className="expertise__grid">
        {expertise.map((item, i) => (
          <ExpertiseCard key={item.title} item={item} delay={0.2 + i * 0.1} />
        ))}
      </div>
    </section>
  );
}

function ExpertiseCard({ item, delay }) {
  const [hover, setHover] = useState(false);
  const fade = useFadeIn(delay);

  return (
    <div
      {...fade}
      className={`expertise-card ${hover ? 'expertise-card--hover' : ''}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="expertise-card__glow" />
      <div>
        <div className="expertise-card__icon">{item.icon}</div>
        <h3 className="expertise-card__title">{item.title}</h3>
        <p className="expertise-card__desc">{item.desc}</p>
      </div>
      <a href="#contact" className="expertise-card__link">
        Let's discuss <span className="expertise-card__arrow">→</span>
      </a>
    </div>
  );
}
