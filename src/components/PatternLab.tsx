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
    onTelemetryChange(`TABLE DE PATRONAGE · ${blueprint.code} · ${blueprint.scale}`);
  }, [blueprint, onTelemetryChange]);

  return (
    <section
      style={{
        minHeight: '100vh',
        padding: '106px clamp(16px, 4vw, 48px) 94px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        {/* Header Row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 28,
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.26em', color: 'var(--gold-primary)', marginBottom: 8 }}>
              02 · LABORATOIRE DE PATRONAGE FUTURISTE
            </div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px, 5vw, 62px)', fontWeight: 300, lineHeight: 1 }}>
              Architecture du <span className="text-gold-foil" style={{ fontStyle: 'italic' }}>Patron</span>
            </h1>
          </div>

          {/* Blueprint Selector Tabs */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
                  data-cursor="CHARGER"
                  className="hud-pill"
                  style={{
                    padding: '10px 15px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10.5,
                    letterSpacing: '0.14em',
                    color: isSelected ? '#050505' : 'var(--gold-bright)',
                    background: isSelected ? 'var(--gold-primary)' : 'rgba(10,10,12,0.85)',
                    borderColor: isSelected ? 'var(--gold-bright)' : 'var(--gold-hairline)',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {bp.code} · {bp.title.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Drafting Table + Inspector Split */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.65fr) minmax(290px, 0.95fr)',
            gap: 22,
            alignItems: 'stretch',
          }}
          className="pattern-lab-grid"
        >
          {/* Left: Interactive CAD SVG Drafting Table */}
          <div
            className="corner-marks"
            style={{
              background: '#060608',
              border: '1px solid var(--gold-hairline-strong)',
              padding: 18,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Layer Toggles */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                paddingBottom: 14,
                borderBottom: '1px solid var(--gold-hairline)',
              }}
            >
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <LayerToggle active={showSeam} onClick={() => setShowSeam((v) => !v)} icon={Scissors} label="MARGES COUTURE" />
                <LayerToggle active={showGrain} onClick={() => setShowGrain((v) => !v)} icon={Compass} label="DROIT-FIL" />
                <LayerToggle active={showDims} onClick={() => setShowDims((v) => !v)} icon={Ruler} label="COTES & BLOCS" />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.14em' }}>
                SURVOLEZ UN BLOC POUR INSPECTER
              </span>
            </div>

            {/* Interactive SVG Canvas */}
            <div style={{ position: 'relative', width: '100%', padding: '12px 0' }}>
              <svg
                key={blueprint.id}
                viewBox="0 0 820 560"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              >
                <defs>
                  <pattern id="cad-minor" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(212,175,55,0.06)" strokeWidth="0.6" />
                  </pattern>
                  <pattern id="cad-major" width="100" height="100" patternUnits="userSpaceOnUse">
                    <rect width="100" height="100" fill="url(#cad-minor)" />
                    <path d="M 100 0 L 0 0 0 100" fill="none" stroke="rgba(212,175,55,0.14)" strokeWidth="0.8" />
                  </pattern>
                  <marker id="gold-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#d4af37" />
                  </marker>
                </defs>

                <rect width="820" height="560" fill="url(#cad-major)" />

                {/* Corner drafting ticks */}
                <text x="16" y="24" fill="#9a7b2c" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  STUDIO’OG CAD // {blueprint.code} // {blueprint.scale}
                </text>
                <text x="640" y="24" fill="#9a7b2c" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  UNITÉ: MILLIMÈTRES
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
                      {/* Outer Seam Allowance */}
                      {showSeam && (
                        <path
                          d={p.seamPath}
                          fill="none"
                          stroke={isActive ? 'rgba(245, 227, 163, 0.7)' : 'rgba(212, 175, 55, 0.28)'}
                          strokeWidth="1"
                          strokeDasharray="5 4"
                        />
                      )}

                      {/* Main Pattern Block */}
                      <path
                        d={p.path}
                        fill={isActive ? 'rgba(212, 175, 55, 0.14)' : 'rgba(212, 175, 55, 0.04)'}
                        stroke={isActive ? '#fbf0c4' : '#d4af37'}
                        strokeWidth={isActive ? 2.1 : 1.3}
                        className="animate-draw"
                        style={{ transition: 'fill 0.25s ease, stroke 0.25s ease' }}
                      />

                      {/* Grainline Arrow */}
                      {showGrain && (
                        <line
                          x1={p.grainLine.x1}
                          y1={p.grainLine.y1}
                          x2={p.grainLine.x2}
                          y2={p.grainLine.y2}
                          stroke={isActive ? '#f5e3a3' : 'rgba(212,175,55,0.55)'}
                          strokeWidth="1"
                          markerStart="url(#gold-arrow)"
                          markerEnd="url(#gold-arrow)"
                        />
                      )}

                      {/* Code & Dimensions Callout */}
                      {showDims && (
                        <g>
                          <rect
                            x={p.labelPos.x - 24}
                            y={p.labelPos.y - 14}
                            width="48"
                            height="22"
                            fill="#050506"
                            stroke={isActive ? '#f5e3a3' : '#9a7b2c'}
                            strokeWidth="1"
                          />
                          <text
                            x={p.labelPos.x}
                            y={p.labelPos.y + 1}
                            textAnchor="middle"
                            fill="#f5e3a3"
                            fontSize="11"
                            fontFamily="JetBrains Mono, monospace"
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
                paddingTop: 12,
                borderTop: '1px solid var(--gold-hairline)',
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--text-muted)',
              }}
            >
              <span>MÉTRAGE REQUIS : {blueprint.totalFabric}</span>
              <span>{blueprint.difficulty}</span>
            </div>
          </div>

          {/* Right: Technical Inspector Panel */}
          <div
            style={{
              background: '#09090c',
              border: '1px solid var(--gold-hairline)',
              padding: 26,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold-primary)' }}>
                FICHE TECHNIQUE DU PATRON
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 34, fontWeight: 400, marginTop: 6 }}>
                {blueprint.title}
              </h2>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7, marginTop: 10 }}>
                {blueprint.description}
              </p>

              {/* Active Piece Highlight Box */}
              <div
                style={{
                  marginTop: 22,
                  padding: 18,
                  border: '1px solid var(--gold-hairline-strong)',
                  background: 'rgba(212, 175, 55, 0.05)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold-bright)' }}>
                    BLOC SÉLECTIONNÉ · {activePiece.code}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gold-muted)' }}>
                    {activePiece.dimensions}
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 25, color: 'var(--text-ivory)', marginBottom: 12 }}>
                  {activePiece.name}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                  <div>
                    <span style={{ color: 'var(--gold-muted)' }}>COUPE : </span>
                    <span style={{ color: 'var(--text-ivory)' }}>{activePiece.cutCount}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--gold-muted)' }}>MATIÈRE : </span>
                    <span style={{ color: 'var(--text-ivory)' }}>{activePiece.fabric}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--gold-muted)' }}>DROIT-FIL : </span>
                    <span style={{ color: 'var(--text-ivory)' }}>{activePiece.grain}</span>
                  </div>
                </div>

                <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.65, marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--gold-hairline)' }}>
                  {activePiece.notes}
                </p>
              </div>

              {/* Piece Quick List */}
              <div style={{ marginTop: 16, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {blueprint.pieces.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setHoveredPiece(p)}
                    style={{
                      padding: '6px 10px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10,
                      border: `1px solid ${activePiece.id === p.id ? 'var(--gold-bright)' : 'var(--gold-hairline)'}`,
                      background: activePiece.id === p.id ? 'rgba(212,175,55,0.16)' : 'transparent',
                      color: activePiece.id === p.id ? 'var(--gold-bright)' : 'var(--text-muted)',
                    }}
                  >
                    {p.code} · {p.name}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking(`PATRON ${blueprint.code} — ${blueprint.title}`)}
              className="gold-solid-btn"
              data-cursor="COMMANDER"
            >
              <span>DEMANDER CE PATRON / COLLABORATION</span>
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
        padding: '6px 11px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        letterSpacing: '0.12em',
        border: `1px solid ${active ? 'var(--gold-primary)' : 'rgba(212,175,55,0.18)'}`,
        background: active ? 'rgba(212,175,55,0.14)' : 'transparent',
        color: active ? 'var(--gold-bright)' : 'var(--text-muted)',
      }}
    >
      <Icon size={11} />
      <span>{label}</span>
    </button>
  );
}
