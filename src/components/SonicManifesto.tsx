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
  { num: '01', title: 'PATRONAGE', desc: 'Lignes de force, volumes futuristes et géométrie de coupe radicale.' },
  { num: '02', title: 'NOIR & OR', desc: 'Matières sombres absorbantes tranchées par un or brut et chirurgical.' },
  { num: '03', title: 'VISUELS', desc: 'Direction artistique dark, captations 2.39:1 et planches d’archive.' },
  { num: '04', title: 'SONS', desc: 'Paysages sonores industriels et nappes synthétiques pensées pour le podium.' },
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
    onTelemetryChange(`AUDIO // ${currentTrack.code} // ${isAudioPlaying ? 'LIVE SYNTH' : 'STANDBY'}`);
  }, [currentTrack, isAudioPlaying, onTelemetryChange]);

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

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      const analyser = soundEngine.getAnalyser();
      const barCount = 56;
      const barGap = width / barCount;

      if (analyser && isAudioPlaying) {
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);

        for (let i = 0; i < barCount; i++) {
          const val = data[i % data.length] / 255;
          const barH = Math.max(3, val * (height * 0.85));
          const x = i * barGap + barGap * 0.25;
          const y = (height - barH) / 2;

          ctx.fillStyle = val > 0.55 ? '#e0b93b' : '#9c823c';
          ctx.fillRect(x, y, Math.max(2, barGap * 0.45), barH);
        }
      } else {
        phase += 0.035;
        for (let i = 0; i < barCount; i++) {
          const wave = Math.sin(phase + i * 0.28) * 0.5 + 0.5;
          const barH = 4 + wave * 16;
          const x = i * barGap + barGap * 0.25;
          const y = (height - barH) / 2;
          ctx.fillStyle = 'rgba(176, 149, 73, 0.35)';
          ctx.fillRect(x, y, Math.max(2, barGap * 0.4), barH);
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
        padding: '102px clamp(16px, 4vw, 44px) 92px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* Live Runway Sound Deck */}
        <div
          className="corner-marks"
          style={{
            border: 'var(--card-border-width) solid var(--border-dark)',
            background: 'var(--bg-surface)',
            padding: 'clamp(20px, 3vw, 32px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 14,
              marginBottom: 20,
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.24em', color: 'var(--gold-primary)', marginBottom: 8 }}>
                04 // SON &amp; FRÉQUENCES DÉFILÉ
              </div>
              <h1 className="studio-title" style={{ fontSize: 'clamp(28px, 4.2vw, 50px)', lineHeight: 0.98 }}>
                SONIC <span className="text-gold-accent">DECK</span>
              </h1>
            </div>

            <button
              type="button"
              onClick={onToggleAudio}
              data-cursor={isAudioPlaying ? 'STOP' : 'PLAY'}
              className="gold-solid-btn"
            >
              {isAudioPlaying ? <Pause size={14} /> : <Play size={14} />}
              <span>{isAudioPlaying ? `STOP // ${currentTrack.title.toUpperCase()}` : `PLAY // ${currentTrack.title.toUpperCase()}`}</span>
            </button>
          </div>

          <div
            style={{
              border: '1px solid var(--border-dark)',
              background: '#020203',
              padding: '10px 14px',
              marginBottom: 18,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)', marginBottom: 6 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Radio size={11} color="var(--gold-primary)" />
                WEB AUDIO SYNTH // {currentTrack.code} — {currentTrack.title.toUpperCase()}
              </span>
              <span>{currentTrack.bpm} // {currentTrack.key}</span>
            </div>
            <canvas ref={canvasRef} width={960} height={120} style={{ width: '100%', height: 100, display: 'block' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 12 }}>
            {SONIC_TRACKS.map((track) => {
              const isSelected = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTrack(track.id)}
                  data-cursor="PLAY"
                  style={{
                    textAlign: 'left',
                    padding: 16,
                    background: isSelected ? 'rgba(176, 149, 73, 0.1)' : '#030305',
                    border: `1px solid ${isSelected ? 'var(--gold-bright)' : 'var(--border-dark)'}`,
                    color: 'inherit',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--gold-primary)', marginBottom: 6 }}>
                    <span>{track.code}</span>
                    <span>{track.bpm}</span>
                  </div>
                  <div className="studio-title" style={{ fontSize: 20, color: 'var(--text-ivory)', marginBottom: 4 }}>
                    {track.title}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--gold-muted)', marginBottom: 8 }}>
                    {track.mood}
                  </div>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)', lineHeight: 1.55 }}>
                    {track.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Manifesto + Process */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18 }}>
          <div
            style={{
              border: 'var(--card-border-width) solid var(--border-dark)',
              background: 'var(--bg-surface)',
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 20,
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.2em', color: 'var(--gold-primary)', marginBottom: 10 }}>
                MANIFESTE // STUDIO’OG
              </div>
              <h2 className="studio-title" style={{ fontSize: 'clamp(22px, 3vw, 32px)', lineHeight: 1.06, marginBottom: 14 }}>
                LE VÊTEMENT COMME <span className="text-gold-accent">ARCHITECTURE DARK</span>.
              </h2>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.75, color: 'var(--text-muted)' }}>
                Studio’OG explore une mode futuriste brute : patrons géométriques, matières sombres, détails d’or froid, visuels cinématographiques et identité sonore.
              </p>
            </div>

            <button type="button" onClick={onOpenBooking} className="gold-outline-btn" data-cursor="BOOK">
              <span>COLLABORER AVEC STUDIO’OG</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                style={{
                  border: 'var(--card-border-width) solid var(--border-dark)',
                  background: 'var(--bg-surface)',
                  padding: 20,
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gold-primary)', marginBottom: 10 }}>
                  [{step.num}]
                </div>
                <h3 className="studio-title" style={{ fontSize: 17, marginBottom: 8 }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)', lineHeight: 1.6 }}>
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
