// Shared heartbeat clock. Everything that pulses (cube now, climbing holds later) reads from here.

export class Heartbeat {
  bpm: number;
  private time = 0;
  private lastBeat = -1;
  onBeat: (() => void) | null = null;

  constructor(bpm: number) {
    this.bpm = bpm;
  }

  get period(): number {
    return 60 / this.bpm;
  }

  /** 0..1 progress through the current beat. */
  get phase(): number {
    return (this.time % this.period) / this.period;
  }

  /**
   * Pulse strength 0..1: a strong "lub" on the beat and a softer "dub" just after.
   */
  get pulse(): number {
    const t = this.phase * this.period; // seconds since beat
    const lub = Math.exp(-t * 14);
    const dt = t - 0.18;
    const dub = dt > 0 ? 0.55 * Math.exp(-dt * 16) : 0;
    return Math.min(1, lub + dub);
  }

  update(dt: number): void {
    this.time += dt;
    const beat = Math.floor(this.time / this.period);
    if (beat !== this.lastBeat) {
      this.lastBeat = beat;
      this.onBeat?.();
    }
  }
}
