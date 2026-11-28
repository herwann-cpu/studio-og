import { useEffect, useState } from 'react';

interface CustomCursorProps {
  spotlightEnabled: boolean;
}

export function CustomCursor({ spotlightEnabled }: CustomCursorProps) {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [label, setLabel] = useState<string>('');
  const [isPointerDevice, setIsPointerDevice] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsPointerDevice(mq.matches);

    if (mq.matches) {
      document.body.classList.add('has-custom-cursor');
    }

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      setLabel(cursorEl?.dataset.cursor || '');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  if (!isPointerDevice) return null;

  const isExpanded = Boolean(label);

  return (
    <>
      {spotlightEnabled && (
        <div
          className="follow-spot"
          style={{
            background: `radial-gradient(560px circle at ${pos.x}px ${pos.y}px, rgba(212, 175, 55, 0.085), transparent 62%)`,
          }}
        />
      )}

      <div
        className="custom-cursor-ring"
        style={{
          left: pos.x,
          top: pos.y,
          width: isExpanded ? 78 : 30,
          height: isExpanded ? 78 : 30,
          backgroundColor: isExpanded ? 'rgba(10, 10, 12, 0.72)' : 'transparent',
          borderColor: isExpanded ? 'rgba(245, 227, 163, 0.9)' : 'rgba(212, 175, 55, 0.55)',
        }}
      >
        {isExpanded && (
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              letterSpacing: '0.16em',
              color: 'var(--gold-bright)',
              textTransform: 'uppercase',
            }}
          >
            {label}
          </span>
        )}
      </div>

      {!isExpanded && (
        <div
          className="custom-cursor-dot"
          style={{
            left: pos.x,
            top: pos.y,
          }}
        />
      )}
    </>
  );
}
