import { useState } from 'react';
import { projects } from '../data';
import useFadeIn from '../hooks/useFadeIn';
import './Work.css';

export default function Work() {
  const f0 = useFadeIn(0);
  const f1 = useFadeIn(0.1);
  const f2 = useFadeIn(0.15);

  return (
    <section id="work" className="section work">
      <p {...f0} className="section-tag">My Projects</p>
      <h2 {...f1} className="section-title">Work I've Built</h2>
      <p {...f2} className="section-desc">
        Production-level full stack applications built to solve real business problems — from real estate to CRM platforms.
      </p>

      <div className="work__grid">
        {projects.map((proj, i) => (
          <ProjectCard key={proj.title} proj={proj} delay={0.2 + i * 0.12} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ proj, delay }) {
  const [hover, setHover] = useState(false);
  const fade = useFadeIn(delay);

  return (
    <div
      {...fade}
      className={`project-card ${hover ? 'project-card--hover' : ''}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="project-card__thumb" style={{ background: proj.bg }}>
        <div className="project-card__emoji">{proj.emoji}</div>
      </div>
      <div className="project-card__body">
        <span className="project-card__type">{proj.type}</span>
        <h3 className="project-card__title">{proj.title}</h3>
        <p className="project-card__desc">{proj.desc}</p>
        <div className="project-card__tags">
          {proj.tags.map((tag) => (
            <span key={tag} className="project-card__tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
