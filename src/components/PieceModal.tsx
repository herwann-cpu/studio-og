import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { CreationPiece } from '../data/studioData';

interface PieceModalProps {
  piece: CreationPiece | null;
  onClose: () => void;
  onInquire: (pieceTitle: string) => void;
}

export function PieceModal({ piece, onClose, onInquire }: PieceModalProps) {
  useEffect(() => {
    if (!piece) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [piece, onClose]);

  if (!piece) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={piece.title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        background: 'rgba(5, 5, 5, 0.96)',
        backdropFilter: 'blur(18px)',
        overflowY: 'auto',
      }}
    >
      {/* Top Close Bar */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '18px clamp(16px, 4vw, 56px)',
          background: 'rgba(5, 5, 5, 0.86)',
          borderBottom: '1px solid var(--hairline)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <span style={{ fontSize: 10, letterSpacing: '0.26em', color: 'var(--gold)', textTransform: 'uppercase' }}>
          {piece.code} · {piece.categoryLabel}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--ink-soft)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 10,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
          }}
        >
          <span>Fermer</span>
          <X size={16} strokeWidth={1.3} />
        </button>
      </div>

      {/* Responsive Two-column Piece Sheet (Studio + En situation gallery) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="piece-modal-grid"
        style={{
          maxWidth: 1380,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.25fr) minmax(0, 0.85fr)',
          gap: 'clamp(24px, 5vw, 72px)',
          padding: 'clamp(20px, 4vw, 56px)',
          alignItems: 'start',
        }}
      >
        {/* Left: Studio & En Situation Gallery */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {piece.gallery.map((item, idx) => {
            const isStudio = item.label.toLowerCase().includes('studio');
            return (
              <figure key={`${item.src}-${idx}`}>
                <div style={{ position: 'relative', aspectRatio: '3 / 4', overflow: 'hidden', background: '#070709' }}>
                  <img
                    src={item.src}
                    alt={`${piece.title} — ${item.label}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: piece.objectPosition || 'center 25%',
                      filter: isStudio ? 'none' : 'grayscale(16%) contrast(1.12) brightness(0.92)',
                    }}
                  />
                  {!isStudio && <div className="jacq-vignette" />}
                  <figcaption
                    style={{
                      position: 'absolute',
                      bottom: 12,
                      left: 12,
                      padding: '4px 10px',
                      background: 'rgba(5, 5, 5, 0.72)',
                      fontSize: 9.5,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: isStudio ? 'var(--gold)' : 'var(--ink-soft)',
                    }}
                  >
                    {item.label}
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </div>

        {/* Right: Quiet Technical Sheet */}
        <div className="piece-modal-sticky" style={{ position: 'sticky', top: 96, paddingTop: 8 }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(26px, 3.4vw, 42px)',
              fontWeight: 400,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              lineHeight: 1.08,
            }}
          >
            {piece.title}
          </h2>

          <p style={{ fontSize: 13.5, fontWeight: 300, color: 'var(--ink-soft)', lineHeight: 1.85, marginTop: 16 }}>
            {piece.note}
          </p>

          <div style={{ marginTop: 32, paddingTop: 22, borderTop: '1px solid var(--hairline)' }}>
            <div style={{ fontSize: 10, letterSpacing: '0.26em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 14 }}>
              Matières
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {piece.materials.map((m) => (
                <div key={m.name} style={{ display: 'flex', justifyContent: 'space-between', gap: 14, fontSize: 12, fontWeight: 300 }}>
                  <span style={{ color: 'var(--ink)' }}>{m.name}</span>
                  <span style={{ color: 'var(--ink-muted)', textAlign: 'right' }}>{m.finish}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 28, paddingTop: 22, borderTop: '1px solid var(--hairline)' }}>
            <div style={{ fontSize: 10, letterSpacing: '0.26em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 14 }}>
              Construction &amp; Patronage
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, fontSize: 12, fontWeight: 300 }}>
              <div>
                <div style={{ fontSize: 9.5, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Blocs</div>
                <div style={{ marginTop: 4 }}>{piece.patternSpec.blocks} pièces</div>
              </div>
              <div>
                <div style={{ fontSize: 9.5, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Atelier</div>
                <div style={{ marginTop: 4 }}>{piece.patternSpec.atelierHours}</div>
              </div>
              <div>
                <div style={{ fontSize: 9.5, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Coupe</div>
                <div style={{ marginTop: 4 }}>{piece.patternSpec.drapeAngle}</div>
              </div>
              <div>
                <div style={{ fontSize: 9.5, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Finition</div>
                <div style={{ marginTop: 4 }}>{piece.patternSpec.seamAllowance}</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 38 }}>
            <button
              type="button"
              onClick={() => {
                const label = `${piece.code} — ${piece.title}`;
                onClose();
                onInquire(label);
              }}
              className="whisper-btn"
              style={{ width: '100%' }}
            >
              <span>Demander cette pièce</span>
              <ArrowUpRight size={14} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
