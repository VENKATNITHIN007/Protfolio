"use client";

/**
 * Web Audio API synthesizer for tasteful, interactive micro-audio.
 * Features formant-filtered cute character voices and tactile UI feedback.
 * Zero external audio files, zero network delay, fully accessible with mute switch.
 */

class SoundController {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private listeners: Set<() => void> = new Set();

  constructor() {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("portfolio_sound_muted");
        this.muted = stored === "true";
      } catch {
        this.muted = false;
      }
    }
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      localStorage.setItem("portfolio_sound_muted", String(this.muted));
    } catch {}
    this.listeners.forEach((l) => l());
    return this.muted;
  }

  // Cute, playful synthesized mascot voice (formant-filtered happy squeak / chirp)
  public playCuteVoice(variation: number = 0) {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Pitch variations for lively responses
    const pitches = [
      { start: 380, end: 720, duration: 0.16 },
      { start: 440, end: 880, duration: 0.14 },
      { start: 520, end: 940, duration: 0.18 },
    ];
    const p = pitches[variation % pitches.length];

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Formant filter (makes sound voice-like / cute animal vocal)
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1200, now);
    filter.Q.setValueAtTime(2.5, now);

    osc.type = "triangle";
    osc.frequency.setValueAtTime(p.start, now);
    osc.frequency.exponentialRampToValueAtTime(p.end, now + p.duration);

    // Warm envelope
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + p.duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + p.duration + 0.02);

    // Optional second harmonic bounce for charm
    setTimeout(() => {
      if (this.muted) return;
      const ctx2 = this.getContext();
      if (!ctx2) return;
      const t = ctx2.currentTime;
      const osc2 = ctx2.createOscillator();
      const gain2 = ctx2.createGain();

      osc2.type = "sine";
      osc2.frequency.setValueAtTime(p.end * 1.1, t);
      osc2.frequency.exponentialRampToValueAtTime(p.end * 1.3, t + 0.08);

      gain2.gain.setValueAtTime(0.04, t);
      gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

      osc2.connect(gain2);
      gain2.connect(ctx2.destination);

      osc2.start(t);
      osc2.stop(t + 0.09);
    }, 70);
  }

  // Playful comedy monkey vocalization ("Ooh-ooh-aah-aah!" comedic formant pitch shifts)
  public playComedyMonkeyVoice() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const tones = [
      [360, 520, 0.09],
      [420, 680, 0.08],
      [560, 920, 0.12],
      [720, 1100, 0.15],
    ];

    tones.forEach(([startF, endF, dur], idx) => {
      const delay = idx * 0.085;
      const t = now + delay;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(800 + idx * 200, t);
      filter.Q.setValueAtTime(3.0, t);

      osc.type = idx % 2 === 0 ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(startF, t);
      osc.frequency.exponentialRampToValueAtTime(endF, t + dur);

      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + dur + 0.01);
    });
  }

  // Linux / tactile mechanical switch click for theme toggle
  public playLinuxSwitch(isDark: boolean = true) {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // First transient: mechanical impulse
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    const startFreq = isDark ? 220 : 380;
    const endFreq = isDark ? 90 : 180;
    osc1.frequency.setValueAtTime(startFreq, now);
    osc1.frequency.exponentialRampToValueAtTime(endFreq, now + 0.04);
    gain1.gain.setValueAtTime(0.08, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.045);

    // Second transient: crisp metal latch contact (18ms after)
    setTimeout(() => {
      if (this.muted) return;
      const ctx2 = this.getContext();
      if (!ctx2) return;
      const t = ctx2.currentTime;
      const osc2 = ctx2.createOscillator();
      const gain2 = ctx2.createGain();
      const filter = ctx2.createBiquadFilter();

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(isDark ? 1600 : 2200, t);
      filter.Q.setValueAtTime(4.0, t);

      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(isDark ? 1200 : 1800, t);
      osc2.frequency.exponentialRampToValueAtTime(300, t + 0.03);

      gain2.gain.setValueAtTime(0.06, t);
      gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.03);

      osc2.connect(filter);
      filter.connect(gain2);
      gain2.connect(ctx2.destination);

      osc2.start(t);
      osc2.stop(t + 0.035);
    }, 18);
  }

  // Cheerful pop for theme switch
  public playPop() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.11);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  // Soft tactile tick for blog row hover and link clicks
  public playClick() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.035);

    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.04);
  }

  // Gentle celebration chime
  public playChime() {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime + idx * 0.06;

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    });
  }
}

export const sound = new SoundController();
