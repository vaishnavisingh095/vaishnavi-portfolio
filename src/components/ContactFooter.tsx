import { PROFILE } from '../data/portfolio';
import { AnimatedAvatar } from './AnimatedAvatar';

interface ContactFooterProps {
  onOpenResume: () => void;
}

export function ContactFooter({ onOpenResume }: ContactFooterProps) {
  return (
    <footer id="contact" className="contact" aria-label="Contact">
      <div className="ct-grid">
        <div>
          <div className="eyebrow eyebrow--light">
            <span className="kdot" aria-hidden="true" />
            <span>Contact</span>
          </div>
          <h2 className="ct-h2">
            Let’s build something people <em>use.</em>
          </h2>

          <div className="ct-actions">
            <a
              href={`mailto:${PROFILE.email}`}
              className="btn-pill btn-pill--pink"
              data-cursor="say hi"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="btn-pill btn-pill--ghost-light"
              data-cursor="github ↗"
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-pill btn-pill--ghost-light"
              data-cursor="connect ↗"
            >
              LinkedIn ↗
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="btn-pill btn-pill--ghost-light"
              data-cursor="open resume"
            >
              Resume ↗
            </button>
          </div>
        </div>

        <div className="ct-visual" data-cursor="bye for now 👋">
          <AnimatedAvatar
            src="./wave-avatar.jpg"
            alt="3D character illustration of Vaishnavi Singh waving goodbye"
            variant="wave"
          />
          <div className="ct-soon">see you soon!</div>
        </div>
      </div>

      <div className="ct-foot">
        <span>© 2026 {PROFILE.name}</span>
        <a href="#hero" data-cursor="back to top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
