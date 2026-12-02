import { useState } from 'react';

interface AnimatedAvatarProps {
  src: string;
  alt: string;
  variant: 'hero' | 'wave';
}

export function AnimatedAvatar({ src, alt, variant }: AnimatedAvatarProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 12).toFixed(2)),
      ry: Number((nx * 14).toFixed(2)),
    });
  };

  return (
    <div
      className={`avatar-anim-wrap avatar-anim-wrap--${variant}`}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <div
        className="avatar-tilt"
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <img
          src={src}
          alt={alt}
          className={variant === 'hero' ? 'hero-avatar' : 'ct-avatar'}
        />
      </div>

      {/* Animated floating sparkles */}
      <span className="av-sparkle av-sparkle--1 kdot" aria-hidden="true" />
      <span className="av-sparkle av-sparkle--2 kdot" aria-hidden="true" />
      <span className="av-sparkle av-sparkle--3 kdot" aria-hidden="true" />
    </div>
  );
}
