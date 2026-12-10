import { useEffect, useRef, useState } from 'react';
import { PROFILE, PROJECTS, ProjectCaseStudy } from '../data/portfolio';
import { AnimatedAvatar } from './AnimatedAvatar';

interface SelectedWorkProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

function ProjectMockup({ project }: { project: ProjectCaseStudy }) {
  const snippetByType: Record<ProjectCaseStudy['mockupType'], string[]> = {
    lenden: [
      'POST /api/voice/parse  [Sarvam AI]',
      '→ intent: ["PAYMENT_RX", "CREDIT_DEBIT"]',
      '→ fifoMatch(ledgerId, ₹14,500) ✓',
      '✓ 89/89 Vitest invariants passing',
    ],
    reachinbox: [
      'BullMQ Worker · Queue: email-dispatch',
      '→ batch: 1,000+ recipients · rate: 25/s',
      '→ retryPolicy: exponential(backoff=2000ms)',
      '✓ 0 SMTP throttles · audit log synced',
    ],
    forgeai: [
      'ForgeAI Compiler · LiteLLM Router',
      '→ parsed: domain_spec.md → AgentSchema',
      '→ evalSuite: 22/24 passed (LLM Judge)',
      '✓ critic-optimizer refined prompt v3',
    ],
    litellm: [
      'BerriAI/litellm · PRs #54948 & #56681',
      '→ normalize(httpAuthSecurityScheme)',
      '→ flattenClaudeCodeToolBlocks(nonNative)',
      '✓ Pytest regression suites passing',
    ],
    clipy: [
      'clipy-recorder/clipy · PR #1009 [MERGED]',
      '→ SENTENCE_END += [। ॥ ؟ ۔ ։ ። ፧ ။ ។]',
      '→ TS (@clipy/transcribe) ↔ Rust parity',
      '✓ 132/132 Vitest tests passing',
    ],
    analytics: [
      'Razorpay Pricing Strategy · 213,958 txns',
      '→ Kaplan-Meier (99.0% vs 88.3%) + DiD',
      '→ 15 scenarios (₹68.12 Cr GTV) + CUPED RCT',
      '✓ 1.00% new-merchant promo → +₹3.03 L',
    ],
  };

  return (
    <div className="pshot" style={{ background: project.accentBg }}>
      <div className="pshot-bar">
        <div className="pshot-dots">
          <span />
          <span />
          <span />
        </div>
        <span>{project.index} · Architecture</span>
      </div>
      <div className="pshot-body">
        {snippetByType[project.mockupType].map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
      <div className="pshot-foot">
        <span>{project.metrics[0].value}</span>
        <span>{project.liveUrl ? 'Live + Source ↗' : 'GitHub Source ↗'}</span>
      </div>
    </div>
  );
}

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-idx'));
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
            }
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const current = PROJECTS[activeIdx] || PROJECTS[0];

  const scrollToCard = (idx: number) => {
    cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="work" className="worksec" aria-label="Selected Work">
      <div className="work-grid">
        <div className="work-sticky">
          <div className="eyebrow eyebrow--light">
            <span className="kdot" aria-hidden="true" />
            <span>Selected Work</span>
          </div>

          <div className="speech-bubble speech-bubble--pink" key={current.id}>
            {current.speechBubble}
          </div>

          <div className="work-avatar-stage">
            <AnimatedAvatar
              src="./wave-avatar.jpg"
              alt={PROFILE.name}
              variant="wave"
            />
          </div>

          <div className="work-dots" aria-label="Project progress">
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`work-dot ${idx === activeIdx ? 'active' : ''}`}
                aria-label={`Jump to ${p.title}`}
                onClick={() => scrollToCard(idx)}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="work-right-header">
            <div className="work-counter">
              Selected Work {activeIdx + 1} / {PROJECTS.length}
            </div>
            <h2 className="display-h2" style={{ color: 'var(--paper)' }}>
              {current.sectionHeadline} <em>{current.sectionEmphasis}</em>
            </h2>
          </div>

          <div className="work-deck">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-idx={idx}
                className="work-card"
                style={{ top: `${72 + idx * 14}px` }}
              >
                <div className="work-card-top">
                  <div>
                    <div className="work-card-cat">{project.category}</div>
                    <h3 className="work-card-title">{project.title}</h3>
                    <p className="work-card-desc">{project.summary}</p>
                    <div className="work-tags">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tag-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="work-card-actions">
                      <button
                        type="button"
                        className="btn-pill btn-pill--solid"
                        onClick={() => onSelectProject(project)}
                        data-cursor="open case study"
                      >
                        {project.ctaLabel} →
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-pill btn-pill--outline"
                          data-cursor="live demo ↗"
                        >
                          Live ↗
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-pill btn-pill--outline"
                        data-cursor="view repo ↗"
                      >
                        Code ↗
                      </a>
                    </div>
                  </div>

                  <ProjectMockup project={project} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
