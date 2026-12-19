import { useEffect, useRef, useState } from 'react';
import { photo } from '../photo';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

export interface CampaignFrame {
  src: string;
  caption: string;
  position?: string;
  motion: 'zoom-in' | 'zoom-out' | 'pan-up' | 'pan-down';
}

interface CampaignVideoProps {
  frames: CampaignFrame[];
  videoSrc?: string;
  videoFit?: 'cover' | 'contain';
  poster?: string;
  intervalMs?: number;
  height?: string;
  aspectRatio?: string;
  showControls?: boolean;
  children?: React.ReactNode;
}

/**
 * Jacquemus-inspired full-bleed looping campaign film.
 * Supports either a native HTML5 <video> file (with Play/Pause + Mute/Unmute controls)
 * or an editorial sequence of Studio & In-Situation frames with smooth motion cuts.
 */
export function CampaignVideo({
  frames,
  videoSrc,
  videoFit = 'cover',
  poster,
  intervalMs = 3400,
  height = '100svh',
  aspectRatio,
  showControls = true,
  children,
}: CampaignVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [muted, setMuted] = useState(true);

  // Images chargées au fil du film : celle à l'écran et la suivante.
  const [seen, setSeen] = useState(1);
  useEffect(() => setSeen((s) => Math.max(s, index + 1)), [index]);

  useEffect(() => {
    if (videoSrc || !playing || frames.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % frames.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [videoSrc, playing, frames.length, intervalMs]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = muted;
    if (playing) {
      void v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [playing, muted, videoSrc]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: aspectRatio ? 'auto' : height,
        aspectRatio,
        minHeight: aspectRatio ? undefined : height === '100svh' ? 560 : 320,
        overflow: 'hidden',
        background: '#050505',
      }}
    >
      {videoSrc ? (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={poster}
          autoPlay={playing}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: videoFit,
            background: '#050505',
          }}
        />
      ) : (
        frames.map((frame, i) => {
          if (i > seen) return null;
          const isCurrent = i === index;
          return (
            <img
              key={`${frame.src}-${i}`}
              {...photo(frame.src, '100vw')}
              alt={frame.caption}
              className={`campaign-frame campaign-${frame.motion} ${isCurrent ? 'is-active' : ''} ${playing ? 'is-playing' : ''}`}
              style={{
                objectPosition: frame.position || 'center 30%',
              }}
            />
          );
        })
      )}

      {/* Cinematic obsidian gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(5,5,5,0.44) 0%, rgba(5,5,5,0.1) 38%, rgba(5,5,5,0.72) 82%, #050505 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Foreground Overlay Content */}
      {children}

      {/* Minimal Jacquemus-style bottom-right Controls (MP4 or Slideshow) */}
      {showControls && (
        <div
          style={{
            position: 'absolute',
            bottom: 'clamp(14px, 2.5vw, 24px)',
            right: 'clamp(14px, 2.5vw, 28px)',
            zIndex: 4,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          {!videoSrc && (
            <span
              className="hide-sm"
              style={{
                fontSize: 11,
                letterSpacing: '0.24em',
                color: 'rgba(243, 240, 232, 0.58)',
                textTransform: 'uppercase',
                marginRight: 4,
              }}
            >
              {frames[index]?.caption} · 0{index + 1}/0{frames.length}
            </span>
          )}

          {videoSrc && (
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Activer la musique' : 'Couper la musique'}
              style={{
                height: 36,
                padding: '0 14px',
                borderRadius: 999,
                border: `1px solid ${muted ? 'rgba(243, 240, 232, 0.32)' : 'var(--gold)'}`,
                background: 'rgba(5, 5, 5, 0.65)',
                backdropFilter: 'blur(8px)',
                color: muted ? 'var(--ink)' : 'var(--red-text)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                fontSize: 11,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
              }}
            >
              {muted ? <VolumeX size={13} strokeWidth={1.6} /> : <Volume2 size={13} strokeWidth={1.6} />}
              <span>{muted ? 'Son' : 'Muet'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Mettre en pause la vidéo' : 'Lire la vidéo'}
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              border: '1px solid rgba(243, 240, 232, 0.32)',
              background: 'rgba(5, 5, 5, 0.65)',
              backdropFilter: 'blur(8px)',
              color: 'var(--ink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {playing ? <Pause size={13} strokeWidth={1.6} /> : <Play size={13} strokeWidth={1.6} />}
          </button>
        </div>
      )}

      {/* Hairline chapter progress bar along the bottom edge */}
      {!videoSrc && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 1,
            display: 'grid',
            gridTemplateColumns: `repeat(${frames.length}, 1fr)`,
            gap: 4,
            padding: '0 clamp(16px, 4vw, 56px)',
            zIndex: 4,
          }}
        >
          {frames.map((_, i) => (
            <div
              key={i}
              style={{
                height: '100%',
                background: i === index ? 'var(--gold)' : 'rgba(243, 240, 232, 0.14)',
                transition: 'background-color 0.5s ease',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
