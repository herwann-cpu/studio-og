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
        background: 'rgba(5, 5, 5, 0.94)',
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
          padding: '20px clamp(20px, 4vw, 56px)',
          background: 'rgba(5, 5, 5, 0.78)',
          borderBottom: '1px solid var(--hairline)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <span style={{ fontSize: 10.5, letterSpacing: '0.28em', color: 'var(--gold)', textTransform: 'uppercase' }}>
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
            fontSize: 10.5,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
          }}
        >
          <span>Fermer</span>
          <X size={16} strokeWidth={1.3} />
        </button>
      </div>

      {/* Two-column Jacquemus/IVH Piece Sheet */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: 1380,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(28px, 5vw, 72px)',
          padding: 'clamp(24px, 4vw, 56px)',
          alignItems: 'start',
        }}
      >
        {/* Left: Full-bleed vertical gallery of the piece */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {piece.gallery.map((src, idx) => (
            <div key={src} style={{ position: 'relative', aspectRatio: '3 / 4', overflow: 'hidden', background: 'var(--bg-soft)' }}>
              <img
                src={src}
                alt={`${piece.title} ${idx + 1}`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: piece.objectPosition || 'center 25%',
                  filter: 'grayscale(14%) contrast(1.12) brightness(0.92)',
                }}
              />
              <div className="jacq-vignette" />
            </div>
          ))}
        </div>

        {/* Right: Quiet Museum Placard */}
        <div style={{ position: 'sticky', top: 104, paddingTop: 12 }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 3.6vw, 44px)',
              fontWeight: 400,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              lineHeight: 1.08,
            }}
          >
            {piece.title}
          </h2>

          <p
            style={{
              fontSize: 13,
              fontWeight: 300,
              color: 'var(--ink-soft)',
              lineHeight: 1.8,
              marginTop: 18,
            }}
          >
            {piece.note}
          </p>

          {/* Materials */}
          <div style={{ marginTop: 36, paddingTop: 24, borderTop: '1px solid var(--hairline)' }}>
            <div style={{ fontSize: 10, letterSpacing: '0.26em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 16 }}>
              Matières
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {piece.materials.map((m) => (
                <div key={m.name} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, fontSize: 12, fontWeight: 300 }}>
                  <span style={{ color: 'var(--ink)' }}>{m.name}</span>
                  <span style={{ color: 'var(--ink-muted)', textAlign: 'right' }}>{m.finish}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pattern specs */}
          <div style={{ marginTop: 30, paddingTop: 24, borderTop: '1px solid var(--hairline)' }}>
            <div style={{ fontSize: 10, letterSpacing: '0.26em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 16 }}>
              Patronage
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, fontSize: 12, fontWeight: 300 }}>
              <div>
                <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Blocs</div>
                <div style={{ marginTop: 4 }}>{piece.patternSpec.blocks} pièces</div>
              </div>
              <div>
                <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Atelier</div>
                <div style={{ marginTop: 4 }}>{piece.patternSpec.atelierHours}</div>
              </div>
              <div>
                <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Coupe</div>
                <div style={{ marginTop: 4 }}>{piece.patternSpec.drapeAngle}</div>
              </div>
              <div>
                <div style={{ fontSize: 10, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>Finition</div>
                <div style={{ marginTop: 4 }}>{piece.patternSpec.seamAllowance}</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 42 }}>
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
