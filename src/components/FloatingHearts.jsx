import { useMemo } from 'react';
import { createPortal } from 'react-dom';

const COUNT = 18;

export default function FloatingHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 20 + Math.random() * 28,
        duration: 10 + Math.random() * 10,
        delay: -Math.random() * 15,
        sway: (Math.random() - 0.5) * 80,
        opacity: 0.35 + Math.random() * 0.3,
      })),
    []
  );

  return createPortal(
    <>
      <style>{`
        @keyframes heartFloat {
          0%   { transform: translate(0, 0) rotate(0deg); opacity: 0; }
          10%  { opacity: var(--o); }
          50%  { transform: translate(var(--sway), -55vh) rotate(15deg); }
          90%  { opacity: var(--o); }
          100% { transform: translate(0, -115vh) rotate(-15deg); opacity: 0; }
        }
      `}</style>

      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {hearts.map((h) => (
          <svg
            key={h.id}
            viewBox="0 0 24 24"
            width={h.size}
            height={h.size}
            fill="#d88a9a"
            style={{
              position: 'absolute',
              left: `${h.left}%`,
              bottom: -50,
              '--sway': `${h.sway}px`,
              '--o': h.opacity,
              animation: `heartFloat ${h.duration}s linear ${h.delay}s infinite`,
            }}
          >
            <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.6 5 5.9 5c1.9 0 3.4 1 4.1 2.4h.0C10.7 6 12.2 5 14.1 5c3.3 0 5 3.4 3.5 6.8C19.5 16.4 12 21 12 21z" />
          </svg>
        ))}
      </div>
    </>,
    document.body
  );
}