import { Volume2, VolumeX, Sparkles, ArrowUpRight, Layers, Scissors, Film, Radio } from 'lucide-react';
import type { StudioSection } from '../data/studioData';

interface AtelierHUDProps {
  activeSection: StudioSection;
  onSelectSection: (section: StudioSection) => void;
  spotlightEnabled: boolean;
  onToggleSpotlight: () => void;
  isAudioPlaying: boolean;
  activeTrackTitle: string;
  onToggleAudio: () => void;
  onOpenBooking: () => void;
  telemetryText: string;
}

const NAV_ITEMS: Array<{ id: StudioSection; num: string; label: string; icon: typeof Layers }> = [
  { id: 'creations', num: '01', label: 'CRÉATIONS', icon: Layers },
  { id: 'patrons', num: '02', label: 'PATRONS', icon: Scissors },
  { id: 'media', num: '03', label: 'VISUELS', icon: Film },
  { id: 'sons', num: '04', label: 'SONS & MANIFESTE', icon: Radio },
];

export function AtelierHUD({
  activeSection,
  onSelectSection,
  spotlightEnabled,
  onToggleSpotlight,
  isAudioPlaying,
  activeTrackTitle,
  onToggleAudio,
  onOpenBooking,
  telemetryText,
}: AtelierHUDProps) {
  return (
    <header className="hud-frame">
      {/* Top Row: Monogram Left / Mode Switcher Right */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        {/* Top-Left Brand Viewfinder */}
        <button
          type="button"
          onClick={() => onSelectSection('creations')}
          data-cursor="ACCUEIL"
          className="hud-interactive hud-pill corner-marks"
          style={{
            padding: '10px 16px',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            color: 'inherit',
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              border: '1px solid var(--gold-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-serif)',
              fontSize: 15,
              letterSpacing: '0.1em',
              color: 'var(--gold-bright)',
              background: 'rgba(212, 175, 55, 0.08)',
            }}
          >
            OG
          </div>
          <div>
            <div
              className="text-gold-foil"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 22,
                fontWeight: 500,
                letterSpacing: '0.18em',
                lineHeight: 1,
              }}
            >
              STUDIO’OG
            </div>
            <div
              className="hide-mobile"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                letterSpacing: '0.2em',
                color: 'var(--text-muted)',
                marginTop: 4,
              }}
            >
              NOIR &amp; OR · MODE FUTURISTE · PARIS
            </div>
          </div>
        </button>

        {/* Top-Right 4-Pillar Spatial Switcher */}
        <nav
          aria-label="Navigation principale Studio'OG"
          className="hud-interactive hud-pill"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: 4,
            flexWrap: 'wrap',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                data-cursor="OUVRIR"
                className={`hud-btn ${isActive ? 'active' : ''}`}
              >
                <Icon size={12} strokeWidth={1.6} />
                <span className="hide-mobile" style={{ opacity: isActive ? 0.75 : 0.5 }}>
                  {item.num}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Row: Audio + Telemetry Left / Spotlight + Private Atelier Right */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        {/* Bottom-Left: Live Sound Deck Pill + Telemetry */}
        <div
          className="hud-interactive"
          style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}
        >
          <button
            type="button"
            onClick={onToggleAudio}
            data-cursor={isAudioPlaying ? 'PAUSE' : 'SON'}
            className="hud-pill"
            style={{
              padding: '9px 14px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              color: isAudioPlaying ? 'var(--gold-bright)' : 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            {isAudioPlaying ? (
              <Volume2 size={14} color="#d4af37" />
            ) : (
              <VolumeX size={14} />
            )}
            <span>{isAudioPlaying ? `ON AIR · ${activeTrackTitle}` : 'ACTIVER LE SON'}</span>
            {isAudioPlaying && (
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 99,
                  background: 'var(--gold-bright)',
                  boxShadow: '0 0 10px var(--gold-primary)',
                  animation: 'pulseGold 1.4s ease-in-out infinite',
                }}
              />
            )}
          </button>

          <div
            className="hud-pill hide-mobile"
            style={{
              padding: '9px 14px',
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.16em',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
            }}
          >
            {telemetryText}
          </div>
        </div>

        {/* Bottom-Right: Studio Light + Atelier Privé */}
        <div className="hud-interactive" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={onToggleSpotlight}
            data-cursor="LUMIÈRE"
            className="hud-pill hide-mobile"
            title="Activer / désactiver le projecteur doré"
            style={{
              padding: '9px 12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              color: spotlightEnabled ? 'var(--gold-primary)' : 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            <Sparkles size={13} />
            <span>SPOT {spotlightEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            data-cursor="CONTACT"
            className="gold-outline-btn"
            style={{ padding: '9px 15px' }}
          >
            <span>ATELIER PRIVÉ</span>
            <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </header>
  );
}
