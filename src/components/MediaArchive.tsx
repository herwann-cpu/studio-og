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
    onTelemetryChange(`ARCHIVE VISUELS & MÉDIA · ${items.length} PLANCHES · 24 FPS`);
  }, [items.length, onTelemetryChange]);

  useEffect(() => {
    if (!reelPlaying) return;
    const id = window.setInterval(() => {
      setFrame((f) => (f >= 240 ? 1 : f + 1));
    }, 120);
    return () => window.clearInterval(id);
  }, [reelPlaying]);

  const reelSlides = ['/images/look-06.jpg', '/images/look-01.jpg', '/images/look-03.jpg', '/images/look-05.jpg'];
  const currentSlide = reelSlides[Math.floor((frame / 60) % reelSlides.length)];

  return (
    <section
      style={{
        minHeight: '100vh',
        padding: '106px clamp(16px, 4vw, 48px) 96px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        {/* Header & Filter Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 18,
            marginBottom: 28,
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.26em', color: 'var(--gold-primary)', marginBottom: 8 }}>
              03 · VISUELS, DIRECTION ARTISTIQUE &amp; MÉDIA
            </div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px, 5vw, 62px)', fontWeight: 300, lineHeight: 1 }}>
              Planche <span className="text-gold-foil" style={{ fontStyle: 'italic' }}>Contact</span> &amp; Films
            </h1>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {(
              [
                { id: 'all', label: 'TOUT' },
                { id: 'editorial', label: 'ÉDITORIAL' },
                { id: 'film', label: 'MÉDIA / FILM' },
                { id: 'matiere', label: 'MATIÈRE' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className="hud-pill"
                style={{
                  padding: '8px 14px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  letterSpacing: '0.16em',
                  color: filter === f.id ? '#050505' : 'var(--gold-bright)',
                  background: filter === f.id ? 'var(--gold-primary)' : 'rgba(10,10,12,0.85)',
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Anamorphic Visual Reel Showcase */}
        <div
          className="corner-marks"
          style={{
            position: 'relative',
            border: '1px solid var(--gold-hairline-strong)',
            background: '#050506',
            marginBottom: 30,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'relative',
              height: 'clamp(240px, 38vh, 390px)',
              overflow: 'hidden',
            }}
          >
            <img
              src={currentSlide}
              alt="Studio'OG Fashion Film Reel"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 25%',
                filter: 'contrast(1.12) brightness(0.76)',
                transform: reelPlaying ? 'scale(1.04)' : 'scale(1)',
                transition: 'transform 2.4s ease, opacity 0.6s ease',
              }}
            />
            {/* Anamorphic golden vignette & light leak */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(90deg, rgba(5,5,6,0.82) 0%, transparent 35%, transparent 65%, rgba(212,175,55,0.16) 100%)',
                pointerEvents: 'none',
              }}
            />

            {/* Top Cinema Telemetry */}
            <div
              style={{
                position: 'absolute',
                top: 16,
                left: 20,
                right: 20,
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '0.18em',
                color: 'var(--gold-bright)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Film size={12} />
                REEL SCÉNOGRAPHIE · ACTE I — ANAMORPHIQUE 2.39:1
              </span>
              <span>TC 00:00:{String(Math.floor(frame / 10)).padStart(2, '0')}:{String(frame % 24).padStart(2, '0')}</span>
            </div>

            {/* Center/Bottom Title & Play Toggle */}
            <div
              style={{
                position: 'absolute',
                bottom: 20,
                left: 20,
                right: 20,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: 14,
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(26px, 3.6vw, 44px)', fontWeight: 400, lineHeight: 1.05 }}>
                  Mouvement d’Obsidienne &amp; d’Or
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)', marginTop: 4 }}>
                  DIRECTION VISUELLE · CAPTATIONS DÉFILÉ &amp; TEXTURES EN MOUVEMENT
                </div>
              </div>

              <button
                type="button"
                onClick={() => setReelPlaying((p) => !p)}
                data-cursor={reelPlaying ? 'PAUSE' : 'LIRE'}
                className="gold-outline-btn"
              >
                {reelPlaying ? <Pause size={13} /> : <Play size={13} />}
                <span>{reelPlaying ? 'PAUSE REEL' : 'LIRE LE REEL'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Contact Sheet Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: 20,
          }}
        >
          {items.map((item) => (
            <article
              key={item.id}
              onClick={() => setLightboxItem(item)}
              data-cursor="VOIR"
              className="corner-marks"
              style={{
                border: '1px solid var(--gold-hairline)',
                background: '#08080a',
                overflow: 'hidden',
                transition: 'border-color 0.3s ease',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', background: '#050506' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 20%',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 10,
                    left: 10,
                    padding: '4px 8px',
                    background: 'rgba(5,5,6,0.82)',
                    border: '1px solid var(--gold-hairline)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9,
                    letterSpacing: '0.16em',
                    color: 'var(--gold-bright)',
                  }}
                >
                  {item.typeLabel}
                </div>
                <div
                  style={{
                    position: 'absolute',
                    bottom: 10,
                    right: 10,
                    width: 28,
                    height: 28,
                    background: 'rgba(5,5,6,0.82)',
                    border: '1px solid var(--gold-hairline)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--gold-bright)',
                  }}
                >
                  <Maximize2 size={12} />
                </div>
              </div>

              <div style={{ padding: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--gold-muted)', marginBottom: 6 }}>
                  <span>{item.code}</span>
                  <span>{item.durationOrSpec}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 400, marginBottom: 6 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.6 }}>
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
            background: 'rgba(3,3,5,0.92)',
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
              maxWidth: 860,
              width: '100%',
              background: '#08080a',
              border: '1px solid var(--gold-hairline-strong)',
              padding: 20,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold-primary)' }}>
                {lightboxItem.code} · {lightboxItem.format}
              </span>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--gold-hairline)',
                  color: 'var(--gold-bright)',
                  width: 30,
                  height: 30,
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
              style={{ width: '100%', maxHeight: '64vh', objectFit: 'contain', background: '#040405' }}
            />
            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 400 }}>{lightboxItem.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{lightboxItem.caption}</p>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gold-muted)', alignSelf: 'flex-end' }}>
                {lightboxItem.credits}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
