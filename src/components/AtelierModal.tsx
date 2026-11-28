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
      aria-label="Atelier Privé Studio'OG"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'rgba(3, 3, 5, 0.86)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
      onClick={resetAndClose}
    >
      <div
        className="corner-marks"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 560,
          background: '#09090b',
          border: '1px solid var(--gold-hairline-strong)',
          padding: '32px 34px',
          position: 'relative',
          boxShadow: '0 30px 90px rgba(0, 0, 0, 0.85)',
        }}
      >
        <button
          type="button"
          onClick={resetAndClose}
          data-cursor="FERMER"
          aria-label="Fermer"
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            background: 'transparent',
            border: '1px solid var(--gold-hairline)',
            color: 'var(--gold-bright)',
            width: 34,
            height: 34,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={16} />
        </button>

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            letterSpacing: '0.24em',
            color: 'var(--gold-primary)',
            marginBottom: 8,
          }}
        >
          ATELIER PRIVÉ · RENDEZ-VOUS &amp; COLLABORATIONS
        </div>

        <h2
          className="text-gold-foil"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 38,
            fontWeight: 400,
            lineHeight: 1.05,
            marginBottom: 12,
          }}
        >
          Entrer dans l’Univers Studio’OG
        </h2>

        {preselectedPiece && (
          <div
            style={{
              padding: '8px 12px',
              border: '1px solid var(--gold-hairline)',
              background: 'rgba(212, 175, 55, 0.06)',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'var(--gold-bright)',
              marginBottom: 18,
            }}
          >
            PIÈCE / PATRON SÉLECTIONNÉ : {preselectedPiece}
          </div>
        )}

        {submitted ? (
          <div style={{ padding: '26px 0', textAlign: 'center' }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 99,
                border: '1px solid var(--gold-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--gold-bright)',
                marginBottom: 16,
              }}
            >
              <Check size={24} />
            </div>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 26,
                color: 'var(--text-ivory)',
                marginBottom: 8,
              }}
            >
              Votre demande est transmise à l’Atelier.
            </p>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                marginBottom: 24,
              }}
            >
              Studio’OG vous répondra sous 24h pour convenir d’un échange privé, d’un prêt presse ou d’une création sur-mesure.
            </p>
            <button type="button" onClick={resetAndClose} className="gold-solid-btn">
              RETOUR À L’EXPOSITION
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.16em' }}>
                  NOM / MAISON
                </span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Votre nom"
                  style={inputStyle}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.16em' }}>
                  EMAIL
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@maison.fr"
                  style={inputStyle}
                />
              </label>
            </div>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.16em' }}>
                OBJET DE LA DEMANDE
              </span>
              <select value={purpose} onChange={(e) => setPurpose(e.target.value)} style={inputStyle}>
                <option value="Shooting / Éditorial">Shooting / Éditorial &amp; Prêt Presse</option>
                <option value="Création Sur-Mesure">Création Sur-Mesure / Pièce Unique</option>
                <option value="Patronage & Collaboration">Patronage Futuriste / Collaboration Studio</option>
                <option value="Direction Artistique & Son">Direction Artistique, Visuels &amp; Son</option>
              </select>
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.16em' }}>
                PROJET / NOTE
              </span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Décrivez votre projet, date de shooting, ou demande de patron..."
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </label>

            <button type="submit" className="gold-solid-btn" style={{ marginTop: 6 }}>
              <Send size={13} />
              <span>TRANSMETTRE À STUDIO’OG</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  background: '#050506',
  border: '1px solid rgba(212, 175, 55, 0.28)',
  color: '#f4efe6',
  padding: '11px 13px',
  fontFamily: 'var(--font-mono)',
  fontSize: 12,
  outline: 'none',
  width: '100%',
};
