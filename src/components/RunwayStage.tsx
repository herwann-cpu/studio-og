import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, Scissors, X, ArrowUpRight, Layers } from 'lucide-react';
import { CREATIONS, type CreationPiece } from '../data/studioData';

interface RunwayStageProps {
  onOpenBooking: (pieceTitle?: string) => void;
  onGoToPatterns: () => void;
  onTelemetryChange: (text: string) => void;
}

/**
 * Unconventional horizontal spatial runway stage with:
 * - Vertical wheel -> horizontal glide + click-drag + keyboard arrows
 * - "Calque Patron" (Pattern X-Ray) gold blueprint overlay directly over garments
 * - Split-screen Couture Dossier drawer
 */
export function RunwayStage({ onOpenBooking, onGoToPatterns, onTelemetryChange }: RunwayStageProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [xrayMode, setXrayMode] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState<CreationPiece | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  useEffect(() => {
    const piece = CREATIONS[activeIndex] || CREATIONS[0];
    onTelemetryChange(
      `DÉFILÉ SPATIAL · ${piece.code} / 0${CREATIONS.length} · ${xrayMode ? 'CALQUE PATRON ACTIF' : 'MOLETTE OU GLISSER →'}`
    );
  }, [activeIndex, xrayMode, onTelemetryChange]);

  // Convert vertical mouse wheel to horizontal glide on the runway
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
      if (e.key === 'ArrowRight') {
        el.scrollBy({ left: 460, behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft') {
        el.scrollBy({ left: -460, behavior: 'smooth' });
      }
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

  const nudge = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 480, behavior: 'smooth' });
  };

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
      {/* Subtle Horizontal Golden Horizon Thread */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '50%',
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.22) 15%, rgba(212,175,55,0.22) 85%, transparent)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Floating Stage Controls Bar */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 26,
          right: 26,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 20,
          pointerEvents: 'none',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={() => setXrayMode((v) => !v)}
            data-cursor="PATRON"
            className="hud-pill"
            style={{
              padding: '8px 14px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.16em',
              color: xrayMode ? '#050505' : 'var(--gold-bright)',
              background: xrayMode ? 'var(--gold-primary)' : 'rgba(8,8,10,0.82)',
              borderColor: xrayMode ? 'var(--gold-bright)' : 'var(--gold-hairline-strong)',
              transition: 'all 0.3s ease',
            }}
          >
            <Scissors size={12} />
            <span>CALQUE PATRON {xrayMode ? 'ACTIF' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={onGoToPatterns}
            data-cursor="LABO"
            className="hud-pill hide-mobile"
            style={{
              padding: '8px 13px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.14em',
              color: 'var(--text-muted)',
            }}
          >
            <Layers size={12} color="#d4af37" />
            <span>OUVRIR TABLE DE PATRONAGE</span>
          </button>
        </div>

        <div className="hide-mobile" style={{ pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Précédent"
            data-cursor="GAUCHE"
            className="hud-pill"
            style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-bright)' }}
          >
            <ArrowLeft size={14} />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Suivant"
            data-cursor="DROITE"
            className="hud-pill"
            style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-bright)' }}
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Horizontal Spatial Track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        data-cursor="GLISSER"
        className="runway-scroll-container"
        style={{ zIndex: 5, userSelect: 'none' }}
      >
        {/* Editorial Opening Manifesto Monolith */}
        <div
          style={{
            flex: '0 0 auto',
            width: 'min(420px, 84vw)',
            paddingRight: 20,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.28em',
              color: 'var(--gold-primary)',
              marginBottom: 18,
            }}
          >
            COLLECTION INAUGURALE · ACTE I
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(48px, 6.2vw, 84px)',
              fontWeight: 300,
              lineHeight: 0.96,
              letterSpacing: '0.02em',
              marginBottom: 22,
            }}
          >
            L’Ombre <span className="text-gold-foil" style={{ fontStyle: 'italic' }}>Sculpte</span>,
            <br />
            L’Or <span className="text-gold-foil">Révèle</span>.
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 13.5,
              lineHeight: 1.75,
              color: 'var(--text-muted)',
              maxWidth: 360,
              marginBottom: 28,
            }}
          >
            Laboratoire de mode futuriste où le <strong style={{ color: 'var(--text-ivory)', fontWeight: 500 }}>patronage architectural</strong>, les{' '}
            <strong style={{ color: 'var(--text-ivory)', fontWeight: 500 }}>silhouettes noires &amp; or</strong>, l’image et le son fusionnent en une seule matière.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => nudge(1)}
              data-cursor="ENTRER"
              className="gold-solid-btn"
            >
              <span>EXPLORER LE DÉFILÉ</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Silhouette Cards */}
        {CREATIONS.map((piece, index) => {
          const isLandscape = piece.aspect === 'landscape';
          return (
            <article
              key={piece.id}
              onClick={() => {
                if (!dragState.current.moved) {
                  setSelectedPiece(piece);
                }
              }}
              data-cursor="INSPECTER"
              style={{
                flex: '0 0 auto',
                width: isLandscape ? 'min(480px, 84vw)' : 'min(360px, 78vw)',
                transform: `translateY(${piece.elevationOffset}px)`,
                transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                position: 'relative',
              }}
            >
              {/* Technical Index Above Card */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 10,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  letterSpacing: '0.18em',
                  color: 'var(--gold-primary)',
                }}
              >
                <span>
                  {piece.code} — {piece.act}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>0{index + 1}</span>
              </div>

              {/* Frame Container */}
              <div
                className="corner-marks"
                style={{
                  position: 'relative',
                  aspectRatio: isLandscape ? '4 / 3' : '3 / 4',
                  maxHeight: '56vh',
                  width: '100%',
                  overflow: 'hidden',
                  border: '1px solid var(--gold-hairline)',
                  background: '#08080a',
                  boxShadow: '0 26px 70px rgba(0, 0, 0, 0.72)',
                }}
              >
                <img
                  src={piece.image}
                  alt={`${piece.title} — ${piece.subtitle}`}
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: xrayMode ? 'brightness(0.45) contrast(1.25) saturate(0.6)' : 'contrast(1.04)',
                    transition: 'filter 0.45s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />

                {/* Pattern X-Ray SVG Overlay */}
                {xrayMode && (
                  <svg
                    viewBox="0 0 300 400"
                    preserveAspectRatio="none"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      pointerEvents: 'none',
                    }}
                  >
                    <defs>
                      <pattern id={`grid-${piece.id}`} width="25" height="25" patternUnits="userSpaceOnUse">
                        <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(212,175,55,0.18)" strokeWidth="0.6" />
                      </pattern>
                    </defs>
                    <rect width="300" height="400" fill={`url(#grid-${piece.id})`} />
                    {/* Architectural Golden Pattern Cut Lines */}
                    <path
                      d="M 65 55 L 150 38 L 235 55 L 252 175 L 222 360 L 78 360 L 48 175 Z"
                      fill="none"
                      stroke="#f5e3a3"
                      strokeWidth="1.2"
                      strokeDasharray="6 4"
                      className="animate-draw"
                    />
                    <path
                      d="M 150 38 L 150 360 M 65 130 Q 150 165 235 130 M 85 245 L 215 245"
                      fill="none"
                      stroke="#d4af37"
                      strokeWidth="0.9"
                    />
                    {/* Measurement markers */}
                    <circle cx="150" cy="148" r="4" fill="none" stroke="#f5e3a3" strokeWidth="1" />
                    <circle cx="65" cy="55" r="3" fill="#d4af37" />
                    <circle cx="235" cy="55" r="3" fill="#d4af37" />
                    <text x="16" y="28" fill="#f5e3a3" fontSize="9" fontFamily="JetBrains Mono, monospace">
                      BLOCS: {piece.patternSpec.blocks} · {piece.patternSpec.drapeAngle}
                    </text>
                    <text x="16" y="385" fill="#d4af37" fontSize="9" fontFamily="JetBrains Mono, monospace">
                      MARGE: {piece.patternSpec.seamAllowance}
                    </text>
                  </svg>
                )}

                {/* Hover Inspect Tag */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 12,
                    right: 12,
                    padding: '6px 10px',
                    background: 'rgba(5, 5, 6, 0.82)',
                    border: '1px solid var(--gold-hairline)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9,
                    letterSpacing: '0.16em',
                    color: 'var(--gold-bright)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <Eye size={11} />
                  <span>DOSSIER</span>
                </div>
              </div>

              {/* Editorial Title Below Card */}
              <div style={{ marginTop: 14 }}>
                <h2
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 28,
                    fontWeight: 400,
                    color: 'var(--text-ivory)',
                    lineHeight: 1.1,
                  }}
                >
                  {piece.title}
                </h2>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10.5,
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

        {/* End Spacer Card -> Direct Jump to Pattern Lab */}
        <div
          style={{
            flex: '0 0 auto',
            width: 'min(320px, 78vw)',
            border: '1px dashed var(--gold-hairline-strong)',
            padding: 30,
            background: 'rgba(212, 175, 55, 0.03)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold-primary)', marginBottom: 12 }}>
            SUITE DE L’EXPÉRIENCE
          </div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 400, marginBottom: 14 }}>
            Derrière la Silhouette : Le Patronage
          </h3>
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 22 }}>
            Inspectez les plans de coupe vectoriels, marges de couture et blocs géométriques de l’atelier.
          </p>
          <button type="button" onClick={onGoToPatterns} className="gold-outline-btn" data-cursor="PATRONS">
            <span>VOIR LES PATRONS</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Couture Dossier Split-Screen Overlay */}
      {selectedPiece && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Dossier ${selectedPiece.title}`}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 180,
            background: 'rgba(3, 3, 5, 0.9)',
            backdropFilter: 'blur(18px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(12px, 3vw, 36px)',
          }}
          onClick={() => setSelectedPiece(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="corner-marks"
            style={{
              width: '100%',
              maxWidth: 1080,
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#08080a',
              border: '1px solid var(--gold-hairline-strong)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            }}
          >
            {/* Left Image + X-ray Toggle */}
            <div style={{ position: 'relative', minHeight: 360, background: '#050506' }}>
              <img
                src={selectedPiece.image}
                alt={selectedPiece.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: xrayMode ? 'brightness(0.45) contrast(1.25)' : 'none',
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
                    stroke="#f5e3a3"
                    strokeWidth="1.3"
                    strokeDasharray="6 4"
                  />
                  <path d="M 150 30 L 150 368 M 55 135 Q 150 175 245 135" fill="none" stroke="#d4af37" strokeWidth="1" />
                </svg>
              )}
              <button
                type="button"
                onClick={() => setXrayMode((v) => !v)}
                className="hud-pill"
                style={{
                  position: 'absolute',
                  bottom: 16,
                  left: 16,
                  padding: '8px 12px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  color: xrayMode ? '#050505' : 'var(--gold-bright)',
                  background: xrayMode ? 'var(--gold-primary)' : 'rgba(5,5,7,0.85)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Scissors size={12} />
                <span>{xrayMode ? 'MASQUER CALQUE PATRON' : 'SUPERPOSER CALQUE PATRON'}</span>
              </button>
            </div>

            {/* Right Couture Technical Sheet */}
            <div style={{ padding: 'clamp(24px, 4vw, 42px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--gold-primary)' }}>
                    {selectedPiece.code} · {selectedPiece.act}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPiece(null)}
                    aria-label="Fermer le dossier"
                    style={{
                      background: 'transparent',
                      border: '1px solid var(--gold-hairline)',
                      color: 'var(--gold-bright)',
                      width: 32,
                      height: 32,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <X size={15} />
                  </button>
                </div>

                <h2 className="text-gold-foil" style={{ fontFamily: 'var(--font-serif)', fontSize: 42, fontWeight: 400, lineHeight: 1.02 }}>
                  {selectedPiece.title}
                </h2>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
                  {selectedPiece.subtitle}
                </p>

                <p style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--text-ivory)', marginTop: 20, opacity: 0.9 }}>
                  {selectedPiece.note}
                </p>

                {/* Materials & Swatches */}
                <div style={{ marginTop: 24 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold-primary)', marginBottom: 12 }}>
                    MATIÈRES &amp; FINITIONS
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {selectedPiece.materials.map((m) => (
                      <div
                        key={m.name}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          padding: '9px 12px',
                          border: '1px solid rgba(212,175,55,0.16)',
                          background: 'rgba(255,255,255,0.015)',
                        }}
                      >
                        <span
                          style={{
                            width: 18,
                            height: 18,
                            background: m.swatch,
                            border: '1px solid rgba(212,175,55,0.5)',
                            flexShrink: 0,
                          }}
                        />
                        <div>
                          <div style={{ fontSize: 12.5, color: 'var(--text-ivory)' }}>{m.name}</div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>{m.finish}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pattern Specs Grid */}
                <div
                  style={{
                    marginTop: 22,
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 10,
                    paddingTop: 16,
                    borderTop: '1px solid var(--gold-hairline)',
                  }}
                >
                  <SpecCell label="BLOCS PATRON" value={`${selectedPiece.patternSpec.blocks} pièces`} />
                  <SpecCell label="TEMPS ATELIER" value={selectedPiece.patternSpec.atelierHours} />
                  <SpecCell label="COUPES & BIAIS" value={selectedPiece.patternSpec.drapeAngle} />
                  <SpecCell label="FINITION" value={selectedPiece.patternSpec.seamAllowance} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => {
                    const title = `${selectedPiece.code} — ${selectedPiece.title}`;
                    setSelectedPiece(null);
                    onOpenBooking(title);
                  }}
                  className="gold-solid-btn"
                  style={{ flex: 1 }}
                >
                  <span>RÉSERVER / DEMANDER CETTE PIÈCE</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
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
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', color: 'var(--gold-muted)' }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-ivory)', marginTop: 3 }}>{value}</div>
    </div>
  );
}
