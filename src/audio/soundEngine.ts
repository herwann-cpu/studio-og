import type { SonicTrack } from '../data/studioData';

/**
 * Web Audio API generative runway soundscape engine for Studio'OG.
 * Produces real-time futuristic luxury audio with zero external asset dependencies,
 * exposing an AnalyserNode for the golden spectrum canvas visualizer.
 */
class StudioSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private activeNodes: AudioNode[] = [];
  private timers: number[] = [];
  private isPlaying = false;
  private currentTrackId: SonicTrack['id'] = 'obsidienne';

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.84;

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public getState() {
    return {
      isPlaying: this.isPlaying,
      trackId: this.currentTrackId,
    };
  }

  public stop() {
    this.timers.forEach((id) => window.clearInterval(id));
    this.timers = [];

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.12);
    }

    const nodesToClean = [...this.activeNodes];
    this.activeNodes = [];
    window.setTimeout(() => {
      nodesToClean.forEach((node) => {
        try {
          if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
            (node as OscillatorNode).stop();
          }
          node.disconnect();
        } catch {
          // ignore already stopped nodes
        }
      });
    }, 280);

    this.isPlaying = false;
  }

  public play(trackId: SonicTrack['id']) {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;

    // Clear previous oscillators/timers cleanly
    this.timers.forEach((id) => window.clearInterval(id));
    this.timers = [];
    this.activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // ignore
      }
    });
    this.activeNodes = [];

    this.currentTrackId = trackId;
    this.isPlaying = true;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.32, now + 0.9);

    if (trackId === 'obsidienne') {
      this.buildObsidienne();
    } else if (trackId === 'fil-dor') {
      this.buildFilDor();
    } else {
      this.buildEclipse();
    }
  }

  private buildObsidienne() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const out = this.masterGain;

    // Deep obsidian drone (D1 + A1 + F3 shimmer)
    const freqs = [36.71, 73.42, 110.0, 220.0];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? 'sine' : idx === 1 ? 'triangle' : 'sawtooth';
      osc.frequency.value = f;

      filter.type = 'lowpass';
      filter.frequency.value = idx < 2 ? 180 : 520;
      filter.Q.value = 3;

      gain.gain.value = idx === 0 ? 0.42 : idx === 1 ? 0.2 : 0.045;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      osc.start();
      this.activeNodes.push(osc, filter, gain);
    });

    // Runway slow industrial pulse at 92 BPM (~652ms)
    let step = 0;
    const notes = [293.66, 349.23, 440.0, 329.63, 293.66, 523.25, 440.0, 349.23];
    const timer = window.setInterval(() => {
      if (!this.ctx || !this.masterGain || !this.isPlaying) return;
      const t = this.ctx.currentTime;

      // Sub kick on beats 0, 2, 4, 6
      if (step % 2 === 0) {
        const kick = this.ctx.createOscillator();
        const kGain = this.ctx.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(110, t);
        kick.frequency.exponentialRampToValueAtTime(34, t + 0.16);
        kGain.gain.setValueAtTime(0.55, t);
        kGain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
        kick.connect(kGain);
        kGain.connect(this.masterGain);
        kick.start(t);
        kick.stop(t + 0.36);
      }

      // Metallic gold chime accent
      const chime = this.ctx.createOscillator();
      const cFilter = this.ctx.createBiquadFilter();
      const cGain = this.ctx.createGain();
      chime.type = 'triangle';
      chime.frequency.setValueAtTime(notes[step % notes.length], t);
      cFilter.type = 'bandpass';
      cFilter.frequency.setValueAtTime(1400, t);
      cGain.gain.setValueAtTime(0.08, t);
      cGain.gain.exponentialRampToValueAtTime(0.0008, t + 0.55);
      chime.connect(cFilter);
      cFilter.connect(cGain);
      cGain.connect(this.masterGain);
      chime.start(t);
      chime.stop(t + 0.6);

      step++;
    }, 652);
    this.timers.push(timer);
  }

  private buildFilDor() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const out = this.masterGain;

    // Warm golden ambient chord (A minor 9)
    const freqs = [55.0, 110.0, 164.81, 220.0, 261.63, 329.63, 493.88];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx < 2 ? 'sine' : 'triangle';
      osc.frequency.value = f + (idx % 2 === 0 ? 0.25 : -0.25);

      lfo.type = 'sine';
      lfo.frequency.value = 0.08 + idx * 0.03;
      lfoGain.gain.value = 0.035;

      gain.gain.value = idx < 2 ? 0.24 : 0.055;
      filter.type = 'lowpass';
      filter.frequency.value = 900;

      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(out);

      osc.start();
      lfo.start();
      this.activeNodes.push(osc, lfo, lfoGain, gain, filter);
    });

    // Subtle crystalline golden overtones every 2.2s
    const bellScale = [523.25, 659.25, 783.99, 987.77, 1318.51];
    const timer = window.setInterval(() => {
      if (!this.ctx || !this.masterGain || !this.isPlaying) return;
      const t = this.ctx.currentTime;
      const freq = bellScale[Math.floor(Math.random() * bellScale.length)];
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.06, t + 0.25);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 2.4);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 2.5);
    }, 2100);
    this.timers.push(timer);
  }

  private buildEclipse() {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const out = this.masterGain;

    // Dark sub foundation F#1
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.value = 46.25;
    subGain.gain.value = 0.34;
    sub.connect(subGain);
    subGain.connect(out);
    sub.start();
    this.activeNodes.push(sub, subGain);

    // 118 BPM 16th/8th futuristic runway arpeggio (~254ms)
    const arp = [185.0, 220.0, 277.18, 369.99, 329.63, 277.18, 220.0, 440.0];
    let step = 0;
    const timer = window.setInterval(() => {
      if (!this.ctx || !this.masterGain || !this.isPlaying) return;
      const t = this.ctx.currentTime;

      // Arpeggio synth
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(arp[step % arp.length], t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1900, t);
      filter.frequency.exponentialRampToValueAtTime(280, t + 0.21);
      filter.Q.value = 5;

      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.24);

      // Tight futuristic pulse kick every 2 steps
      if (step % 2 === 0) {
        const kick = this.ctx.createOscillator();
        const kGain = this.ctx.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(135, t);
        kick.frequency.exponentialRampToValueAtTime(42, t + 0.11);
        kGain.gain.setValueAtTime(0.45, t);
        kGain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        kick.connect(kGain);
        kGain.connect(this.masterGain);
        kick.start(t);
        kick.stop(t + 0.22);
      }

      step++;
    }, 254);
    this.timers.push(timer);
  }
}

export const soundEngine = new StudioSoundEngine();
