import { useEffect, useState } from 'react';

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1050;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFading(true);
        window.setTimeout(onDone, 480);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,
        backgroundColor: '#040405',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.48s cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: '0.32em',
          color: 'var(--gold-muted)',
          marginBottom: 22,
          textTransform: 'uppercase',
        }}
      >
        ATELIER DE STYLISME FUTURISTE · PARIS
      </div>

      <div
        className="text-gold-foil"
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(44px, 8vw, 88px)',
          fontWeight: 300,
          letterSpacing: '0.18em',
          lineHeight: 1,
        }}
      >
        STUDIO’OG
      </div>

      {/* Golden thread measuring tape bar */}
      <div
        style={{
          width: 'min(340px, 72vw)',
          height: 1,
          background: 'rgba(212, 175, 55, 0.18)',
          marginTop: 34,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #8a6d29, #f5e3a3, #d4af37)',
            boxShadow: '0 0 12px rgba(212, 175, 55, 0.8)',
          }}
        />
      </div>

      <div
        style={{
          marginTop: 14,
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: '0.26em',
          color: 'var(--gold-primary)',
        }}
      >
        PATRONAGE · CRÉATIONS · VISUELS · SONS — {String(progress).padStart(3, '0')}%
      </div>
    </div>
  );
}
