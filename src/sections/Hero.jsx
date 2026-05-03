import { useState, useEffect } from 'react';
import { personalInfo, skills } from '../data';
import './Hero.css';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  return (
    <section id="home" className={`hero ${loaded ? 'hero--loaded' : ''}`}>
      <div className="hero__bg-glow" />

      <div className="hero__avatar">👨‍💻</div>

      <h3 className="hero__greeting">
        Hi! I'm {personalInfo.name} 👋
      </h3>

      <h1 className="hero__title">
        <span className="hero__title-main">{personalInfo.role}</span>
        <span className="hero__title-sub">{personalInfo.tagline}</span>
      </h1>

      <p className="hero__bio">{personalInfo.bio}</p>

      <div className="hero__btns">
        <a href="#contact" className="hero__btn hero__btn--filled">Contact me →</a>
        <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hero__btn">GitHub ↗</a>
        <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hero__btn">LinkedIn ↗</a>
      </div>

      <div className="hero__skills">
        {skills.map((s) => (
          <span key={s.name} className="hero__skill-chip">
            {s.icon} {s.name}
          </span>
        ))}
      </div>
    </section>
  );
}
