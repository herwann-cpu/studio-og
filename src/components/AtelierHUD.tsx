import { Volume2, VolumeX, Sparkles, ArrowUpRight, Layers, Scissors, Film, Radio } from 'lucide-react';
import type { StudioSection } from '../data/studioData';

export type DarkTheme = 'brutalist' | 'underground';

interface AtelierHUDProps {
  activeSection: StudioSection;
  onSelectSection: (section: StudioSection) => void;
  theme: DarkTheme;
  onChangeTheme: (theme: DarkTheme) => void;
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
  { id: 'sons', num: '04', label: 'SONS', icon: Radio },
];

export function AtelierHUD({
  activeSection,
  onSelectSection,
  theme,
  onChangeTheme,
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
      {/* Top Row: Brand Left / Theme Switcher Center / Navigation Right */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 10,
          flexWrap: 'wrap',
        }}
      >
        {/* Top-Left Brand Mark */}
        <button
          type="button"
          onClick={() => onSelectSection('creations')}
          data-cursor="INDEX"
          className="hud-interactive hud-pill corner-marks"
          style={{
            padding: '8px 14px',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            color: 'inherit',
          }}
        >
          <div
            className="studio-title"
            style={{
              width: 32,
              height: 32,
              border: '1px solid var(--gold-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              color: theme === 'underground' ? '#040404' : 'var(--gold-bright)',
              background: theme === 'underground' ? 'var(--gold-primary)' : 'rgba(176, 149, 73, 0.08)',
            }}
          >
            OG
          </div>
          <div>
            <div
              className="studio-title"
              style={{
                fontSize: theme === 'underground' ? 22 : 16,
                lineHeight: 1,
                color: 'var(--text-ivory)',
              }}
            >
              STUDIO<span className="text-gold-accent">’OG</span>
            </div>
            <div
              className="hide-mobile"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                letterSpacing: '0.18em',
                color: 'var(--text-muted)',
                marginTop: 4,
              }}
            >
              {theme === 'brutalist' ? 'LAB // DARK BRUTALISTE' : 'ARCHIVE // DARK UNDERGROUND'}
            </div>
          </div>
        </button>

        {/* Top-Center: Live 2-Version Dark Style Switcher */}
        <div
          className="hud-interactive hud-pill"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: 3,
            gap: 3,
            borderColor: 'var(--gold-hairline-strong)',
          }}
          role="group"
          aria-label="Choisir la direction artistique"
        >
          <button
            type="button"
            onClick={() => onChangeTheme('brutalist')}
            data-cursor="V1"
            style={{
              padding: '7px 11px',
              fontFamily: 'var(--font-mono)',
              fontSize: 9.5,
              letterSpacing: '0.12em',
              fontWeight: theme === 'brutalist' ? 600 : 400,
              border: 'none',
              background: theme === 'brutalist' ? 'var(--gold-primary)' : 'transparent',
              color: theme === 'brutalist' ? '#020203' : 'var(--text-muted)',
              transition: 'all 0.2s ease',
            }}
          >
            V1 · BRUTALISTE
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('underground')}
            data-cursor="V2"
            style={{
              padding: '7px 11px',
              fontFamily: 'var(--font-mono)',
              fontSize: 9.5,
              letterSpacing: '0.12em',
              fontWeight: theme === 'underground' ? 600 : 400,
              border: 'none',
              background: theme === 'underground' ? 'var(--gold-primary)' : 'transparent',
              color: theme === 'underground' ? '#040404' : 'var(--text-muted)',
              transition: 'all 0.2s ease',
            }}
          >
            V2 · UNDERGROUND
          </button>
        </div>

        {/* Top-Right 4-Pillar Navigation */}
        <nav
          aria-label="Navigation principale Studio'OG"
          className="hud-interactive hud-pill"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 3,
            padding: 3,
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
                data-cursor={item.num}
                className={`hud-btn ${isActive ? 'active' : ''}`}
              >
                <Icon size={12} strokeWidth={1.8} />
                <span className="hide-mobile" style={{ opacity: isActive ? 0.8 : 0.45 }}>
                  {item.num}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Row: Audio + Telemetry Left / Spotlight + Contact Right */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div
          className="hud-interactive"
          style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}
        >
          <button
            type="button"
            onClick={onToggleAudio}
            data-cursor={isAudioPlaying ? 'MUTE' : 'SON'}
            className="hud-pill"
            style={{
              padding: '8px 13px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              color: isAudioPlaying ? 'var(--gold-bright)' : 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            {isAudioPlaying ? <Volume2 size={13} color="var(--gold-bright)" /> : <VolumeX size={13} />}
            <span>{isAudioPlaying ? `LIVE // ${activeTrackTitle}` : 'AUDIO OFF'}</span>
            {isAudioPlaying && (
              <span
                style={{
                  width: 6,
                  height: 6,
                  background: 'var(--gold-bright)',
                  animation: 'pulseGold 1.2s ease-in-out infinite',
                }}
              />
            )}
          </button>

          <div
            className="hud-pill hide-mobile"
            style={{
              padding: '8px 13px',
              fontFamily: 'var(--font-mono)',
              fontSize: 9.5,
              letterSpacing: '0.14em',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
            }}
          >
            {telemetryText}
          </div>
        </div>

        <div className="hud-interactive" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={onToggleSpotlight}
            data-cursor="SPOT"
            className="hud-pill hide-mobile"
            style={{
              padding: '8px 11px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: spotlightEnabled ? 'var(--gold-primary)' : 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: 9.5,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            <Sparkles size={12} />
            <span>SPOT {spotlightEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            data-cursor="CONTACT"
            className="gold-outline-btn"
            style={{ padding: '8px 14px' }}
          >
            <span>BOOK / CONTACT</span>
            <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </header>
  );
}
