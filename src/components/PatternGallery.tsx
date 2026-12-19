import { useState } from 'react';
import { photo } from '../photo';
import { PATTERN_BLUEPRINTS, type PatternBlockPiece } from '../data/studioData';

interface PatternGalleryProps {
  onInquire: (title: string) => void;
}

export function PatternGallery({ onInquire }: PatternGalleryProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [hoveredPiece, setHoveredPiece] = useState<PatternBlockPiece | null>(null);
  const [showSeam, setShowSeam] = useState(true);

  const blueprint = PATTERN_BLUEPRINTS[selectedIdx];
  const activePiece = hoveredPiece || blueprint.pieces[0];

  return (
    <section
      id="patrons"
      style={{
        padding: 'clamp(90px, 13vh, 160px) clamp(20px, 4vw, 56px)',
        borderTop: '1px solid var(--hairline)',
      }}
    >
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        {/* Quiet Section Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 48,
          }}
        >
          <div>
            <div style={{ fontSize: 11.5, letterSpacing: '0.28em', color: 'var(--red-text)', textTransform: 'uppercase', marginBottom: 12 }}>
              Patrons
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(24px, 3.2vw, 38px)',
                fontWeight: 400,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              Architecture de coupe
            </h2>
          </div>

          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {PATTERN_BLUEPRINTS.map((bp, i) => (
              <button
                key={bp.id}
                type="button"
                onClick={() => {
                  setSelectedIdx(i);
                  setHoveredPiece(null);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 12,
                  fontWeight: 300,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: i === selectedIdx ? 'var(--ink)' : 'var(--ink-muted)',
                  borderBottom: i === selectedIdx ? '1px solid var(--gold)' : '1px solid transparent',
                  paddingBottom: 5,
                }}
              >
                {bp.title}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Asymmetric Blueprint + Placard */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(310px, 100%), 1fr))',
            gap: 'clamp(28px, 5vw, 72px)',
            alignItems: 'center',
          }}
        >
          {/* Surgical Fine Gold SVG on Pure Black */}
          <div style={{ background: '#030304', border: '1px solid var(--hairline)', padding: 20 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
                fontSize: 11,
                letterSpacing: '0.2em',
                color: 'var(--ink-muted)',
                textTransform: 'uppercase',
              }}
            >
              <span>{blueprint.scale}</span>
              <button
                type="button"
                onClick={() => setShowSeam((v) => !v)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: showSeam ? 'var(--red-text)' : 'var(--ink-muted)',
                  fontSize: 11,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                }}
              >
                Marges {showSeam ? 'ON' : 'OFF'}
              </button>
            </div>

            <svg key={blueprint.id} viewBox="0 0 820 550" style={{ width: '100%', height: 'auto', display: 'block' }}>
              {blueprint.pieces.map((p) => {
                const isActive = activePiece.id === p.id;
                return (
                  <g
                    key={p.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspecter le bloc ${p.code} : ${p.name}`}
                    onMouseEnter={() => setHoveredPiece(p)}
                    onFocus={() => setHoveredPiece(p)}
                    onClick={() => setHoveredPiece(p)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setHoveredPiece(p);
                      }
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    {showSeam && (
                      <path
                        d={p.seamPath}
                        fill="none"
                        stroke={isActive ? 'rgba(196, 30, 40, 0.65)' : 'rgba(243, 240, 232, 0.14)'}
                        strokeWidth="0.75"
                        strokeDasharray="4 4"
                      />
                    )}
                    <path
                      d={p.path}
                      fill={isActive ? 'rgba(229, 25, 38, 0.12)' : 'transparent'}
                      stroke={isActive ? '#e51926' : 'rgba(243, 240, 232, 0.45)'}
                      strokeWidth={isActive ? 1.6 : 0.9}
                      className="svg-draw"
                      style={{ transition: 'stroke 0.3s ease, fill 0.3s ease' }}
                    />
                    {p.internalLines?.map((dLine, idx) => (
                      <path
                        key={idx}
                        d={dLine}
                        fill="none"
                        stroke={isActive ? 'rgba(229, 25, 38, 0.85)' : 'rgba(243, 240, 232, 0.22)'}
                        strokeWidth="0.75"
                        strokeDasharray="2 3"
                      />
                    ))}
                    <line
                      x1={p.grainLine.x1}
                      y1={p.grainLine.y1}
                      x2={p.grainLine.x2}
                      y2={p.grainLine.y2}
                      stroke={isActive ? 'rgba(229, 25, 38, 0.85)' : 'rgba(243, 240, 232, 0.16)'}
                      strokeWidth="0.65"
                    />
                    <text
                      x={p.labelPos.x}
                      y={p.labelPos.y}
                      textAnchor="middle"
                      fill={isActive ? 'var(--red-text)' : 'rgba(243, 240, 232, 0.62)'}
                      fontSize="15"
                      letterSpacing="2"
                      fontFamily="Inter, sans-serif"
                      fontWeight={isActive ? '600' : '300'}
                    >
                      {p.code}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Quiet Placard Details + Reference Garment Thumbnail */}
          <div style={{ maxWidth: 440 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
              <img
                {...photo(blueprint.referenceImage, '58px')}
                alt={blueprint.title}
                style={{
                  width: 58,
                  height: 76,
                  objectFit: 'cover',
                  objectPosition: 'center 25%',
                  border: '1px solid var(--hairline)',
                  background: '#050505',
                }}
              />
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.26em', color: 'var(--red-text)', textTransform: 'uppercase' }}>
                  {blueprint.code} · Bloc {activePiece.code}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 24,
                    fontWeight: 400,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    marginTop: 6,
                  }}
                >
                  {activePiece.name}
                </h3>
              </div>
            </div>

            <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.8, color: 'var(--ink-soft)', marginTop: 16 }}>
              {activePiece.notes}
            </p>

            <div
              style={{
                marginTop: 28,
                paddingTop: 20,
                borderTop: '1px solid var(--hairline)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 16,
                fontSize: 13,
                fontWeight: 300,
              }}
            >
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.2em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Coupe</div>
                <div style={{ marginTop: 4 }}>{activePiece.cutCount}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.2em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Dimensions</div>
                <div style={{ marginTop: 4 }}>{activePiece.dimensions}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.2em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Matière</div>
                <div style={{ marginTop: 4 }}>{activePiece.fabric}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.2em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Droit-fil</div>
                <div style={{ marginTop: 4 }}>{activePiece.grain}</div>
              </div>
            </div>

            <div style={{ marginTop: 34 }}>
              <button
                type="button"
                onClick={() => onInquire(`Patron ${blueprint.title} (${blueprint.code})`)}
                className="whisper-btn"
              >
                Demander ce patron
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
