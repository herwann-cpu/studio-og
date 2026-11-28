import { useEffect, useState } from 'react';

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 850;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFading(true);
        window.setTimeout(onDone, 360);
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
        backgroundColor: '#020203',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.36s ease',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: '0.28em',
          color: 'var(--text-muted)',
          marginBottom: 16,
          textTransform: 'uppercase',
        }}
      >
        SYS // STUDIO’OG · LABO MODE FUTURISTE
      </div>

      <div
        className="studio-title"
        style={{
          fontSize: 'clamp(42px, 8vw, 92px)',
          lineHeight: 0.95,
          color: 'var(--text-ivory)',
        }}
      >
        STUDIO<span className="text-gold-accent">’OG</span>
      </div>

      <div
        style={{
          width: 'min(320px, 74vw)',
          height: 2,
          background: 'rgba(255, 255, 255, 0.08)',
          marginTop: 28,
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
            background: 'var(--gold-primary)',
          }}
        />
      </div>

      <div
        style={{
          marginTop: 12,
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: '0.22em',
          color: 'var(--gold-primary)',
        }}
      >
        INIT // PATRONS · VISUELS · SONS [{String(progress).padStart(3, '0')}%]
      </div>
    </div>
  );
}
