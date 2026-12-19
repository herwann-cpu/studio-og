import { photo } from '../photo';
import { PatternGallery } from './PatternGallery';

interface AtelierViewProps {
  onInquire: (subject: string) => void;
}

export function AtelierView({ onInquire }: AtelierViewProps) {
  return (
    <div style={{ paddingTop: 112 }}>
      {/* Editorial Intro + Coulisses Photos */}
      <section style={{ padding: '0 clamp(20px, 4vw, 56px) 96px' }}>
        <div
          style={{
            maxWidth: 1320,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
            gap: 'clamp(36px, 6vw, 96px)',
            alignItems: 'center',
          }}
        >
          <div style={{ maxWidth: 500 }}>
            <div style={{ fontSize: 11.5, letterSpacing: '0.28em', color: 'var(--red-text)', textTransform: 'uppercase', marginBottom: 14 }}>
              L’Atelier · À propos
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(24px, 4vw, 46px)',
                fontWeight: 400,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                lineHeight: 1.1,
                marginBottom: 24,
              }}
            >
              Du tracé au volume
            </h1>

            <p style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.9, color: 'var(--ink-soft)', marginBottom: 18 }}>
              Studio’OG est un atelier indépendant consacré à une mode futuriste et brute. Chaque silhouette commence sur le papier patron, dessinée à la règle japonaise avant d’être coupée et assemblée à la main.
            </p>
            <p style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.9, color: 'var(--ink-soft)' }}>
              Le travail privilégie les matières sombres, les assemblages anatomiques à bords francs, les contrastes de textures (cuir, feutre de laine, maille effilochée, dentelle ajourée) et une construction où la ligne du patron reste lisible.
            </p>

            {/* Parcours & Repères */}
            <div
              style={{
                marginTop: 38,
                paddingTop: 26,
                borderTop: '1px solid var(--hairline)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 20,
                fontSize: 13,
                fontWeight: 300,
              }}
            >
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.22em', color: 'var(--red-text)', textTransform: 'uppercase', marginBottom: 6 }}>
                  Savoir-faire
                </div>
                <div style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
                  Patronage à plat &amp; moulage, prototypage complet en atelier, recherche textile.
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.22em', color: 'var(--red-text)', textTransform: 'uppercase', marginBottom: 6 }}>
                  Direction
                </div>
                <div style={{ color: 'var(--ink-soft)', lineHeight: 1.7 }}>
                  Pièces uniques, petites séries, prêts éditoriaux, direction visuelle &amp; sonore.
                </div>
              </div>
            </div>
          </div>

          {/* Coulisses: Patronage, Coupe, Machine & Essayage */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <figure>
              <div style={{ position: 'relative', aspectRatio: '3 / 4', overflow: 'hidden', background: 'var(--bg-soft)' }}>
                <img
                  {...photo('/images/og-atelier-patron', '(max-width: 760px) 50vw, 25vw')}
                  alt="Tracé de patron à l'atelier Studio'OG"
                  loading="lazy"
                  className="jacq-img"
                  style={{ objectPosition: 'center 40%' }}
                />
                <div className="jacq-vignette" />
              </div>
              <figcaption style={{ fontSize: 11, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase', marginTop: 10 }}>
                Tracé sur papier patron
              </figcaption>
            </figure>

            <figure style={{ transform: 'translateY(28px)' }}>
              <div style={{ position: 'relative', aspectRatio: '3 / 4', overflow: 'hidden', background: 'var(--bg-soft)' }}>
                <img
                  {...photo('/images/og-atelier-coupe', '(max-width: 760px) 50vw, 25vw')}
                  alt="Découpe et mesure du patron sur tissu"
                  loading="lazy"
                  className="jacq-img"
                  style={{ objectPosition: 'center 35%' }}
                />
                <div className="jacq-vignette" />
              </div>
              <figcaption style={{ fontSize: 11, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase', marginTop: 10 }}>
                Coupe sur matière
              </figcaption>
            </figure>

            <figure>
              <div style={{ position: 'relative', aspectRatio: '3 / 4', overflow: 'hidden', background: 'var(--bg-soft)' }}>
                <img
                  {...photo('/images/og-atelier-machine', '(max-width: 760px) 50vw, 25vw')}
                  alt="Montage d'un prototype en atelier"
                  loading="lazy"
                  className="jacq-img"
                  style={{ objectPosition: 'center 45%' }}
                />
                <div className="jacq-vignette" />
              </div>
              <figcaption style={{ fontSize: 11, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase', marginTop: 10 }}>
                Assemblage prototype
              </figcaption>
            </figure>

            <figure style={{ transform: 'translateY(28px)' }}>
              <div style={{ position: 'relative', aspectRatio: '3 / 4', overflow: 'hidden', background: 'var(--bg-soft)' }}>
                <img
                  {...photo('/images/og-atelier-fitting', '(max-width: 760px) 50vw, 25vw')}
                  alt="Essayage et ajustement en atelier"
                  loading="lazy"
                  className="jacq-img"
                  style={{ objectPosition: 'center 40%' }}
                />
                <div className="jacq-vignette" />
              </div>
              <figcaption style={{ fontSize: 11, letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase', marginTop: 10 }}>
                Essayage &amp; finitions
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Interactive Minimalist Pattern Table inside L'Atelier */}
      <PatternGallery onInquire={onInquire} />
    </div>
  );
}
