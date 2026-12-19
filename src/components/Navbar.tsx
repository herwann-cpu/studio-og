import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageRoute = 'accueil' | 'collections' | 'atelier' | 'presse' | 'contact';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const ROUTES: Array<{ id: PageRoute; label: string }> = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'collections', label: 'Collections' },
  { id: 'atelier', label: 'L’Atelier' },
  { id: 'presse', label: 'Presse & Projets' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`ivh-nav ${scrolled || currentPage !== 'accueil' ? 'scrolled' : ''}`}>
        <button
          type="button"
          onClick={() => go('accueil')}
          style={{
            background: 'none',
            border: 'none',
            fontFamily: 'var(--font-display)',
            fontSize: 15,
            fontWeight: 500,
            letterSpacing: '0.32em',
            color: 'var(--ink)',
            textTransform: 'uppercase',
          }}
        >
          STUDIO<span style={{ color: 'var(--gold)', fontWeight: 700 }}>’OG</span>
        </button>

        <nav
          aria-label="Navigation principale"
          className="hide-sm"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(20px, 2.8vw, 42px)',
          }}
        >
          {ROUTES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => go(r.id)}
              aria-current={currentPage === r.id ? 'page' : undefined}
              className={`ivh-nav-link ${currentPage === r.id ? 'active' : ''}`}
              style={currentPage === r.id ? { color: 'var(--red-text)', fontWeight: 600 } : undefined}
            >
              {r.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={mobileOpen}
          className="mobile-menu-trigger"
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--ink)',
            display: 'none',
            width: 44,
            height: 44,
            marginRight: -12,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {mobileOpen ? <X size={20} strokeWidth={1.4} /> : <Menu size={20} strokeWidth={1.4} />}
        </button>
      </header>

      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 55,
            background: 'rgba(5, 5, 5, 0.97)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
          }}
        >
          {ROUTES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => go(r.id)}
              style={{
                background: 'none',
                border: 'none',
                fontFamily: 'var(--font-display)',
                fontSize: 22,
                fontWeight: 400,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: currentPage === r.id ? 'var(--red-text)' : 'var(--ink)',
              }}
            >
              {r.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 760px) {
          .mobile-menu-trigger {
            display: inline-flex !important;
          }
          .ivh-nav .hide-sm {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
