import { useState } from 'react';
import { CREATIONS, type CreationPiece } from '../data/studioData';

interface LookbookGridProps {
  onSelectPiece: (piece: CreationPiece) => void;
}

type SeasonTab = 'acte-1' | 'archive';

export function LookbookGrid({ onSelectPiece }: LookbookGridProps) {
  const [season, setSeason] = useState<SeasonTab>('acte-1');
  const [cols, setCols] = useState<2 | 3 | 4>(4);

  const items =
    season === 'acte-1'
      ? CREATIONS.slice(0, 6)
      : CREATIONS.slice(6);

  return (
    <section style={{ paddingTop: 112, paddingBottom: 80, minHeight: '88vh' }}>
      {/* Collection Title & Note d'Intention */}
      <div
        style={{
          padding: '0 clamp(20px, 4vw, 56px) 44px',
          maxWidth: 820,
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 28,
            marginBottom: 28,
          }}
        >
          <button
            type="button"
            onClick={() => setSeason('acte-1')}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 10.5,
              fontWeight: 400,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: season === 'acte-1' ? 'var(--gold)' : 'var(--ink-muted)',
              borderBottom: season === 'acte-1' ? '1px solid var(--gold)' : '1px solid transparent',
              paddingBottom: 6,
            }}
          >
            Acte I · 2026
          </button>
          <button
            type="button"
            onClick={() => setSeason('archive')}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 10.5,
              fontWeight: 400,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: season === 'archive' ? 'var(--gold)' : 'var(--ink-muted)',
              borderBottom: season === 'archive' ? '1px solid var(--gold)' : '1px solid transparent',
              paddingBottom: 6,
            }}
          >
            Archive · Prototypes
          </button>
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 400,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            lineHeight: 1.08,
            marginBottom: 16,
          }}
        >
          {season === 'acte-1' ? 'Acte I — Silhouettes' : 'Archive & Études'}
        </h1>

        <p
          style={{
            fontSize: 13.5,
            fontWeight: 300,
            lineHeight: 1.85,
            color: 'var(--ink-soft)',
          }}
        >
          {season === 'acte-1'
            ? 'Six silhouettes construites autour du contraste entre matières sombres absorbantes, découpes anatomiques à bords francs et volumes étirés. Cliquez sur un look pour accéder aux détails techniques et au patronage.'
            : 'Recherches de volumes, déclinaisons unisexes et captations visuelles réalisées en amont d’Acte I.'}
        </p>
      </div>

      {/* Jacquemus-style Grid Controls Hairline Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px clamp(20px, 4vw, 56px)',
          borderTop: '1px solid var(--hairline)',
          borderBottom: '1px solid var(--hairline)',
          marginBottom: 4,
        }}
      >
        <span style={{ fontSize: 10, letterSpacing: '0.22em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
          {items.length} Looks
        </span>

        <div className="hide-sm" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
            Grille
          </span>
          {([2, 3, 4] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setCols(n)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: 11,
                fontWeight: cols === n ? 500 : 300,
                color: cols === n ? 'var(--gold)' : 'var(--ink-muted)',
                padding: '2px 4px',
              }}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* Edge-to-Edge Jacquemus Editorial Lookbook Grid */}
      <div className={`jacq-grid cols-${season === 'archive' ? 2 : cols}`}>
        {items.map((piece) => (
          <article key={piece.id} className="jacq-card" onClick={() => onSelectPiece(piece)}>
            <div className="jacq-media">
              <img
                src={piece.image}
                alt={piece.title}
                loading="lazy"
                className="jacq-img jacq-img-primary"
                style={{ objectPosition: piece.objectPosition || 'center 25%' }}
              />
              {piece.hoverImage && (
                <img
                  src={piece.hoverImage}
                  alt={`${piece.title} — vue alternative`}
                  loading="lazy"
                  className="jacq-img jacq-img-alt"
                  style={{ objectPosition: piece.objectPosition || 'center 25%' }}
                />
              )}
              <div className="jacq-vignette" />
            </div>

            <div className="jacq-meta">
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 300,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--ink)',
                }}
              >
                {piece.title}
              </span>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 300,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-muted)',
                }}
              >
                {piece.code}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
