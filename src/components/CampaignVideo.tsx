import { useEffect, useState } from 'react';
import { photo } from '../photo';
import { Pause, Play } from 'lucide-react';

export interface CampaignFrame {
  src: string;
  caption: string;
  position?: string;
  motion: 'zoom-in' | 'zoom-out' | 'pan-up' | 'pan-down';
}

interface CampaignVideoProps {
  frames: CampaignFrame[];
  videoSrc?: string; // Ready for a real .mp4/.webm drop-in anytime
  intervalMs?: number;
  height?: string;
  showControls?: boolean;
  children?: React.ReactNode;
}

/**
 * Jacquemus-inspired silent full-bleed looping campaign film.
 * Supports either a native HTML5 <video> file (when videoSrc is provided)
 * or an editorial rhythm sequence of Studio & In-Situation frames with smooth motion cuts.
 */
export function CampaignVideo({
  frames,
  videoSrc,
  intervalMs = 3400,
  height = '100svh',
  showControls = true,
  children,
}: CampaignVideoProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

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

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height,
        minHeight: height === '100svh' ? 560 : 320,
        overflow: 'hidden',
        background: '#050505',
      }}
    >
      {videoSrc ? (
        <video
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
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

      {/* Minimal Jacquemus-style bottom-right Play/Pause + hairline chapter indicator */}
      {showControls && !videoSrc && (
        <div
          style={{
            position: 'absolute',
            bottom: 'clamp(16px, 3vw, 28px)',
            right: 'clamp(16px, 3vw, 36px)',
            zIndex: 4,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <span
            className="hide-sm"
            style={{
              fontSize: 11,
              letterSpacing: '0.24em',
              color: 'rgba(243, 240, 232, 0.52)',
              textTransform: 'uppercase',
            }}
          >
            {frames[index]?.caption} · 0{index + 1}/0{frames.length}
          </span>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Mettre en pause la vidéo' : 'Lire la vidéo'}
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              border: '1px solid rgba(243, 240, 232, 0.28)',
              background: 'rgba(5, 5, 5, 0.45)',
              backdropFilter: 'blur(8px)',
              color: 'var(--ink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {playing ? <Pause size={12} strokeWidth={1.6} /> : <Play size={12} strokeWidth={1.6} />}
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
