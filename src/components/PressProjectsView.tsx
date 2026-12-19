import { useState } from 'react';
import { Download, ArrowUpRight, X } from 'lucide-react';
import { photo } from '../photo';
import { useDialog } from '../useDialog';
import { CampaignVideo, type CampaignFrame } from './CampaignVideo';

interface PressProjectsViewProps {
  onContactPress: () => void;
}

interface PressArticle {
  id: string;
  publication: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  body: string[];
}

const PRESS_REEL_FRAMES: CampaignFrame[] = [
  { src: '/images/og-night-01', caption: 'Nocturne · Captation', position: 'center 38%', motion: 'zoom-in' },
  { src: '/images/og-ribbed-jacket-studio', caption: 'Ribbed Zip Jacket · Studio', position: 'center 25%', motion: 'pan-up' },
  { src: '/images/og-hooded-drape-studio', caption: 'Hooded Drape · Studio', position: 'center 24%', motion: 'zoom-out' },
  { src: '/images/og-atelier-coupe', caption: 'Atelier · Coupe', position: 'center 38%', motion: 'zoom-in' },
];

const PRESS_ARTICLES: PressArticle[] = [
  {
    id: 'numero',
    publication: 'NUMÉRO',
    date: 'NOVEMBRE 2026',
    title: 'Studio’OG : l’architecture du patron comme manifeste',
    excerpt:
      'Avec Acte I, le jeune atelier parisien renverse le rapport entre couture et structure : ici, les lignes de coupe ne se cachent plus, elles sculptent la silhouette.',
    image: '/images/og-patchwork-01-studio',
    body: [
      'Il suffit d’observer la veste Patchwork Armor ou la Ribbed Zip Jacket pour comprendre ce qui distingue immédiatement Studio’OG de la nouvelle garde parisienne. Là où beaucoup cherchent l’effet de surface, le créateur part systématiquement de la table de coupe, règle japonaise en main.',
      'Les panneaux de cuir craquelé, de feutre brut et de toile technique sont assemblés à bords francs selon des axes anatomiques stricts. Les nervures verticales de la veste courte zippée dessinent une carrure presque minérale, tandis que les surpiqûres apparentes rappellent le geste initial du patronage.',
      'Un premier acte radical, sans compromis commercial, qui impose déjà une grammaire visuelle immédiatement reconnaissable : sombre, architecturale et profondément tactile.',
    ],
  },
  {
    id: 'crash',
    publication: 'CRASH MAGAZINE',
    date: 'OCTOBRE 2026',
    title: 'Ombres portées : dans l’atelier nocturne de Studio’OG',
    excerpt:
      'Cagoules drapées, manches cloche allongées et superpositions plissées : rencontre avec un styliste qui pense le vêtement comme une armure silencieuse.',
    image: '/images/og-hooded-drape-studio',
    body: [
      'Dans les silhouettes Veiled Monolith et Hooded Drape, le visage s’efface presque entièrement sous des pans de voile et de jersey ajouré. Ce n’est pas un geste de retrait, mais une façon de rendre toute sa souveraineté au volume et à la démarche.',
      'Chez Studio’OG, les proportions s’étirent : manches prolongées de vingt centimètres, sur-jupes à plis creux superposées sur des pantalons droits, traînes asymétriques qui balaient le sol. Chaque prototype est monté à l’atelier, ajusté directement sur le corps jusqu’à trouver le point d’équilibre entre tension et fluidité.',
      'À l’heure d’une mode saturée de logos, cette radicalité silencieuse agit comme un électrochoc.',
    ],
  },
  {
    id: 'antidote',
    publication: 'ANTIDOTE',
    date: 'SEPTEMBRE 2026',
    title: 'Spectral Lace : quand la dentelle devient matière brute',
    excerpt:
      'En détournant la guipure blanche en capuche cagoule effilochée et en perforant la maille monochrome, Studio’OG sabote les codes du délicat.',
    image: '/images/og-lace-01-studio',
    body: [
      'C’est peut-être la pièce la plus obsédante de la collection Acte I. Taillée dans une dentelle guipure blanche aux ourlets laissés volontairement déchirés, la silhouette Spectral Lace transforme un textile traditionnellement associé au romantisme en carapace spectrale.',
      'Même énergie brute sur le Perforated Knit, où une maille marbrée noir et blanc constellée d’ouvertures organiques joue avec la peau et l’ombre, ou sur le prototype Raw Denim Asymmetry réduit à une unique manche diagonale.',
      'En refusant le lisse et le convenu, Studio’OG signe une garde-robe futuriste et unisexe qui intrigue autant les directeurs artistiques que les acheteurs pointus.',
    ],
  },
];

