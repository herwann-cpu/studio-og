import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      <footer
        style={{
          padding: '64px clamp(20px, 4vw, 56px) 48px',
          borderTop: '1px solid var(--hairline)',
          background: 'var(--bg)',
        }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 36,
            alignItems: 'end',
          }}
        >
          {/* Brand & Instagram */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 14,
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                marginBottom: 14,
              }}
            >
              STUDIO<span style={{ color: 'var(--gold)' }}>’OG</span>
            </div>
            <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="ivh-nav-link"
                style={{ fontSize: 10.5 }}
              >
                Instagram
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="ivh-nav-link"
                style={{ fontSize: 10.5 }}
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => setLegalOpen(true)}
                className="ivh-nav-link"
                style={{ fontSize: 10.5 }}
              >
                Mentions légales
              </button>
            </div>
          </div>

          {/* Minimalist 1-Line Newsletter */}
          <div style={{ maxWidth: 380, width: '100%', justifySelf: 'end' }}>
            <div style={{ fontSize: 9.5, letterSpacing: '0.24em', color: 'var(--ink-muted)', textTransform: 'uppercase', marginBottom: 10 }}>
              Newsletter
            </div>
            {subscribed ? (
              <div style={{ fontSize: 12, fontWeight: 300, color: 'var(--gold)' }}>
                Inscription enregistrée. Merci.
              </div>
            ) : (
              <form onSubmit={handleNewsletter} style={{ display: 'flex', borderBottom: '1px solid rgba(243, 240, 232, 0.22)' }}>
                <input
                  required
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Votre adresse e-mail"
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--ink)',
                    fontSize: 12.5,
                    fontWeight: 300,
                    padding: '8px 0',
                    outline: 'none',
                    fontFamily: 'inherit',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--gold)',
                    fontSize: 10,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    paddingLeft: 12,
                  }}
                >
                  S’inscrire
                </button>
              </form>
            )}
          </div>
        </div>

        <div
          style={{
            maxWidth: 1320,
            margin: '44px auto 0',
            paddingTop: 20,
            borderTop: '1px solid var(--hairline)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: 10,
            letterSpacing: '0.2em',
            color: 'var(--ink-muted)',
            textTransform: 'uppercase',
          }}
        >
          <span>© 2026 Studio’OG</span>
          <span>Paris</span>
        </div>
      </footer>

      {/* Mentions Légales Modal */}
      {legalOpen && (
        <div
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
            <div style={{ fontSize: 10, letterSpacing: '0.26em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 14 }}>
              Mentions légales
            </div>
            <p style={{ fontSize: 12.5, fontWeight: 300, lineHeight: 1.85, color: 'var(--ink-soft)' }}>
              Éditeur : Studio’OG — Atelier indépendant de création mode, Paris.<br />
              Contact : atelier@studio-og.fr<br />
              Hébergement : Cloudflare, Inc.<br />
              Propriété intellectuelle : l’ensemble des créations, patrons, photographies et compositions sonores présentés sur ce site sont la propriété exclusive de Studio’OG.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
