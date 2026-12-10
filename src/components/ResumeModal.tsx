import { useEffect } from 'react';
import { CERTIFICATIONS, EXPERIENCES, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="cs-backdrop" role="dialog" aria-modal="true" aria-label="Resume" onClick={onClose}>
      <div className="cs-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cs-topbar">
          <div className="eyebrow">
            <span className="kdot" aria-hidden="true" />
            <span>Resume · {PROFILE.name}</span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn-pill btn-pill--solid" onClick={() => window.print()}>
              Print / Save PDF
            </button>
            <button type="button" className="btn-pill btn-pill--outline" onClick={onClose}>
              Close ✕
            </button>
          </div>
        </div>

        <div className="cs-body" style={{ maxWidth: 880, margin: '0 auto' }}>
          <h2 className="display-h2" style={{ marginTop: 0 }}>
            {PROFILE.name}
          </h2>
          <p style={{ color: 'var(--mute)', fontSize: 14, marginTop: 8 }}>
            {PROFILE.degree} · {PROFILE.university} ({PROFILE.gradYear}) · CGPA: {PROFILE.cgpa}
          </p>
          <p style={{ color: 'var(--navy)', fontSize: 14, fontWeight: 600 }}>
            {PROFILE.phone} · {PROFILE.email} ·{' '}
            <a href={PROFILE.github} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
              GitHub
            </a>{' '}
            ·{' '}
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
              LinkedIn
            </a>
          </p>

          <div className="cs-section">
            <h3>Summary</h3>
            <p>
              B.Tech CSE student at SRMIST graduating in 2027 with hands-on experience in backend
              engineering, distributed message queues, REST APIs, and database architecture using
              TypeScript and Python. Proven open-source contributor to premier production frameworks
              (LiteLLM, Clipy) with a track record in building fault-tolerant services, test automation,
              and applied AI systems.
            </p>
          </div>

          <div className="cs-section">
            <h3>Technical Skills</h3>
            <div style={{ display: 'grid', gap: 8 }}>
              {SKILL_GROUPS.map((g) => (
                <div key={g.label} style={{ fontSize: 14 }}>
                  <strong>{g.label}:</strong>{' '}
                  <span style={{ color: 'var(--mute)' }}>{g.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="cs-section">
            <h3>Featured Projects &amp; Open Source</h3>
            <ul>
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong> ({p.stack.join(', ')}) — {p.summary}
                </li>
              ))}
            </ul>
          </div>

          <div className="cs-section">
            <h3>Experience &amp; Leadership</h3>
            <ul>
              {EXPERIENCES.map((exp) => (
                <li key={exp.num}>
                  <strong>
                    {exp.org} — {exp.role}
                  </strong>{' '}
                  ({exp.period}): {exp.highlights[0]}
                </li>
              ))}
            </ul>
          </div>

          <div className="cs-section">
            <h3>Certifications</h3>
            <ul>
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.name}>
                  <strong>{cert.name}</strong> — {cert.issuer}
                  {cert.date ? ` (${cert.date})` : ''} ·{' '}
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ textDecoration: 'underline' }}
                  >
                    View Certificate ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="cs-section">
            <h3>Achievements</h3>
            <ul>
              <li>8th Place (Score: 96.67) on public leaderboard in the Great Indian FDE Hiring Hackathon 2026 by MachineHack.</li>
              <li>Top 10 Finalist out of 100+ competing teams in the Genesis Hackathon.</li>
              <li>Solved 200+ LeetCode problems; earned a 5-Star SQL badge on HackerRank.</li>
              <li>Active participant in national engineering challenges including Razorpay Buildathon and Groww 72-Hour Challenge.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
