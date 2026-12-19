import { useState } from 'react';
import { X } from 'lucide-react';
import { useDialog } from '../useDialog';
import type { PageRoute } from '../routes';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [legalOpen, setLegalOpen] = useState(false);
  const legalRef = useDialog<HTMLDivElement>(legalOpen, () => setLegalOpen(false));

  return (
    <>
      <footer
        style={{
          padding: '48px clamp(20px, 4vw, 56px) 40px',
          borderTop: '1px solid var(--hairline)',
          background: 'var(--bg)',
        }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 24,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 14,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
            }}
          >
            STUDIO<span style={{ color: 'var(--gold)' }}>’OG</span>
          </div>

          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="ivh-nav-link"
              style={{ fontSize: 11.5 }}
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => setLegalOpen(true)}
              className="ivh-nav-link"
              style={{ fontSize: 11.5 }}
            >
              Mentions légales
            </button>
          </div>

          <div style={{ fontSize: 11, letterSpacing: '0.2em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
            © 2026 Studio’OG · Paris
          </div>
        </div>
      </footer>

      {legalOpen && (
        <div
          ref={legalRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mentions légales"
          onClick={() => setLegalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 160,
            background: 'rgba(5, 5, 5, 0.92)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 520,
              width: '100%',
              background: '#080809',
              border: '1px solid var(--hairline)',
              padding: 34,
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setLegalOpen(false)}
              aria-label="Fermer"
              style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: 'var(--ink-soft)' }}
            >
              <X size={18} strokeWidth={1.3} />
            </button>
            <div style={{ fontSize: 11, letterSpacing: '0.26em', color: 'var(--red-text)', textTransform: 'uppercase', marginBottom: 14 }}>
              Mentions légales
            </div>
            <p style={{ fontSize: 13.5, fontWeight: 300, lineHeight: 1.85, color: 'var(--ink-soft)' }}>
              Éditeur : Studio’OG — Atelier indépendant de création mode, Paris.<br />
              Contact : atelier@studio-og.fr<br />
              Hébergement : Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis.<br />
              Données : le formulaire de contact ouvre votre messagerie. Le site n’enregistre ni votre nom ni votre message.<br />
              Propriété intellectuelle : l’ensemble des créations, patrons et photographies présentés sur ce site sont la propriété exclusive de Studio’OG.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
