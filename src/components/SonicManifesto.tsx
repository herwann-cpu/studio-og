import { useEffect, useRef } from 'react';
import { Play, Pause, Radio, ArrowUpRight } from 'lucide-react';
import { SONIC_TRACKS, type SonicTrack } from '../data/studioData';
import { soundEngine } from '../audio/soundEngine';

interface SonicManifestoProps {
  isAudioPlaying: boolean;
  activeTrackId: SonicTrack['id'];
  onSelectTrack: (trackId: SonicTrack['id']) => void;
  onToggleAudio: () => void;
  onOpenBooking: () => void;
  onTelemetryChange: (text: string) => void;
}

const PROCESS_STEPS = [
  { num: '01', title: 'Patronage', desc: 'Architecture du vêtement en lignes de force, volumes futuristes et géométrie de coupe.' },
  { num: '02', title: 'Matière & Or', desc: 'Dialogue radical entre noirs absolus (soie, velours, laine) et éclats d’or 24K.' },
  { num: '03', title: 'Visuels & Média', desc: 'Direction artistique cinématographique, films courts et planches éditoriales.' },
  { num: '04', title: 'Sons & Scène', desc: 'Paysages sonores originaux pensés pour accompagner chaque silhouette en mouvement.' },
];

export function SonicManifesto({
  isAudioPlaying,
  activeTrackId,
  onSelectTrack,
  onToggleAudio,
  onOpenBooking,
  onTelemetryChange,
}: SonicManifestoProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const currentTrack = SONIC_TRACKS.find((t) => t.id === activeTrackId) || SONIC_TRACKS[0];

  useEffect(() => {
    onTelemetryChange(
      `UNIVERS SONORE · ${currentTrack.code} · ${isAudioPlaying ? 'SYNTHÈSE LIVE ACTIVE' : 'PRÊT À ÉCOUTER'}`
    );
  }, [currentTrack, isAudioPlaying, onTelemetryChange]);

  // Real-time 60fps Golden Spectrum Canvas Visualizer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Subtle golden baseline
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      const analyser = soundEngine.getAnalyser();
      const barCount = 48;
      const barGap = width / barCount;

      if (analyser && isAudioPlaying) {
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);

        for (let i = 0; i < barCount; i++) {
          const val = data[i % data.length] / 255;
          const barH = Math.max(4, val * (height * 0.82));
          const x = i * barGap + barGap * 0.25;
          const y = (height - barH) / 2;

          const grad = ctx.createLinearGradient(0, y, 0, y + barH);
          grad.addColorStop(0, '#8a6d29');
          grad.addColorStop(0.5, '#fbf0c4');
          grad.addColorStop(1, '#d4af37');

          ctx.fillStyle = grad;
          ctx.fillRect(x, y, Math.max(2, barGap * 0.48), barH);
        }
      } else {
        // Idle gentle breathing golden wave
        phase += 0.03;
        for (let i = 0; i < barCount; i++) {
          const wave = Math.sin(phase + i * 0.25) * 0.5 + 0.5;
          const barH = 6 + wave * 18;
          const x = i * barGap + barGap * 0.25;
          const y = (height - barH) / 2;
          ctx.fillStyle = 'rgba(212, 175, 55, 0.35)';
          ctx.fillRect(x, y, Math.max(2, barGap * 0.42), barH);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [isAudioPlaying]);

  return (
    <section
      style={{
        minHeight: '100vh',
        padding: '106px clamp(16px, 4vw, 48px) 96px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 38 }}>
        {/* Top Block: Interactive Runway Sound Deck */}
        <div
          className="corner-marks"
          style={{
            border: '1px solid var(--gold-hairline-strong)',
            background: '#070709',
            padding: 'clamp(22px, 3.5vw, 36px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 22,
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.26em', color: 'var(--gold-primary)', marginBottom: 8 }}>
                04 · PAYSAGES SONORES &amp; BANDE-SON DÉFILÉ
              </div>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(34px, 4.6vw, 56px)', fontWeight: 300, lineHeight: 1 }}>
                Fréquences <span className="text-gold-foil" style={{ fontStyle: 'italic' }}>Studio’OG</span>
              </h1>
            </div>

            <button
              type="button"
              onClick={onToggleAudio}
              data-cursor={isAudioPlaying ? 'PAUSE' : 'ÉCOUTER'}
              className="gold-solid-btn"
            >
              {isAudioPlaying ? <Pause size={14} /> : <Play size={14} />}
              <span>{isAudioPlaying ? `PAUSE · ${currentTrack.title.toUpperCase()}` : `LANCER · ${currentTrack.title.toUpperCase()}`}</span>
            </button>
          </div>

          {/* Live Golden Canvas Visualizer */}
          <div
            style={{
              border: '1px solid var(--gold-hairline)',
              background: '#040405',
              padding: '12px 16px',
              marginBottom: 22,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--gold-muted)', marginBottom: 8 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Radio size={11} color="#d4af37" />
                SYNTHÉTISEUR TEMPS RÉEL · {currentTrack.code} — {currentTrack.title.toUpperCase()}
              </span>
              <span>
                {currentTrack.bpm} · {currentTrack.key}
              </span>
            </div>
            <canvas ref={canvasRef} width={960} height={130} style={{ width: '100%', height: 110, display: 'block' }} />
          </div>

          {/* Track Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
            {SONIC_TRACKS.map((track) => {
              const isSelected = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTrack(track.id)}
                  data-cursor="JOUER"
                  style={{
                    textAlign: 'left',
                    padding: 18,
                    background: isSelected ? 'rgba(212, 175, 55, 0.09)' : 'rgba(255, 255, 255, 0.015)',
                    border: `1px solid ${isSelected ? 'var(--gold-bright)' : 'var(--gold-hairline)'}`,
                    color: 'inherit',
                    transition: 'all 0.25s ease',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gold-primary)', marginBottom: 8 }}>
                    <span>{track.code}</span>
                    <span>{track.bpm}</span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 26, color: 'var(--text-ivory)', marginBottom: 4 }}>
                    {track.title}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gold-muted)', marginBottom: 10 }}>
                    {track.mood}
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    {track.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Block: Studio'OG Manifesto & Process */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 24,
          }}
        >
          <div
            style={{
              border: '1px solid var(--gold-hairline)',
              background: '#08080a',
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 22,
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.24em', color: 'var(--gold-primary)', marginBottom: 12 }}>
                MANIFESTE · STUDIO’OG
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 38, fontWeight: 300, lineHeight: 1.1, marginBottom: 16 }}>
                Un territoire créatif où le vêtement devient <span className="text-gold-foil" style={{ fontStyle: 'italic' }}>architecture sensible</span>.
              </h2>
              <p style={{ fontSize: 13.5, lineHeight: 1.8, color: 'var(--text-muted)' }}>
                Studio’OG est né de l’envie de dépasser le simple vestiaire. Ici, chaque silhouette commence sur la table de patronage comme un dessin d’ingénieur, se charge de matières sombres et de dorures franches, puis se prolonge par l’image et le son.
              </p>
            </div>

            <button type="button" onClick={onOpenBooking} className="gold-outline-btn" data-cursor="CONTACT">
              <span>INITIER UNE COLLABORATION AVEC STUDIO’OG</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 14,
            }}
          >
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                style={{
                  border: '1px solid var(--gold-hairline)',
                  background: '#08080a',
                  padding: 22,
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--gold-primary)', marginBottom: 12 }}>
                  {step.num} /
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 25, fontWeight: 400, marginBottom: 8 }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.65 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
