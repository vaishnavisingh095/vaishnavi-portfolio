import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { AnimatedAvatar } from './AnimatedAvatar';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(PROFILE.heroWords[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.min(window.scrollY, 520);
      setScrollOffset(y);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const current = PROFILE.heroWords[wordIndex];
    const delay = isDeleting ? 55 : charCount === current.length ? 1900 : 95;

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount === 0) {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % PROFILE.heroWords.length);
      } else {
        setCharCount((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, wordIndex]);

  const typedWord = PROFILE.heroWords[wordIndex].slice(0, charCount);

  return (
    <section id="hero" className="hero" aria-label="Intro">
      <div className="hero-eyebrow">
        <span className="kdot" aria-hidden="true" />
        <span>{PROFILE.eyebrow}</span>
      </div>

      <h1 className="hero-h1">
        I turn complex data &amp; systems into products people{' '}
        <em>
          {typedWord}
          <span className="tcaret" aria-hidden="true" />
        </em>
      </h1>

      <div className="hero-ctas">
        <a href="#work" className="btn-pill btn-pill--outline" data-cursor="scroll to work">
          View my work ↓
        </a>
        <button
          type="button"
          onClick={onOpenResume}
          className="btn-pill btn-pill--solid"
          data-cursor="open resume"
        >
          Resume ↗
        </button>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="btn-pill btn-pill--outline"
          data-cursor="github ↗"
        >
          GitHub ↗
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="btn-pill btn-pill--outline"
          data-cursor="linkedin ↗"
        >
          LinkedIn ↗
        </a>
      </div>

      <div
        className="hero-stage"
        data-cursor="say hi 👋"
        style={{
          transform: `translateY(${scrollOffset * 0.28}px) scale(${Math.max(0.86, 1 - scrollOffset * 0.00025)})`,
          opacity: Math.max(0.15, 1 - scrollOffset / 560),
        }}
      >
        <div className="halo" aria-hidden="true" />
        <div className="hero-floor" aria-hidden="true" />
        <AnimatedAvatar
          src="./hero-avatar.jpg"
          alt="3D illustration of Vaishnavi Singh working on a laptop in a lavender armchair"
          variant="hero"
        />
      </div>
    </section>
  );
}
