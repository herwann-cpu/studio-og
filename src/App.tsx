import { useCallback, useEffect, useState } from 'react';
import { SONIC_TRACKS, type SonicTrack, type StudioSection } from './data/studioData';
import { soundEngine } from './audio/soundEngine';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { AtelierHUD, type DarkTheme } from './components/AtelierHUD';
import { RunwayStage } from './components/RunwayStage';
import { PatternLab } from './components/PatternLab';
import { MediaArchive } from './components/MediaArchive';
import { SonicManifesto } from './components/SonicManifesto';
import { AtelierModal } from './components/AtelierModal';

function getInitialTheme(): DarkTheme {
  const params = new URLSearchParams(window.location.search);
  const style = params.get('style');
  if (style === 'underground' || style === 'v2') return 'underground';
  return 'brutalist';
}

export function App() {
  const [loaded, setLoaded] = useState(false);
  const [theme, setTheme] = useState<DarkTheme>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<StudioSection>('creations');
  const [spotlightEnabled, setSpotlightEnabled] = useState(true);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState<SonicTrack['id']>('obsidienne');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPiece, setBookingPiece] = useState<string | undefined>(undefined);
  const [telemetry, setTelemetry] = useState('RUNWAY // OG-01 / 05');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const url = new URL(window.location.href);
    url.searchParams.set('style', theme);
    window.history.replaceState({}, '', url.toString());
  }, [theme]);

  const activeTrack = SONIC_TRACKS.find((t) => t.id === activeTrackId) || SONIC_TRACKS[0];

  const handleToggleAudio = useCallback(() => {
    if (isAudioPlaying) {
      soundEngine.stop();
      setIsAudioPlaying(false);
    } else {
      soundEngine.play(activeTrackId);
      setIsAudioPlaying(true);
    }
  }, [isAudioPlaying, activeTrackId]);

  const handleSelectTrack = useCallback((trackId: SonicTrack['id']) => {
    setActiveTrackId(trackId);
    soundEngine.play(trackId);
    setIsAudioPlaying(true);
  }, []);

  const handleOpenBooking = useCallback((pieceTitle?: string) => {
    setBookingPiece(pieceTitle);
    setBookingOpen(true);
  }, []);

  const handleSelectSection = useCallback((section: StudioSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div data-theme={theme} style={{ minHeight: '100vh', position: 'relative', background: 'var(--bg-obsidian)' }}>
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}

      <div className="atelier-grid-bg" />
      <div className="atelier-grain" />
      <CustomCursor spotlightEnabled={spotlightEnabled} />

      <AtelierHUD
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        theme={theme}
        onChangeTheme={setTheme}
        spotlightEnabled={spotlightEnabled}
        onToggleSpotlight={() => setSpotlightEnabled((v) => !v)}
        isAudioPlaying={isAudioPlaying}
        activeTrackTitle={activeTrack.title}
        onToggleAudio={handleToggleAudio}
        onOpenBooking={() => handleOpenBooking(undefined)}
        telemetryText={telemetry}
      />

      <main>
        {activeSection === 'creations' && (
          <RunwayStage
            theme={theme}
            onOpenBooking={handleOpenBooking}
            onGoToPatterns={() => handleSelectSection('patrons')}
            onTelemetryChange={setTelemetry}
          />
        )}

        {activeSection === 'patrons' && (
          <PatternLab onOpenBooking={handleOpenBooking} onTelemetryChange={setTelemetry} />
        )}

        {activeSection === 'media' && <MediaArchive onTelemetryChange={setTelemetry} />}

        {activeSection === 'sons' && (
          <SonicManifesto
            isAudioPlaying={isAudioPlaying}
            activeTrackId={activeTrackId}
            onSelectTrack={handleSelectTrack}
            onToggleAudio={handleToggleAudio}
            onOpenBooking={() => handleOpenBooking(undefined)}
            onTelemetryChange={setTelemetry}
          />
        )}
      </main>

      <AtelierModal
        isOpen={bookingOpen}
        preselectedPiece={bookingPiece}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

export default App;
