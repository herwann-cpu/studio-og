import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { CreationPiece } from './data/studioData';
import { Navbar, type PageRoute } from './components/Navbar';
import { LookbookGrid } from './components/LookbookGrid';
import { PieceModal } from './components/PieceModal';
import { AtelierView } from './components/AtelierView';
import { PressProjectsView } from './components/PressProjectsView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';

const VALID_PAGES: PageRoute[] = ['accueil', 'collections', 'atelier', 'presse', 'contact'];

function getPageFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'accueil';
}

export function App() {
  const [page, setPage] = useState<PageRoute>(getPageFromHash);
  const [selectedPiece, setSelectedPiece] = useState<CreationPiece | null>(null);
  const [contactSubject, setContactSubject] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((target: PageRoute, subject?: string) => {
    setContactSubject(subject);
    setPage(target);
    window.history.pushState({}, '', `#${target}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--ink)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar currentPage={page} onNavigate={(p) => navigate(p)} />

      <main style={{ flex: 1 }}>
        {/* 1. ACCUEIL — Vitrine plein écran (Iris van Herpen), zéro empilement */}
        {page === 'accueil' && (
          <section
            style={{
              position: 'relative',
              height: '100vh',
              minHeight: 620,
              width: '100%',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              alignItems: 'center',
              textAlign: 'center',
              paddingBottom: 'clamp(64px, 10vh, 118px)',
            }}
          >
            <img
              src="/images/og-portrait-dome.jpg"
              alt="Studio'OG — Acte I"
              className="hero-bg-img"
              style={{ position: 'absolute', inset: 0 }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(5,5,5,0.42) 0%, rgba(5,5,5,0.12) 42%, rgba(5,5,5,0.78) 82%, #050505 100%)',
                pointerEvents: 'none',
              }}
            />

            <div style={{ position: 'relative', zIndex: 2, padding: '0 24px', maxWidth: 680 }}>
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 300,
                  letterSpacing: '0.38em',
                  color: 'var(--gold)',
                  textTransform: 'uppercase',
                  marginBottom: 18,
                }}
              >
                Acte I · 2026
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(42px, 7.5vw, 96px)',
                  fontWeight: 400,
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  lineHeight: 1,
                  textIndent: '0.26em',
                }}
              >
                STUDIO’OG
              </h1>

              <p
                style={{
                  fontSize: 13.5,
                  fontWeight: 300,
                  letterSpacing: '0.08em',
                  color: 'var(--ink-soft)',
                  marginTop: 22,
                  lineHeight: 1.7,
                }}
              >
                Mode futuriste, patronage architectural et matières brutes.
              </p>

              <div style={{ marginTop: 34 }}>
                <button type="button" onClick={() => navigate('collections')} className="whisper-btn">
                  <span>Découvrir la collection Acte I</span>
                  <ArrowRight size={13} strokeWidth={1.4} />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* 2. COLLECTIONS — Grille Jacquemus + Archive */}
        {page === 'collections' && <LookbookGrid onSelectPiece={setSelectedPiece} />}

        {/* 3. L'ATELIER / À PROPOS — Démarche, coulisses & patronage */}
        {page === 'atelier' && <AtelierView onInquire={(subject) => navigate('contact', subject)} />}

        {/* 4. PRESSE & PROJETS — Projets & Dossier de presse PDF */}
        {page === 'presse' && (
          <PressProjectsView onContactPress={() => navigate('contact', 'Demande presse / Prêt éditorial')} />
        )}

        {/* 5. CONTACT — Direct email, motifs & rendez-vous atelier */}
        {page === 'contact' && <ContactView preselectedSubject={contactSubject} />}
      </main>

      <Footer onNavigate={(p) => navigate(p)} />

      <PieceModal
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
        onInquire={(title) => navigate('contact', title)}
      />
    </div>
  );
}

export default App;
