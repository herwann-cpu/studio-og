import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CREATIONS } from './data/studioData';
import { metaOf, parsePath, pathOf, type PageRoute, type Route } from './routes';
import { Navbar } from './components/Navbar';
import { TeaserGate, isSiteUnlocked } from './components/TeaserGate';
import { CampaignVideo, type CampaignFrame } from './components/CampaignVideo';
import { LookbookGrid } from './components/LookbookGrid';
import { PieceModal } from './components/PieceModal';
import { AtelierView } from './components/AtelierView';
import { PressProjectsView } from './components/PressProjectsView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';

const HERO_CAMPAIGN_FRAMES: CampaignFrame[] = [
  { src: '/images/og-portrait-dome', caption: 'Acte I · Coupole', position: 'center 32%', motion: 'zoom-in' },
  { src: '/images/og-ribbed-jacket-studio', caption: 'Ribbed Zip Jacket · Studio', position: 'center 25%', motion: 'pan-up' },
  { src: '/images/og-hooded-drape-studio', caption: 'Hooded Drape · Studio', position: 'center 24%', motion: 'zoom-out' },
  { src: '/images/og-patchwork-01-studio', caption: 'Patchwork Armor · Studio', position: 'center 25%', motion: 'zoom-in' },
  { src: '/images/og-perforated-knit-studio', caption: 'Perforated Knit · Studio', position: 'center 24%', motion: 'pan-down' },
  { src: '/images/og-lace-01-studio', caption: 'Spectral Lace · Studio', position: 'center 28%', motion: 'zoom-in' },
];

/** Lit l'adresse courante. Les anciens liens « /#collections » sont convertis en « /collections ». */
function readRoute(): Route {
  const legacy = parsePath(window.location.hash.replace('#', '/'));
  if (window.location.pathname === '/' && legacy.page !== 'accueil') {
    window.history.replaceState(null, '', pathOf(legacy) + window.location.search);
    return legacy;
  }
  return parsePath(window.location.pathname);
}

export function App() {
  const [unlocked, setUnlocked] = useState<boolean>(isSiteUnlocked);
  const [route, setRoute] = useState<Route>(readRoute);
  const { page } = route;
  const selectedPiece = CREATIONS.find((c) => c.id === route.pieceId) ?? null;
  const [contactSubject, setContactSubject] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onPopState = () => setRoute(readRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = metaOf(route).title;
  }, [route]);

  const navigate = useCallback((target: PageRoute, subject?: string) => {
    setContactSubject(subject);
    setRoute({ page: target });
    window.history.pushState(null, '', pathOf({ page: target }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openPiece = useCallback((pieceId: string) => {
    const next: Route = { page: 'collections', pieceId };
    setRoute(next);
    window.history.pushState({ fromGrid: true }, '', pathOf(next));
  }, []);

  const closePiece = useCallback(() => {
    if (window.history.state?.fromGrid) {
      window.history.back();
      return;
    }
    setRoute({ page: 'collections' });
    window.history.replaceState(null, '', pathOf({ page: 'collections' }));
  }, []);

  if (!unlocked) {
    return <TeaserGate onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--ink)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>
      <Navbar currentPage={page} onNavigate={(p) => navigate(p)} />

      <main id="main-content" style={{ flex: 1 }}>
        {/* 1. ACCUEIL — Full-screen Jacquemus-style Campaign Video Showcase */}
        {page === 'accueil' && (
          <CampaignVideo frames={HERO_CAMPAIGN_FRAMES} intervalMs={3400} height="100svh">
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                alignItems: 'center',
                textAlign: 'center',
                padding: '0 24px clamp(68px, 11vh, 116px)',
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.38em',
                  color: 'var(--red-text)',
                  textTransform: 'uppercase',
                  marginBottom: 16,
                }}
              >
                Acte I · 2026
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(36px, 7.5vw, 94px)',
                  fontWeight: 400,
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  lineHeight: 1,
                  textIndent: '0.26em',
                }}
              >
                STUDIO<span style={{ color: 'var(--gold)', fontWeight: 700 }}>’OG</span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(13px, 1.5vw, 15px)',
                  fontWeight: 300,
                  letterSpacing: '0.08em',
                  color: 'var(--ink-soft)',
                  marginTop: 20,
                  lineHeight: 1.7,
                  maxWidth: 520,
                }}
              >
                Mode futuriste, patronage architectural et matières brutes.
              </p>

              <div style={{ marginTop: 32 }}>
                <button type="button" onClick={() => navigate('collections')} className="whisper-btn">
                  <span>Découvrir la collection Acte I</span>
                  <ArrowRight size={13} strokeWidth={1.4} />
                </button>
              </div>
            </div>
          </CampaignVideo>
        )}

        {/* 2. COLLECTIONS — Double vue Studio / En situation + Archive */}
        {page === 'collections' && <LookbookGrid onSelectPiece={openPiece} />}

        {/* 3. L'ATELIER / À PROPOS — Démarche, coulisses & patronage */}
        {page === 'atelier' && <AtelierView onInquire={(subject) => navigate('contact', subject)} />}

        {/* 4. PRESSE & PROJETS — Film campagne, Projets & Dossier de presse PDF */}
        {page === 'presse' && (
          <PressProjectsView onContactPress={() => navigate('contact', 'Demande presse / Prêt éditorial')} />
        )}

        {/* 5. CONTACT — Direct email, motifs & rendez-vous atelier */}
        {page === 'contact' && <ContactView preselectedSubject={contactSubject} />}
      </main>

      <Footer onNavigate={(p) => navigate(p)} />

      <PieceModal
        piece={selectedPiece}
        onClose={closePiece}
        onInquire={(title) => navigate('contact', title)}
      />
    </div>
  );
}

export default App;