export function PressProjectsView({ onContactPress }: PressProjectsViewProps) {
  const [activeArticle, setActiveArticle] = useState<PressArticle | null>(null);
  const articleRef = useDialog<HTMLDivElement>(activeArticle !== null, () => setActiveArticle(null));

  return (
    <div style={{ paddingTop: 'clamp(92px, 12vh, 118px)', paddingBottom: 100, minHeight: '86vh' }}>
      <section style={{ padding: '0 clamp(16px, 4vw, 56px)' }}>
        {/* Header + PDF Press Kit */}
        <div
          style={{
            maxWidth: 1320,
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 24,
            paddingBottom: 42,
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          <div style={{ maxWidth: 560 }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.28em', color: 'var(--red-text)', textTransform: 'uppercase', marginBottom: 14 }}>
              Presse &amp; Projets
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(26px, 4vw, 46px)',
                fontWeight: 400,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                lineHeight: 1.08,
                marginBottom: 16,
              }}
            >
              Revue de Presse &amp; Médias
            </h1>
            <p style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.85, color: 'var(--ink-soft)' }}>
              Articles, film de campagne et dossier de presse complet (6 pages illustrées, lookbook Studio &amp; contacts) téléchargeable pour les journalistes, stylistes et acheteurs.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a
              href="/StudioOG-Dossier-de-Presse.pdf"
              download="StudioOG-Dossier-de-Presse.pdf"
              className="whisper-btn-solid"
            >
              <Download size={13} strokeWidth={1.8} />
              <span>Dossier de presse (PDF)</span>
            </a>
            <button type="button" onClick={onContactPress} className="whisper-btn">
              <span>Demande de prêt</span>
              <ArrowUpRight size={13} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Revue de Presse — 3 Articles Éditoriaux */}
        <div style={{ maxWidth: 1320, margin: '52px auto 0' }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.26em', color: 'var(--red-text)', textTransform: 'uppercase', marginBottom: 24 }}>
            Sélection Presse
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(290px, 100%), 1fr))',
              gap: 32,
            }}
          >
            {PRESS_ARTICLES.map((art) => (
              <article
                key={art.id}
                role="button"
                tabIndex={0}
                aria-label={`Lire l'article ${art.publication} : ${art.title}`}
                onClick={() => setActiveArticle(art)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveArticle(art);
                  }
                }}
                style={{
                  cursor: 'pointer',
                  borderTop: '1px solid var(--hairline)',
                  paddingTop: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.24em', color: 'var(--red-text)' }}>
                      {art.publication}
                    </span>
                    <span style={{ fontSize: 11, letterSpacing: '0.18em', color: 'var(--ink-muted)' }}>
                      {art.date}
                    </span>
                  </div>

                  <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', background: '#070709', marginBottom: 18 }}>
                    <img
                      {...photo(art.image, '(max-width: 700px) 100vw, 33vw')}
                      alt={art.title}
                      loading="lazy"
                      className="jacq-img is-studio"
                      style={{ objectPosition: 'center 24%' }}
                    />
                  </div>

                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 19,
                      fontWeight: 400,
                      letterSpacing: '0.04em',
                      lineHeight: 1.25,
                      marginBottom: 10,
                    }}
                  >
                    {art.title}
                  </h2>

                  <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.75, color: 'var(--ink-soft)' }}>
                    {art.excerpt}
                  </p>
                </div>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'var(--red-text)',
                    paddingTop: 6,
                  }}
                >
                  <span>Lire l’article</span>
                  <ArrowUpRight size={13} strokeWidth={1.8} />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Campaign Film MP4 with original soundtrack */}
        <div style={{ maxWidth: 1320, margin: '76px auto 0' }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.26em', color: 'var(--red-text)', textTransform: 'uppercase', marginBottom: 16 }}>
            Film de campagne · Acte I (38 s · Musique originale)
          </div>
          <CampaignVideo
            frames={PRESS_REEL_FRAMES}
            videoSrc="/video/studio-og-acte-1.mp4"
            videoFit="contain"
            poster="/images/og-portrait-dome-1125.webp"
            aspectRatio="16 / 9"
          />
        </div>
      </section>

      {/* Editorial Article Reader Modal */}
      {activeArticle && (
        <div
          ref={articleRef}
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
          onClick={() => setActiveArticle(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 150,
            background: 'rgba(5, 5, 5, 0.94)',
            backdropFilter: 'blur(18px)',
            overflowY: 'auto',
            padding: 'clamp(20px, 5vw, 56px) 16px',
          }}
        >
          <article
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 740,
              margin: '0 auto',
              background: '#08080a',
              border: '1px solid var(--hairline)',
              padding: 'clamp(24px, 5vw, 52px)',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Fermer l'article"
              style={{
                position: 'absolute',
                top: 22,
                right: 22,
                background: 'none',
                border: 'none',
                color: 'var(--ink-soft)',
              }}
            >
              <X size={20} strokeWidth={1.4} />
            </button>

            <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.26em', color: 'var(--red-text)' }}>
                {activeArticle.publication}
              </span>
              <span style={{ fontSize: 11, letterSpacing: '0.2em', color: 'var(--ink-muted)' }}>
                {activeArticle.date}
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(24px, 3.6vw, 36px)',
                fontWeight: 400,
                lineHeight: 1.15,
                marginBottom: 26,
              }}
            >
              {activeArticle.title}
            </h2>

            <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', background: '#050505', marginBottom: 28 }}>
              <img
                {...photo(activeArticle.image, '(max-width: 740px) 100vw, 740px')}
                alt={activeArticle.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {activeArticle.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  style={{
                    fontSize: 16,
                    fontWeight: 300,
                    lineHeight: 1.9,
                    color: idx === 0 ? 'var(--ink)' : 'var(--ink-soft)',
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
