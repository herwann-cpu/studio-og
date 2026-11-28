import { useEffect, useState } from 'react';
import { Scissors, Ruler, Compass, ArrowUpRight } from 'lucide-react';
import { PATTERN_BLUEPRINTS, type PatternBlockPiece } from '../data/studioData';

interface PatternLabProps {
  onOpenBooking: (pieceTitle?: string) => void;
  onTelemetryChange: (text: string) => void;
}

export function PatternLab({ onOpenBooking, onTelemetryChange }: PatternLabProps) {
  const [selectedBlueprintIdx, setSelectedBlueprintIdx] = useState(0);
  const [showSeam, setShowSeam] = useState(true);
  const [showGrain, setShowGrain] = useState(true);
  const [showDims, setShowDims] = useState(true);
  const [hoveredPiece, setHoveredPiece] = useState<PatternBlockPiece | null>(null);

  const blueprint = PATTERN_BLUEPRINTS[selectedBlueprintIdx];
  const activePiece = hoveredPiece || blueprint.pieces[0];

  useEffect(() => {
    onTelemetryChange(`CAD // ${blueprint.code} // ${blueprint.scale}`);
  }, [blueprint, onTelemetryChange]);

  return (
    <section
      style={{
        minHeight: '100vh',
        padding: '102px clamp(16px, 4vw, 44px) 90px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 18,
            marginBottom: 24,
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.24em', color: 'var(--gold-primary)', marginBottom: 8 }}>
              02 // PATRONAGE ARCHITECTURAL CAD
            </div>
            <h1 className="studio-title" style={{ fontSize: 'clamp(30px, 4.4vw, 54px)', lineHeight: 0.98 }}>
              TABLE DE <span className="text-gold-accent">PATRONS</span>
            </h1>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PATTERN_BLUEPRINTS.map((bp, i) => {
              const isSelected = i === selectedBlueprintIdx;
              return (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => {
                    setSelectedBlueprintIdx(i);
                    setHoveredPiece(null);
                  }}
                  data-cursor="LOAD"
                  className="hud-pill"
                  style={{
                    padding: '9px 13px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.12em',
                    fontWeight: isSelected ? 600 : 400,
                    color: isSelected ? '#020203' : 'var(--text-ivory)',
                    background: isSelected ? 'var(--gold-primary)' : 'var(--bg-surface)',
                    borderColor: isSelected ? 'var(--gold-bright)' : 'var(--border-dark)',
                  }}
                >
                  {bp.code} · {bp.title.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.65fr) minmax(290px, 0.95fr)',
            gap: 18,
            alignItems: 'stretch',
          }}
          className="pattern-lab-grid"
        >
          {/* Left: CAD SVG Table */}
          <div
            className="corner-marks"
            style={{
              background: '#030305',
              border: 'var(--card-border-width) solid var(--border-dark)',
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
                paddingBottom: 12,
                borderBottom: '1px solid var(--border-dark)',
              }}
            >
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <LayerToggle active={showSeam} onClick={() => setShowSeam((v) => !v)} icon={Scissors} label="MARGES" />
                <LayerToggle active={showGrain} onClick={() => setShowGrain((v) => !v)} icon={Compass} label="DROIT-FIL" />
                <LayerToggle active={showDims} onClick={() => setShowDims((v) => !v)} icon={Ruler} label="BLOCS" />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)', letterSpacing: '0.12em' }}>
                SURVOLER UN BLOC → SPEC
              </span>
            </div>

            <div style={{ position: 'relative', width: '100%', padding: '10px 0' }}>
              <svg key={blueprint.id} viewBox="0 0 820 560" style={{ width: '100%', height: 'auto', display: 'block' }}>
                <defs>
                  <pattern id="cad-minor" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.6" />
                  </pattern>
                  <pattern id="cad-major" width="100" height="100" patternUnits="userSpaceOnUse">
                    <rect width="100" height="100" fill="url(#cad-minor)" />
                    <path d="M 100 0 L 0 0 0 100" fill="none" stroke="rgba(176,149,73,0.14)" strokeWidth="0.8" />
                  </pattern>
                  <marker id="gold-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#b09549" />
                  </marker>
                </defs>

                <rect width="820" height="560" fill="url(#cad-major)" />

                <text x="16" y="24" fill="#6c5b2b" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                  STUDIO’OG CAD // {blueprint.code} // {blueprint.scale}
                </text>
                <text x="670" y="24" fill="#6c5b2b" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                  UNIT: MM
                </text>

                {blueprint.pieces.map((p) => {
                  const isActive = activePiece.id === p.id;
                  return (
                    <g
                      key={p.id}
                      onMouseEnter={() => setHoveredPiece(p)}
                      onClick={() => setHoveredPiece(p)}
                      style={{ cursor: 'pointer' }}
                      data-cursor={p.code}
                    >
                      {showSeam && (
                        <path
                          d={p.seamPath}
                          fill="none"
                          stroke={isActive ? 'rgba(224, 185, 59, 0.72)' : 'rgba(176, 149, 73, 0.28)'}
                          strokeWidth="1"
                          strokeDasharray="5 4"
                        />
                      )}
                      <path
                        d={p.path}
                        fill={isActive ? 'rgba(176, 149, 73, 0.16)' : 'rgba(255, 255, 255, 0.025)'}
                        stroke={isActive ? '#e0b93b' : '#b09549'}
                        strokeWidth={isActive ? 2 : 1.2}
                        className="animate-draw"
                      />
                      {showGrain && (
                        <line
                          x1={p.grainLine.x1}
                          y1={p.grainLine.y1}
                          x2={p.grainLine.x2}
                          y2={p.grainLine.y2}
                          stroke={isActive ? '#e0b93b' : 'rgba(176,149,73,0.5)'}
                          strokeWidth="1"
                          markerStart="url(#gold-arrow)"
                          markerEnd="url(#gold-arrow)"
                        />
                      )}
                      {showDims && (
                        <g>
                          <rect
                            x={p.labelPos.x - 22}
                            y={p.labelPos.y - 13}
                            width="44"
                            height="21"
                            fill="#020203"
                            stroke={isActive ? '#e0b93b' : '#6c5b2b'}
                            strokeWidth="1"
                          />
                          <text
                            x={p.labelPos.x}
                            y={p.labelPos.y + 1}
                            textAnchor="middle"
                            fill={isActive ? '#e0b93b' : '#ecebe8'}
                            fontSize="10.5"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            {p.code}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: 10,
                borderTop: '1px solid var(--border-dark)',
                fontFamily: 'var(--font-mono)',
                fontSize: 9.5,
                color: 'var(--text-muted)',
              }}
            >
              <span>MÉTRAGE // {blueprint.totalFabric}</span>
              <span>{blueprint.difficulty}</span>
            </div>
          </div>

          {/* Right: Technical Inspector */}
          <div
            style={{
              background: 'var(--bg-surface)',
              border: 'var(--card-border-width) solid var(--border-dark)',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 18,
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.18em', color: 'var(--gold-primary)' }}>
                SPEC SHEET // {blueprint.code}
              </div>
              <h2 className="studio-title" style={{ fontSize: 26, marginTop: 6, lineHeight: 1.05 }}>
                {blueprint.title}
              </h2>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.65, marginTop: 10 }}>
                {blueprint.description}
              </p>

              <div
                style={{
                  marginTop: 20,
                  padding: 16,
                  border: '1px solid var(--gold-hairline-strong)',
                  background: '#020203',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.18em', color: 'var(--gold-bright)' }}>
                    BLOC [{activePiece.code}]
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)' }}>
                    {activePiece.dimensions}
                  </span>
                </div>
                <div className="studio-title" style={{ fontSize: 18, color: 'var(--text-ivory)', marginBottom: 12 }}>
                  {activePiece.name}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontFamily: 'var(--font-mono)', fontSize: 10.5 }}>
                  <div>
                    <span style={{ color: 'var(--gold-muted)' }}>COUPE: </span>
                    <span>{activePiece.cutCount}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--gold-muted)' }}>MATIÈRE: </span>
                    <span>{activePiece.fabric}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--gold-muted)' }}>DROIT-FIL: </span>
                    <span>{activePiece.grain}</span>
                  </div>
                </div>

                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)', lineHeight: 1.6, marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border-dark)' }}>
                  {activePiece.notes}
                </p>
              </div>

              <div style={{ marginTop: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {blueprint.pieces.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setHoveredPiece(p)}
                    style={{
                      padding: '6px 9px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 9.5,
                      border: `1px solid ${activePiece.id === p.id ? 'var(--gold-bright)' : 'var(--border-dark)'}`,
                      background: activePiece.id === p.id ? 'rgba(176,149,73,0.16)' : 'transparent',
                      color: activePiece.id === p.id ? 'var(--gold-bright)' : 'var(--text-muted)',
                    }}
                  >
                    {p.code}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking(`PATRON ${blueprint.code} — ${blueprint.title}`)}
              className="gold-solid-btn"
              data-cursor="ORDER"
            >
              <span>DEMANDER CE PATRON</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .pattern-lab-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

function LayerToggle({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof Scissors;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        padding: '6px 10px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        fontFamily: 'var(--font-mono)',
        fontSize: 9.5,
        letterSpacing: '0.12em',
        border: `1px solid ${active ? 'var(--gold-primary)' : 'var(--border-dark)'}`,
        background: active ? 'rgba(176,149,73,0.14)' : 'transparent',
        color: active ? 'var(--gold-bright)' : 'var(--text-muted)',
      }}
    >
      <Icon size={11} />
      <span>{label}</span>
    </button>
  );
}
