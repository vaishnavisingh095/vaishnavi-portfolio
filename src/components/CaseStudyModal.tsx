import { useEffect, useRef, useState } from 'react';
import { PROJECTS, ProjectCaseStudy } from '../data/portfolio';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelect: (project: ProjectCaseStudy) => void;
}

export function CaseStudyModal({ project, onClose, onSelect }: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [readPct, setReadPct] = useState(0);
  const [expanded, setExpanded] = useState(true);

  useEffect(() => {
    if (!project) return;
    setReadPct(0);
    setExpanded(true);
    if (dialogRef.current) dialogRef.current.scrollTop = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  const handleScroll = () => {
    const el = dialogRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) {
      setReadPct(100);
      return;
    }
    setReadPct(Math.min(100, Math.round((el.scrollTop / max) * 100)));
  };

  return (
    <div className="cs-backdrop" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <div
        ref={dialogRef}
        className="cs-dialog"
        onScroll={handleScroll}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cs-topbar">
          <div className="eyebrow">
            <span className="kdot" aria-hidden="true" />
            <span>
              Case study {project.index} · {project.category}
            </span>
          </div>
          <button type="button" className="btn-pill btn-pill--outline" onClick={onClose}>
            ← Back to work
          </button>
        </div>

        <div className="cs-body">
          <div className="cs-split">
            <aside className="cs-toc">
              <div className="cs-toc-title">On this page · {readPct}% read</div>
              <div style={{ display: 'grid', gap: 10 }}>
                <a href="#cs-overview">Overview &amp; Metrics</a>
                {expanded &&
                  project.deepDive.map((sec) => (
                    <a key={sec.num} href={`#cs-${sec.num}`}>
                      {sec.num} · {sec.title}
                    </a>
                  ))}
              </div>
            </aside>

            <div>
              <div id="cs-overview">
                <h2 className="display-h2" style={{ marginTop: 0 }}>
                  {project.title}
                </h2>
                <p style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--mute)', marginTop: 14 }}>
                  {project.summary}
                </p>

                <div className="work-tags" style={{ marginTop: 16 }}>
                  {project.stack.map((s) => (
                    <span key={s} className="tag-pill">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="cs-kpis">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="cs-kpi">
                      <div className="cs-kpi-val">{m.value}</div>
                      <div className="cs-kpi-lbl">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10 }}>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pill btn-pill--pink"
                    >
                      Live Demo ↗
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-pill btn-pill--solid"
                  >
                    GitHub Repository ↗
                  </a>
                  <button
                    type="button"
                    className="btn-pill btn-pill--outline"
                    onClick={() => setExpanded((e) => !e)}
                  >
                    {expanded ? 'Hide architecture deep dive' : 'Read the full case study'}
                  </button>
                </div>
              </div>

              {expanded &&
                project.deepDive.map((sec) => (
                  <div key={sec.num} id={`cs-${sec.num}`} className="cs-section">
                    <div className="eyebrow" style={{ marginBottom: 8 }}>
                      <span className="kdot" aria-hidden="true" />
                      <span>Section {sec.num}</span>
                    </div>
                    <h3>{sec.title}</h3>
                    <p>{sec.body}</p>
                    {sec.bullets && (
                      <ul>
                        {sec.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

              <div className="cs-footer-nav">
                <button
                  type="button"
                  className="btn-pill btn-pill--outline"
                  onClick={() => onSelect(prevProject)}
                >
                  ← {prevProject.index} · {prevProject.title.split('—')[0].trim()}
                </button>
                <button
                  type="button"
                  className="btn-pill btn-pill--solid"
                  onClick={() => onSelect(nextProject)}
                >
                  {nextProject.index} · {nextProject.title.split('—')[0].trim()} →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
