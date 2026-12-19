import { useState } from 'react';
import { CREATIONS, type CreationPiece } from '../data/studioData';

interface LookbookGridProps {
  onSelectPiece: (piece: CreationPiece) => void;
}

type SeasonTab = 'acte-1' | 'archive';
type PhotoMode = 'studio' | 'situation';

export function LookbookGrid({ onSelectPiece }: LookbookGridProps) {
  const [season, setSeason] = useState<SeasonTab>('acte-1');
  const [photoMode, setPhotoMode] = useState<PhotoMode>('studio');
  const [cols, setCols] = useState<2 | 3 | 4>(4);
  const [mobileCols, setMobileCols] = useState<1 | 2>(2);

  const items = season === 'acte-1' ? CREATIONS.slice(0, 10) : CREATIONS.slice(10);

  return (
    <section style={{ paddingTop: 'clamp(92px, 12vh, 118px)', paddingBottom: 80, minHeight: '88vh' }}>
      {/* Collection Title & Note d'Intention */}
      <div style={{ padding: '0 clamp(16px, 4vw, 56px) 38px', maxWidth: 820 }}>
        <div style={{ display: 'flex', gap: 26, marginBottom: 24, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setSeason('acte-1')}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: season === 'acte-1' ? 'var(--red-text)' : 'var(--ink-muted)',
              borderBottom: season === 'acte-1' ? '1.5px solid var(--gold)' : '1px solid transparent',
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
              color: season === 'archive' ? 'var(--red-text)' : 'var(--ink-muted)',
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
            fontSize: 'clamp(26px, 4vw, 48px)',
            fontWeight: 400,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            lineHeight: 1.08,
            marginBottom: 14,
          }}
        >
          {season === 'acte-1' ? 'Acte I — Silhouettes' : 'Archive & Études'}
        </h1>

        <p style={{ fontSize: 13.5, fontWeight: 300, lineHeight: 1.85, color: 'var(--ink-soft)' }}>
          {season === 'acte-1'
            ? 'Chaque look est présenté en double lecture : détourage studio sombre et porté en situation. Survolez une silhouette ou basculez la vue ci-dessous.'
            : 'Recherches de volumes, déclinaisons unisexes et études d’envergure réalisées en amont d’Acte I.'}
        </p>
      </div>

      {/* Jacquemus-style Bar: Studio / En Situation Switch + Grid Density (Desktop & Mobile) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 14,
          padding: '13px clamp(16px, 4vw, 56px)',
          borderTop: '1px solid var(--hairline)',
          borderBottom: '1px solid var(--hairline)',
          marginBottom: 4,
        }}
      >
        {/* Studio vs En Situation Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <button
            type="button"
            onClick={() => setPhotoMode('studio')}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 10.5,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: photoMode === 'studio' ? 'var(--red-text)' : 'var(--ink-muted)',
              borderBottom: photoMode === 'studio' ? '1px solid var(--gold)' : '1px solid transparent',
              paddingBottom: 3,
            }}
          >
            Studio
          </button>
          <button
            type="button"
            onClick={() => setPhotoMode('situation')}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 10.5,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: photoMode === 'situation' ? 'var(--red-text)' : 'var(--ink-muted)',
              borderBottom: photoMode === 'situation' ? '1px solid var(--gold)' : '1px solid transparent',
              paddingBottom: 3,
            }}
          >
            En situation
          </button>
        </div>

        {/* Desktop Column Density */}
        <div className="hide-sm" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
            {items.length} Looks · Grille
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
                color: cols === n ? 'var(--red-text)' : 'var(--ink-muted)',
                padding: '2px 4px',
              }}
            >
              {n}
            </button>
          ))}
        </div>

        {/* Mobile Column Density (1 or 2 columns like Jacquemus mobile) */}
        <div className="show-sm-flex" style={{ display: 'none', alignItems: 'center', gap: 12 }}>
          {([1, 2] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setMobileCols(n)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: 11,
                fontWeight: mobileCols === n ? 500 : 300,
                color: mobileCols === n ? 'var(--red-text)' : 'var(--ink-muted)',
                padding: '2px 4px',
              }}
            >
              {n} col
            </button>
          ))}
        </div>
      </div>

      {/* Edge-to-Edge Jacquemus Editorial Grid */}
      <div className={`jacq-grid cols-${cols} mobile-cols-${mobileCols}`}>
        {items.map((piece) => {
          const primarySrc = photoMode === 'studio' ? piece.studioImage : piece.situationImage;
          const hoverSrc = photoMode === 'studio' ? piece.situationImage : piece.studioImage;
          const isStudioPrimary = photoMode === 'studio';

          return (
            <article
              key={piece.id}
              className="jacq-card"
              role="button"
              tabIndex={0}
              aria-label={`Ouvrir la fiche du look ${piece.title}`}
              onClick={() => onSelectPiece(piece)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPiece(piece);
                }
              }}
            >
              <div className="jacq-media">
                <img
                  src={primarySrc}
                  alt={`${piece.title} — ${isStudioPrimary ? 'Studio' : 'En situation'}`}
                  loading="lazy"
                  className={`jacq-img jacq-img-primary ${isStudioPrimary ? 'is-studio' : ''}`}
                  style={{ objectPosition: piece.objectPosition || 'center 24%' }}
                />
                <img
                  src={hoverSrc}
                  alt={`${piece.title} — ${isStudioPrimary ? 'En situation' : 'Studio'}`}
                  loading="lazy"
                  className={`jacq-img jacq-img-alt ${!isStudioPrimary ? 'is-studio' : ''}`}
                  style={{ objectPosition: piece.objectPosition || 'center 24%' }}
                />
                {!isStudioPrimary && <div className="jacq-vignette" />}
              </div>

              <div className="jacq-meta">
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 300,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--ink)',
                  }}
                >
                  {piece.title}
                </span>
                <span
                  style={{
                    fontSize: 9.5,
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
          );
        })}
      </div>
    </section>
  );
}
