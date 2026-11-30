// Light-hearted, energetic procedural Web Audio engine for Questament
// Plays a cheerful acoustic-marimba style melody loop and celebration chimes without external audio files.

class QuestSoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private stepIndex = 0;

  // Cheerful C-major / pentatonic upbeat pattern (Hz)
  private readonly melodyNotes = [
    523.25, // C5
    659.25, // E5
    783.99, // G5
    659.25, // E5
    587.33, // D5
    698.46, // F5
    880.0,  // A5
    783.99, // G5
    523.25, // C5
    659.25, // E5
    783.99, // G5
    1046.5, // C6
    880.0,  // A5
    783.99, // G5
    659.25, // E5
    587.33, // D5
  ];

  private readonly bassNotes = [
    261.63, // C4
    261.63,
    349.23, // F4
    349.23,
    293.66, // D4
    293.66,
    392.0,  // G4
    392.0,
    261.63,
    261.63,
    349.23,
    349.23,
    392.0,
    392.0,
    261.63,
    196.0,  // G3
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    volume: number,
    type: OscillatorType = 'triangle',
    delaySec = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public startMusic(): boolean {
    if (this.isPlaying) return true;
    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.isPlaying = true;
    const tickMs = 270; // ~111 BPM upbeat playful bounce

    const scheduleStep = () => {
      if (!this.isPlaying) return;
      const idx = this.stepIndex % this.melodyNotes.length;
      const melody = this.melodyNotes[idx];
      const bass = this.bassNotes[idx];

      // Light marimba melody pluck
      this.playTone(melody, 0.22, 0.045, 'triangle');
      // Soft warm pulse on downbeats
      if (idx % 2 === 0) {
        this.playTone(bass, 0.34, 0.032, 'sine');
      }

      this.stepIndex += 1;
    };

    scheduleStep();
    this.timerId = window.setInterval(scheduleStep, tickMs);
    return true;
  }

  public stopMusic(): void {
    this.isPlaying = false;
    if (this.timerId !== null && typeof window !== 'undefined') {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public setMusicPlaying(enabled: boolean): boolean {
    if (enabled) {
      return this.startMusic();
    }
    this.stopMusic();
    return false;
  }

  public playCelebrationChime(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.playTone(freq, 0.28, 0.06, 'triangle', i * 0.09);
    });
  }
}

export const soundEngine = new QuestSoundEngine();
