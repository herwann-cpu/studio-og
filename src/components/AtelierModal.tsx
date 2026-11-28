import { useState, type FormEvent } from 'react';
import { X, Check, Send } from 'lucide-react';

interface AtelierModalProps {
  isOpen: boolean;
  preselectedPiece?: string;
  onClose: () => void;
}

export function AtelierModal({ isOpen, preselectedPiece, onClose }: AtelierModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [purpose, setPurpose] = useState('Shooting / Éditorial');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact Studio'OG"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'rgba(2, 2, 3, 0.9)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18,
      }}
      onClick={resetAndClose}
    >
      <div
        className="corner-marks"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 540,
          background: 'var(--bg-surface)',
          border: 'var(--card-border-width) solid var(--gold-hairline-strong)',
          padding: '28px 30px',
          position: 'relative',
        }}
      >
        <button
          type="button"
          onClick={resetAndClose}
          data-cursor="X"
          aria-label="Fermer"
          style={{
            position: 'absolute',
            top: 18,
            right: 18,
            background: 'transparent',
            border: '1px solid var(--border-dark)',
            color: 'var(--text-ivory)',
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={15} />
        </button>

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            letterSpacing: '0.22em',
            color: 'var(--gold-primary)',
            marginBottom: 8,
          }}
        >
          DIRECT LINE // STUDIO’OG
        </div>

        <h2
          className="studio-title"
          style={{
            fontSize: 'clamp(24px, 3.5vw, 34px)',
            lineHeight: 1.05,
            marginBottom: 14,
            color: 'var(--text-ivory)',
          }}
        >
          INITIER UN PROJET
        </h2>

        {preselectedPiece && (
          <div
            style={{
              padding: '8px 12px',
              border: '1px solid var(--gold-hairline)',
              background: 'rgba(176, 149, 73, 0.08)',
              fontFamily: 'var(--font-mono)',
              fontSize: 10.5,
              color: 'var(--gold-bright)',
              marginBottom: 16,
            }}
          >
            REF // {preselectedPiece}
          </div>
        )}

        {submitted ? (
          <div style={{ padding: '24px 0', textAlign: 'center' }}>
            <div
              style={{
                width: 48,
                height: 48,
                border: '1px solid var(--gold-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--gold-bright)',
                marginBottom: 16,
              }}
            >
              <Check size={22} />
            </div>
            <p className="studio-title" style={{ fontSize: 20, color: 'var(--text-ivory)', marginBottom: 8 }}>
              TRANSMISSION REÇUE
            </p>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                marginBottom: 22,
              }}
            >
              Studio’OG revient vers vous sous 24h pour un échange privé, prêt presse ou patronage.
            </p>
            <button type="button" onClick={resetAndClose} className="gold-solid-btn">
              RETOUR
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)', letterSpacing: '0.14em' }}>
                  NOM / COLLECTIF
                </span>
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Nom" style={inputStyle} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)', letterSpacing: '0.14em' }}>
                  EMAIL
                </span>
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="contact@..." style={inputStyle} />
              </label>
            </div>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)', letterSpacing: '0.14em' }}>
                TYPE
              </span>
              <select value={purpose} onChange={(e) => setPurpose(e.target.value)} style={inputStyle}>
                <option value="Shooting / Éditorial">Shooting / Éditorial &amp; Prêt</option>
                <option value="Création Sur-Mesure">Pièce Sur-Mesure / Prototype</option>
                <option value="Patronage & Collaboration">Patronage Futuriste / Collab</option>
                <option value="Direction Artistique & Son">Visuels, Média &amp; Son</option>
              </select>
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)', letterSpacing: '0.14em' }}>
                MESSAGE
              </span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Détails du projet, dates, références..."
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </label>

            <button type="submit" className="gold-solid-btn" style={{ marginTop: 4 }}>
              <Send size={13} />
              <span>ENVOYER</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  background: '#020203',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  color: '#ecebe8',
  padding: '10px 12px',
  fontFamily: 'var(--font-mono)',
  fontSize: 11.5,
  outline: 'none',
  width: '100%',
};
