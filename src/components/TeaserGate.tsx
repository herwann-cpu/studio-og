import { useEffect, useState, type FormEvent } from 'react';
import { photo } from '../photo';
import { Lock, ArrowRight } from 'lucide-react';

// 24 décembre 2026 à 00h00 (heure de Paris, CET = UTC+1)
export const LAUNCH_TIMESTAMP = new Date('2026-12-24T00:00:00+01:00').getTime();
export const PRIVATE_ACCESS_CODE = 'OG2026';
const STORAGE_KEY = 'studio_og_preview_unlocked';

export function isSiteUnlocked(): boolean {
  if (Date.now() >= LAUNCH_TIMESTAMP) return true;
  if (typeof window === 'undefined') return false;

  const params = new URLSearchParams(window.location.search);
  const queryCode = params.get('access') || params.get('code');
  if (queryCode && queryCode.trim().toUpperCase() === PRIVATE_ACCESS_CODE) {
    window.localStorage.setItem(STORAGE_KEY, '1');
    return true;
  }

  return window.localStorage.getItem(STORAGE_KEY) === '1';
}

interface TeaserGateProps {
  onUnlock: () => void;
}

function computeRemaining(now: number) {
  const diff = Math.max(0, LAUNCH_TIMESTAMP - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { diff, days, hours, minutes, seconds };
}

export function TeaserGate({ onUnlock }: TeaserGateProps) {
  const [remaining, setRemaining] = useState(() => computeRemaining(Date.now()));
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      const next = computeRemaining(Date.now());
      setRemaining(next);
      if (next.diff <= 0) {
        onUnlock();
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [onUnlock]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (code.trim().toUpperCase() === PRIVATE_ACCESS_CODE) {
      window.localStorage.setItem(STORAGE_KEY, '1');
      setError(false);
      onUnlock();
    } else {
      setError(true);
    }
  };

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <main
      style={{
        position: 'relative',
        minHeight: '100svh',
        width: '100%',
        overflow: 'hidden',
        background: '#050505',
        color: 'var(--ink)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'clamp(28px, 5vw, 52px) 24px',
        textAlign: 'center',
      }}
    >
      {/* Subtle darkened architectural dome background */}
      <img
        {...photo('/images/og-portrait-dome', '100vw')}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 32%',
          filter: 'grayscale(35%) contrast(1.15) brightness(0.32)',
          transform: 'scale(1.04)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 70% 70% at 50% 48%, rgba(5,5,5,0.28) 0%, rgba(5,5,5,0.88) 80%, #050505 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Date Stamp */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          fontSize: 11.5,
          fontWeight: 700,
          letterSpacing: '0.36em',
          color: 'var(--red-text)',
          textTransform: 'uppercase',
        }}
      >
        Acte I · 24 Décembre 2026
      </div>

      {/* Center Monolith + Countdown */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: 900, width: '100%' }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 9.6vw, 96px)',
            fontWeight: 500,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            lineHeight: 1,
            textIndent: '0.26em',
          }}
        >
          STUDIO<span style={{ color: 'var(--gold)', fontWeight: 700 }}>’OG</span>
        </h1>

        <p
          style={{
            fontSize: 'clamp(13px, 1.6vw, 15px)',
            fontWeight: 300,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--ink-soft)',
            marginTop: 22,
          }}
        >
          Dévoilement officiel le 24.12.2026
        </p>

        {/* Live Countdown */}
        <div
          aria-live="polite"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(60px, 1fr))',
            gap: 'clamp(12px, 3vw, 32px)',
            maxWidth: 460,
            margin: '44px auto 0',
            paddingTop: 32,
            borderTop: '1px solid var(--hairline)',
          }}
        >
          {[
            { value: pad(remaining.days), label: 'Jours' },
            { value: pad(remaining.hours), label: 'Heures' },
            { value: pad(remaining.minutes), label: 'Minutes' },
            { value: pad(remaining.seconds), label: 'Secondes' },
          ].map((unit) => (
            <div key={unit.label}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(28px, 5vw, 46px)',
                  fontWeight: 400,
                  letterSpacing: '0.06em',
                  color: 'var(--ink)',
                  lineHeight: 1,
                }}
              >
                {unit.value}
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.22em',
                  color: 'var(--red-text)',
                  textTransform: 'uppercase',
                  marginTop: 10,
                }}
              >
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Private Access Trigger / Input */}
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 320 }}>
        {!showCodeInput ? (
          <button
            type="button"
            onClick={() => setShowCodeInput(true)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--ink-muted)',
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 12px',
            }}
          >
            <Lock size={12} strokeWidth={1.6} />
            <span>Accès privé</span>
          </button>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', borderBottom: `1.5px solid ${error ? 'var(--gold)' : 'rgba(243,240,232,0.3)'}` }}>
              <input
                type="password"
                autoFocus
                aria-label="Code d'accès privé"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError(false);
                }}
                placeholder="Code d’accès"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--ink)',
                  fontSize: 13.5,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  padding: '10px 4px',
                  fontFamily: 'inherit',
                }}
              />
              <button
                type="submit"
                aria-label="Valider le code"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--red-text)',
                  padding: '0 6px',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <ArrowRight size={16} strokeWidth={1.8} />
              </button>
            </div>
            {error && (
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', color: 'var(--red-text)', textTransform: 'uppercase' }}>
                Code invalide
              </span>
            )}
          </form>
        )}
      </div>
    </main>
  );
}
