import { useEffect, useState } from 'react';
import { Film, Play, Pause, Maximize2, X } from 'lucide-react';
import { MEDIA_ARCHIVE, type MediaItem } from '../data/studioData';

interface MediaArchiveProps {
  onTelemetryChange: (text: string) => void;
}

export function MediaArchive({ onTelemetryChange }: MediaArchiveProps) {
  const [filter, setFilter] = useState<'all' | 'editorial' | 'film' | 'matiere'>('all');
  const [reelPlaying, setReelPlaying] = useState(true);
  const [frame, setFrame] = useState(1);
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);

  const items = filter === 'all' ? MEDIA_ARCHIVE : MEDIA_ARCHIVE.filter((m) => m.type === filter);

  useEffect(() => {
    onTelemetryChange(`MEDIA // ${items.length} FICHIERS // 24 FPS`);
  }, [items.length, onTelemetryChange]);

  useEffect(() => {
    if (!reelPlaying) return;
    const id = window.setInterval(() => {
      setFrame((f) => (f >= 240 ? 1 : f + 1));
    }, 120);
    return () => window.clearInterval(id);
  }, [reelPlaying]);

  const reelSlides = ['/images/og-portrait-dome.jpg', '/images/og-patchwork-01.jpg', '/images/og-veiled-01.jpg', '/images/og-night-01.jpg'];
  const currentSlide = reelSlides[Math.floor((frame / 60) % reelSlides.length)];

  return (
    <section
      style={{
        minHeight: '100vh',
        padding: '102px clamp(16px, 4vw, 44px) 92px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.24em', color: 'var(--gold-primary)', marginBottom: 8 }}>
              03 // VISUELS, FILMS &amp; ARCHIVE MÉDIA
            </div>
            <h1 className="studio-title" style={{ fontSize: 'clamp(30px, 4.4vw, 54px)', lineHeight: 0.98 }}>
              CONTACT <span className="text-gold-accent">SHEET</span>
            </h1>
          </div>

          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {(
              [
                { id: 'all', label: 'ALL' },
                { id: 'editorial', label: 'ÉDITORIAL' },
                { id: 'film', label: 'FILM / MÉDIA' },
                { id: 'matiere', label: 'MATIÈRE' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className="hud-pill"
                style={{
                  padding: '8px 13px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9.5,
                  letterSpacing: '0.14em',
                  fontWeight: filter === f.id ? 600 : 400,
                  color: filter === f.id ? '#020203' : 'var(--text-ivory)',
                  background: filter === f.id ? 'var(--gold-primary)' : 'var(--bg-surface)',
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Anamorphic Visual Reel */}
        <div
          className="corner-marks"
          style={{
            position: 'relative',
            border: 'var(--card-border-width) solid var(--border-dark)',
            background: '#020203',
            marginBottom: 26,
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'relative', height: 'clamp(220px, 36vh, 370px)', overflow: 'hidden' }}>
            <img
              src={currentSlide}
              alt="Studio'OG Visual Reel"
              className="dark-editorial-img"
              style={{
                objectPosition: 'center 25%',
                transform: reelPlaying ? 'scale(1.04)' : 'scale(1)',
                transition: 'transform 2.4s ease',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, rgba(2,2,3,0.88) 0%, rgba(2,2,3,0.25) 55%, rgba(2,2,3,0.75) 100%)',
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                position: 'absolute',
                top: 14,
                left: 18,
                right: 18,
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: 9.5,
                letterSpacing: '0.16em',
                color: 'var(--gold-bright)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Film size={12} />
                REEL 01 // ANAMORPHIC 2.39:1
              </span>
              <span>TC 00:00:{String(Math.floor(frame / 10)).padStart(2, '0')}:{String(frame % 24).padStart(2, '0')}</span>
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: 18,
                left: 18,
                right: 18,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <div>
                <div className="studio-title" style={{ fontSize: 'clamp(22px, 3.4vw, 38px)', lineHeight: 1 }}>
                  OBSIDIENNE // MOUVEMENT
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', marginTop: 5 }}>
                  DIRECTION VISUELLE · CAPTATIONS BRUTES &amp; TEXTURES
                </div>
              </div>

              <button
                type="button"
                onClick={() => setReelPlaying((p) => !p)}
                data-cursor={reelPlaying ? 'PAUSE' : 'PLAY'}
                className="gold-outline-btn"
              >
                {reelPlaying ? <Pause size={13} /> : <Play size={13} />}
                <span>{reelPlaying ? 'PAUSE' : 'PLAY REEL'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Contact Sheet Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 18 }}>
          {items.map((item) => (
            <article
              key={item.id}
              onClick={() => setLightboxItem(item)}
              data-cursor="ZOOM"
              className="dark-editorial-card corner-marks"
              style={{
                border: 'var(--card-border-width) solid var(--border-dark)',
                background: 'var(--bg-surface)',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', background: '#020203' }}>
                <img src={item.image} alt={item.title} className="dark-editorial-img" style={{ objectPosition: item.objectPosition || 'center 25%' }} />
                <div className="darkroom-vignette" />
                <div className="darkroom-tint" />
                <div
                  style={{
                    position: 'absolute',
                    top: 9,
                    left: 9,
                    padding: '4px 8px',
                    background: 'rgba(2,2,3,0.88)',
                    border: '1px solid var(--gold-hairline)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 8.5,
                    letterSpacing: '0.14em',
                    color: 'var(--gold-bright)',
                  }}
                >
                  {item.typeLabel}
                </div>
                <div
                  style={{
                    position: 'absolute',
                    bottom: 9,
                    right: 9,
                    width: 26,
                    height: 26,
                    background: 'rgba(2,2,3,0.88)',
                    border: '1px solid var(--border-dark)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-ivory)',
                  }}
                >
                  <Maximize2 size={11} />
                </div>
              </div>

              <div style={{ padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--gold-muted)', marginBottom: 6 }}>
                  <span>{item.code}</span>
                  <span>{item.durationOrSpec}</span>
                </div>
                <h3 className="studio-title" style={{ fontSize: 18, marginBottom: 6, lineHeight: 1.1 }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 190,
            background: 'rgba(2,2,3,0.94)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 18,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 840,
              width: '100%',
              background: 'var(--bg-surface)',
              border: 'var(--card-border-width) solid var(--gold-hairline-strong)',
              padding: 18,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.18em', color: 'var(--gold-primary)' }}>
                {lightboxItem.code} // {lightboxItem.format}
              </span>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--border-dark)',
                  color: 'var(--text-ivory)',
                  width: 28,
                  height: 28,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={14} />
              </button>
            </div>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              style={{ width: '100%', maxHeight: '64vh', objectFit: 'contain', background: '#020203', filter: 'var(--img-filter-hover)' }}
            />
            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h3 className="studio-title" style={{ fontSize: 22 }}>{lightboxItem.title}</h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{lightboxItem.caption}</p>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--gold-muted)', alignSelf: 'flex-end' }}>
                {lightboxItem.credits}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
