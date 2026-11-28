import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, Scissors, X, ArrowUpRight, Layers } from 'lucide-react';
import { CREATIONS, type CreationPiece } from '../data/studioData';
import type { DarkTheme } from './AtelierHUD';

interface RunwayStageProps {
  theme: DarkTheme;
  onOpenBooking: (pieceTitle?: string) => void;
  onGoToPatterns: () => void;
  onTelemetryChange: (text: string) => void;
}

export function RunwayStage({ theme, onOpenBooking, onGoToPatterns, onTelemetryChange }: RunwayStageProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [xrayMode, setXrayMode] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState<CreationPiece | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const isUnderground = theme === 'underground';

  useEffect(() => {
    const piece = CREATIONS[activeIndex] || CREATIONS[0];
    onTelemetryChange(
      `${isUnderground ? 'ARCHIVE' : 'RUNWAY'} // ${piece.code} / 0${CREATIONS.length} // ${xrayMode ? 'PATRON X-RAY ON' : 'SCROLL →'}`
    );
  }, [activeIndex, xrayMode, isUnderground, onTelemetryChange]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (selectedPiece) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY * 1.15;
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedPiece) {
        if (e.key === 'Escape') setSelectedPiece(null);
        return;
      }
      if (e.key === 'ArrowRight') el.scrollBy({ left: 460, behavior: 'smooth' });
      else if (e.key === 'ArrowLeft') el.scrollBy({ left: -460, behavior: 'smooth' });
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      el.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPiece]);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = el.scrollLeft / maxScroll;
    const idx = Math.min(CREATIONS.length - 1, Math.max(0, Math.round(ratio * (CREATIONS.length - 1))));
    setActiveIndex(idx);
  };

  const onMouseDown = (e: React.MouseEvent) => {
    const el = trackRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current = { startX: e.pageX, scrollLeft: el.scrollLeft, moved: false };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    const dx = e.pageX - dragState.current.startX;
    if (Math.abs(dx) > 6) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx * 1.25;
  };

  const onMouseUp = () => setIsDragging(false);
  const nudge = (dir: -1 | 1) => trackRef.current?.scrollBy({ left: dir * 480, behavior: 'smooth' });

  return (
    <section
      style={{
        position: 'relative',
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Underground Giant Background Watermark */}
      {isUnderground && (
        <div
          aria-hidden="true"
          className="studio-title"
          style={{
            position: 'absolute',
            left: '4vw',
            bottom: '10vh',
            fontSize: 'clamp(140px, 26vw, 340px)',
            lineHeight: 0.8,
            color: 'rgba(240, 236, 226, 0.032)',
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 1,
          }}
        >
          OG//0{activeIndex + 1}
        </div>
      )}

      {/* Subtle Horizontal Horizon Line */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '50%',
          height: 1,
          background: isUnderground
            ? 'rgba(240, 236, 226, 0.07)'
            : 'linear-gradient(90deg, transparent, rgba(176,149,73,0.22) 15%, rgba(176,149,73,0.22) 85%, transparent)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Floating Stage Controls Bar */}
      <div
        style={{
          position: 'absolute',
          top: 84,
          left: 22,
          right: 22,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 20,
          pointerEvents: 'none',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div style={{ pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={() => setXrayMode((v) => !v)}
            data-cursor="X-RAY"
            className="hud-pill"
            style={{
              padding: '7px 13px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.14em',
              color: xrayMode ? '#020203' : 'var(--gold-bright)',
              background: xrayMode ? 'var(--gold-primary)' : 'rgba(4,4,6,0.86)',
              borderColor: xrayMode ? 'var(--gold-bright)' : 'var(--gold-hairline-strong)',
            }}
          >
            <Scissors size={12} />
            <span>CALQUE PATRON [{xrayMode ? 'ON' : 'OFF'}]</span>
          </button>

          <button
            type="button"
            onClick={onGoToPatterns}
            data-cursor="CAD"
            className="hud-pill hide-mobile"
            style={{
              padding: '7px 12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.12em',
              color: 'var(--text-muted)',
            }}
          >
            <Layers size={12} color="var(--gold-primary)" />
            <span>TABLE PATRONAGE →</span>
          </button>
        </div>

        <div className="hide-mobile" style={{ pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Précédent"
            data-cursor="←"
            className="hud-pill"
            style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-ivory)' }}
          >
            <ArrowLeft size={14} />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Suivant"
            data-cursor="→"
            className="hud-pill"
            style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-ivory)' }}
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Horizontal Runway Track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        data-cursor="DRAG"
        className="runway-scroll-container"
        style={{ zIndex: 5, userSelect: 'none' }}
      >
        {/* Opening Monolith */}
        <div
          style={{
            flex: '0 0 auto',
            width: 'min(440px, 86vw)',
            paddingRight: 16,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.22em',
              color: 'var(--gold-primary)',
              marginBottom: 14,
            }}
          >
            {isUnderground ? 'DROP 01 // ARCHIVE BRUTE // 2026' : 'PROTOTYPE 01 // MODE FUTURISTE // 2026'}
          </div>

          <h1
            className="studio-title"
            style={{
              fontSize: isUnderground ? 'clamp(52px, 7.5vw, 96px)' : 'clamp(34px, 4.4vw, 58px)',
              lineHeight: isUnderground ? 0.92 : 1.04,
              marginBottom: 20,
              color: 'var(--text-ivory)',
            }}
          >
            NOIR BRUT.
            <br />
            <span className={isUnderground ? 'underground-stamp' : 'text-gold-accent'}>
              LIGNE D’OR.
            </span>
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11.5,
              lineHeight: 1.75,
              color: 'var(--text-muted)',
              maxWidth: 380,
              marginBottom: 26,
            }}
          >
            STUDIO’OG — Patronage architectural, silhouettes futuristes, visuels sombres et paysages sonores.
          </p>

          <button type="button" onClick={() => nudge(1)} data-cursor="GO" className="gold-solid-btn">
            <span>ENTRER DANS L’ARCHIVE</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Silhouette Cards */}
        {CREATIONS.map((piece, index) => {
          const isLandscape = piece.aspect === 'landscape';
          return (
            <article
              key={piece.id}
              onClick={() => {
                if (!dragState.current.moved) setSelectedPiece(piece);
              }}
              data-cursor="OPEN"
              className="dark-editorial-card"
              style={{
                flex: '0 0 auto',
                width: isLandscape ? 'min(470px, 84vw)' : 'min(350px, 78vw)',
                transform: `translateY(${isUnderground ? piece.elevationOffset * 0.65 : piece.elevationOffset}px)`,
                position: 'relative',
              }}
            >
              {/* Header Spec Line */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9.5,
                  letterSpacing: '0.16em',
                  color: 'var(--gold-primary)',
                }}
              >
                <span>{piece.code} // {piece.category.toUpperCase()}</span>
                <span style={{ color: 'var(--text-muted)' }}>[0{index + 1}]</span>
              </div>

              {/* Image Frame */}
              <div
                className="corner-marks"
                style={{
                  position: 'relative',
                  aspectRatio: isLandscape ? '4 / 3' : '3 / 4',
                  maxHeight: '55vh',
                  width: '100%',
                  overflow: 'hidden',
                  border: 'var(--card-border-width) solid var(--border-dark)',
                  background: '#020203',
                }}
              >
                <img
                  src={piece.image}
                  alt={piece.title}
                  draggable={false}
                  className="dark-editorial-img"
                  style={{
                    objectPosition: piece.objectPosition || 'center 25%',
                    ...(xrayMode ? { filter: 'grayscale(100%) brightness(0.32) contrast(1.4)' } : {}),
                  }}
                />
                <div className="darkroom-vignette" />
                <div className="darkroom-tint" />

                {/* Pattern X-Ray SVG Overlay */}
                {xrayMode && (
                  <svg
                    viewBox="0 0 300 400"
                    preserveAspectRatio="none"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
                  >
                    <defs>
                      <pattern id={`grid-${piece.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
                        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(176,149,73,0.18)" strokeWidth="0.6" />
                      </pattern>
                    </defs>
                    <rect width="300" height="400" fill={`url(#grid-${piece.id})`} />
                    <path
                      d="M 65 55 L 150 38 L 235 55 L 252 175 L 222 360 L 78 360 L 48 175 Z"
                      fill="none"
                      stroke="#e0b93b"
                      strokeWidth="1.2"
                      strokeDasharray="6 4"
                      className="animate-draw"
                    />
                    <path
                      d="M 150 38 L 150 360 M 65 130 Q 150 165 235 130 M 85 245 L 215 245"
                      fill="none"
                      stroke="#b09549"
                      strokeWidth="0.9"
                    />
                    <text x="14" y="24" fill="#e0b93b" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                      BLOCS:{piece.patternSpec.blocks} // {piece.patternSpec.drapeAngle}
                    </text>
                    <text x="14" y="386" fill="#b09549" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                      {piece.patternSpec.seamAllowance}
                    </text>
                  </svg>
                )}

                <div
                  style={{
                    position: 'absolute',
                    bottom: 10,
                    right: 10,
                    padding: '5px 9px',
                    background: 'rgba(2, 2, 3, 0.88)',
                    border: '1px solid var(--gold-hairline)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9,
                    letterSpacing: '0.14em',
                    color: 'var(--gold-bright)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <Eye size={11} />
                  <span>SPEC</span>
                </div>
              </div>

              {/* Title & Spec Below */}
              <div style={{ marginTop: 12 }}>
                <h2
                  className="studio-title"
                  style={{
                    fontSize: isUnderground ? 28 : 19,
                    color: 'var(--text-ivory)',
                    lineHeight: 1.05,
                  }}
                >
                  {piece.title}
                </h2>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: 'var(--text-muted)',
                    marginTop: 5,
                    lineHeight: 1.5,
                  }}
                >
                  {piece.subtitle}
                </p>
              </div>
            </article>
          );
        })}

        {/* End Card -> Jump to Pattern Lab */}
        <div
          style={{
            flex: '0 0 auto',
            width: 'min(320px, 78vw)',
            border: 'var(--card-border-width) dashed var(--gold-hairline-strong)',
            padding: 26,
            background: 'var(--bg-surface)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.18em', color: 'var(--gold-primary)', marginBottom: 10 }}>
            NEXT // 02
          </div>
          <h3 className="studio-title" style={{ fontSize: isUnderground ? 30 : 21, marginBottom: 12, lineHeight: 1.05 }}>
            LABO PATRONAGE
          </h3>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: 20 }}>
            Plans de coupe CAD vectoriels, marges de couture et géométrie des blocs.
          </p>
          <button type="button" onClick={onGoToPatterns} className="gold-outline-btn" data-cursor="CAD">
            <span>OUVRIR PATRONS</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Couture Technical Dossier Modal */}
      {selectedPiece && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Dossier ${selectedPiece.title}`}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 180,
            background: 'rgba(2, 2, 3, 0.92)',
            backdropFilter: 'blur(14px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(10px, 3vw, 32px)',
          }}
          onClick={() => setSelectedPiece(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="corner-marks"
            style={{
              width: '100%',
              maxWidth: 1040,
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--bg-surface)',
              border: 'var(--card-border-width) solid var(--gold-hairline-strong)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            }}
          >
            <div style={{ position: 'relative', minHeight: 340, background: '#020203' }}>
              <img
                src={selectedPiece.image}
                alt={selectedPiece.title}
                className="dark-editorial-img"
                style={{
                  display: 'block',
                  ...(xrayMode ? { filter: 'grayscale(100%) brightness(0.32) contrast(1.4)' } : {}),
                }}
              />
              {xrayMode && (
                <svg
                  viewBox="0 0 300 400"
                  preserveAspectRatio="none"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
                >
                  <path
                    d="M 55 48 L 150 30 L 245 48 L 260 185 L 228 368 L 72 368 L 40 185 Z"
                    fill="none"
                    stroke="#e0b93b"
                    strokeWidth="1.3"
                    strokeDasharray="6 4"
                  />
                  <path d="M 150 30 L 150 368 M 55 135 Q 150 175 245 135" fill="none" stroke="#b09549" strokeWidth="1" />
                </svg>
              )}
              <button
                type="button"
                onClick={() => setXrayMode((v) => !v)}
                className="hud-pill"
                style={{
                  position: 'absolute',
                  bottom: 14,
                  left: 14,
                  padding: '7px 11px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9.5,
                  letterSpacing: '0.14em',
                  color: xrayMode ? '#020203' : 'var(--gold-bright)',
                  background: xrayMode ? 'var(--gold-primary)' : 'rgba(2,2,3,0.88)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                }}
              >
                <Scissors size={12} />
                <span>{xrayMode ? 'MASQUER PATRON' : 'CALQUE PATRON'}</span>
              </button>
            </div>

            <div style={{ padding: 'clamp(22px, 3.5vw, 38px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold-primary)' }}>
                    {selectedPiece.code} // {selectedPiece.act}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPiece(null)}
                    aria-label="Fermer"
                    style={{
                      background: 'transparent',
                      border: '1px solid var(--border-dark)',
                      color: 'var(--text-ivory)',
                      width: 30,
                      height: 30,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <X size={14} />
                  </button>
                </div>

                <h2 className="studio-title" style={{ fontSize: isUnderground ? 38 : 26, lineHeight: 1.02, color: 'var(--text-ivory)' }}>
                  {selectedPiece.title}
                </h2>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)', marginTop: 8 }}>
                  {selectedPiece.subtitle}
                </p>

                <p style={{ fontSize: 13.5, lineHeight: 1.7, color: 'var(--text-ivory)', marginTop: 18, opacity: 0.85 }}>
                  {selectedPiece.note}
                </p>

                <div style={{ marginTop: 22 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.18em', color: 'var(--gold-primary)', marginBottom: 10 }}>
                    MATIÈRES // SPEC
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {selectedPiece.materials.map((m) => (
                      <div
                        key={m.name}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 11,
                          padding: '8px 11px',
                          border: '1px solid var(--border-dark)',
                          background: '#020203',
                        }}
                      >
                        <span style={{ width: 14, height: 14, background: m.swatch, border: '1px solid var(--gold-hairline-strong)', flexShrink: 0 }} />
                        <div>
                          <div style={{ fontSize: 12, color: 'var(--text-ivory)' }}>{m.name}</div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)' }}>{m.finish}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 18,
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 10,
                    paddingTop: 14,
                    borderTop: '1px solid var(--border-dark)',
                  }}
                >
                  <SpecCell label="BLOCS PATRON" value={`${selectedPiece.patternSpec.blocks} pièces`} />
                  <SpecCell label="ATELIER" value={selectedPiece.patternSpec.atelierHours} />
                  <SpecCell label="COUPE" value={selectedPiece.patternSpec.drapeAngle} />
                  <SpecCell label="FINITION" value={selectedPiece.patternSpec.seamAllowance} />
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const title = `${selectedPiece.code} — ${selectedPiece.title}`;
                  setSelectedPiece(null);
                  onOpenBooking(title);
                }}
                className="gold-solid-btn"
              >
                <span>DEMANDER CETTE PIÈCE / PATRON</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function SpecCell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.16em', color: 'var(--gold-muted)' }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-ivory)', marginTop: 2 }}>{value}</div>
    </div>
  );
}
