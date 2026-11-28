import { Download, ArrowUpRight } from 'lucide-react';
import { CampaignVideo, type CampaignFrame } from './CampaignVideo';

interface PressProjectsViewProps {
  onContactPress: () => void;
}

const PRESS_REEL_FRAMES: CampaignFrame[] = [
  { src: '/images/og-night-01.jpg', caption: 'Nocturne · Captation', position: 'center 38%', motion: 'zoom-in' },
  { src: '/images/og-veiled-02-studio.jpg', caption: 'Veiled Monolith · Studio', position: 'center 22%', motion: 'pan-up' },
  { src: '/images/og-mesh-01-studio.jpg', caption: 'Draped Mesh · Studio', position: 'center 24%', motion: 'zoom-out' },
  { src: '/images/og-atelier-patron.jpg', caption: 'Atelier · Tracé', position: 'center 42%', motion: 'zoom-in' },
];

const PROJECTS = [
  {
    year: '2026',
    title: 'Acte I — Présentation Visuelle',
    type: 'Direction artistique & Lookbook',
    image: '/images/og-portrait-dome.jpg',
    note: 'Série photographique inaugurale explorant la géométrie organique et les silhouettes monolithiques.',
  },
  {
    year: '2026',
    title: 'Nocturne — Étude en Mouvement',
    type: 'Captation & Film court',
    image: '/images/og-night-01.jpg',
    note: 'Captation nocturne en vitesse lente traduisant la dynamique urbaine des prototypes.',
  },
];

export function PressProjectsView({ onContactPress }: PressProjectsViewProps) {
  return (
    <div style={{ paddingTop: 'clamp(92px, 12vh, 118px)', paddingBottom: 100, minHeight: '86vh' }}>
      <section style={{ padding: '0 clamp(16px, 4vw, 56px)' }}>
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
            <div style={{ fontSize: 10.5, letterSpacing: '0.28em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 14 }}>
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
              Collaborations &amp; Médias
            </h1>
            <p style={{ fontSize: 13.5, fontWeight: 300, lineHeight: 1.85, color: 'var(--ink-soft)' }}>
              Film de campagne, séries éditoriales et recherches visuelles autour d’Acte I. Le dossier de presse complet est disponible en téléchargement direct pour les journalistes, stylistes et acheteurs.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a
              href="/StudioOG-Dossier-de-Presse.pdf"
              download="StudioOG-Dossier-de-Presse.pdf"
              className="whisper-btn-solid"
            >
              <Download size={13} strokeWidth={1.6} />
              <span>Dossier de presse (PDF)</span>
            </a>
            <button type="button" onClick={onContactPress} className="whisper-btn">
              <span>Demande de prêt</span>
              <ArrowUpRight size={13} strokeWidth={1.4} />
            </button>
          </div>
        </div>

        {/* Jacquemus-inspired Editorial Campaign Video Block */}
        <div style={{ maxWidth: 1320, margin: '44px auto 0' }}>
          <div style={{ fontSize: 10, letterSpacing: '0.26em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 14 }}>
            Film de campagne · Acte I
          </div>
          <CampaignVideo frames={PRESS_REEL_FRAMES} intervalMs={2800} height="clamp(320px, 54vh, 580px)" />
        </div>

        {/* Projects Grid */}
        <div
          style={{
            maxWidth: 1320,
            margin: '56px auto 0',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 32,
          }}
        >
          {PROJECTS.map((proj) => (
            <article key={proj.title}>
              <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', background: 'var(--bg-soft)', marginBottom: 16 }}>
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  className="jacq-img"
                  style={{ objectPosition: 'center 35%' }}
                />
                <div className="jacq-vignette" />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>
                <span>{proj.type}</span>
                <span style={{ color: 'var(--ink-muted)' }}>{proj.year}</span>
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 19,
                  fontWeight: 400,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: 8,
                }}
              >
                {proj.title}
              </h2>
              <p style={{ fontSize: 13, fontWeight: 300, lineHeight: 1.75, color: 'var(--ink-soft)' }}>
                {proj.note}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
