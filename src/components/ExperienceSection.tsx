import { useState } from 'react';
import { EXPERIENCES, SKILL_GROUPS } from '../data/portfolio';

export function ExperienceSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="xps" aria-label="Experience">
      <div className="xps-head">
        <div>
          <div className="eyebrow">
            <span className="kdot" aria-hidden="true" />
            <span>Experience &amp; Open Source</span>
          </div>
          <h2 className="display-h2">
            Where I’ve <em>shipped.</em>
          </h2>
        </div>
        <div className="xps-span">2023 — Present</div>
      </div>

      <div className="xps-list">
        {EXPERIENCES.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.num} className={`xp-row ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="xp-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                data-cursor={isOpen ? 'collapse' : 'expand'}
              >
                <span className="xp-num">{item.num}</span>
                <span className="xp-org">{item.org}</span>
                <span className="xp-role">{item.role}</span>
                <span className="xp-period">{item.period}</span>
                <span className="xp-plus" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen && (
                <div className="xp-body">
                  <ul className="xp-highlights">
                    {item.highlights.map((hl, hIdx) => (
                      <li key={hl}>
                        <span className="idx">0{hIdx + 1}</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="xp-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="xp-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="skills-strip" aria-label="Technical Skills">
        {SKILL_GROUPS.map((group) => (
          <div key={group.label} className="skill-group">
            <h4>{group.label}</h4>
            <div className="skill-pills">
              {group.items.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
