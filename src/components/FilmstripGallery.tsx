import { useEffect, useRef, useState } from 'react';
import { GALLERY_ITEMS } from '../data/portfolio';

export function FilmstripGallery() {
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');
  const [isSpinning, setIsSpinning] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [angle, setAngle] = useState(0);
  const dragRef = useRef<{ active: boolean; startX: number; startAngle: number }>({
    active: false,
    startX: 0,
    startAngle: 0,
  });

  useEffect(() => {
    if (viewMode !== '3d' || !isSpinning || isHovered) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      if (!dragRef.current.active) {
        setAngle((prev) => (prev + dt * 0.015) % 360);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, isSpinning, isHovered]);

  const count = GALLERY_ITEMS.length;
  const radius = 405;

  return (
    <section id="gallery" className="gal" aria-label="Project Gallery">
      <div className="gal-head">
        <div>
          <div className="eyebrow">
            <span className="kdot" aria-hidden="true" />
            <span>GitHub Archive · {count} More Builds</span>
          </div>
          <h2 className="display-h2">
            More things I’ve <em>made.</em>
          </h2>
        </div>

        <div className="gal-controls">
          {viewMode === '3d' && <span className="gal-hint">Hover to pause · drag to spin</span>}
          {viewMode === '3d' && (
            <button
              type="button"
              className="gal-toggle"
              onClick={() => setIsSpinning((s) => !s)}
              data-cursor={isSpinning ? 'pause' : 'spin'}
            >
              <span className="kdot" aria-hidden="true" />
              <span>{isSpinning ? 'Spinning' : 'Paused'}</span>
            </button>
          )}
          <button
            type="button"
            className="gal-toggle"
            onClick={() => setViewMode((m) => (m === '3d' ? 'grid' : '3d'))}
            data-cursor={viewMode === '3d' ? 'view grid' : 'view 3d'}
          >
            <span>{viewMode === '3d' ? `View all (${count})` : '3D Filmstrip'}</span>
          </button>
        </div>
      </div>

      {viewMode === '3d' ? (
        <div
          className="gal-stage"
          data-cursor="drag to spin"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            dragRef.current.active = false;
          }}
          onPointerDown={(e) => {
            dragRef.current = { active: true, startX: e.clientX, startAngle: angle };
          }}
          onPointerMove={(e) => {
            if (!dragRef.current.active) return;
            const delta = e.clientX - dragRef.current.startX;
            setAngle(dragRef.current.startAngle + delta * 0.35);
          }}
          onPointerUp={() => {
            dragRef.current.active = false;
          }}
        >
          <div className="gal-ring" style={{ transform: `rotateY(${angle}deg)` }}>
            {GALLERY_ITEMS.map((item, idx) => {
              const itemAngle = (360 / count) * idx;
              return (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="film-card"
                  style={{
                    transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)`,
                  }}
                  onClick={(e) => {
                    if (Math.abs(e.movementX) > 3) e.preventDefault();
                  }}
                >
                  <div className="film-perfs" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className="film-inner">
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                        <div className="film-tag" style={{ color: item.accent }}>
                          {item.tag}
                        </div>
                        {item.isLive && <span className="film-live">LIVE</span>}
                      </div>
                      <h3 className="film-title">{item.title}</h3>
                      <p className="film-desc">{item.description}</p>
                    </div>
                    <div className="film-code">{item.codeSnippet}</div>
                  </div>

                  <div className="film-perfs" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="gal-grid">
          {GALLERY_ITEMS.map((item) => (
            <div key={item.title} className="gal-grid-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="film-tag" style={{ color: item.accent }}>
                  {item.tag}
                </span>
                {item.isLive && <span className="film-live">LIVE</span>}
              </div>
              <h3 className="film-title">{item.title}</h3>
              <p className="film-desc">{item.description}</p>
              <div className="film-code">{item.codeSnippet}</div>
              <div className="gal-grid-links">
                <a href={item.url} target="_blank" rel="noreferrer" className="gal-link">
                  {item.isLive ? 'Live Demo ↗' : 'GitHub Repo ↗'}
                </a>
                {item.repoUrl && (
                  <a href={item.repoUrl} target="_blank" rel="noreferrer" className="gal-link">
                    Source ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
