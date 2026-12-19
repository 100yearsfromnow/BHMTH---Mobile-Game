// Synthesized heartbeat thump (no audio files). Audio unlocks on first touch (required by mobile browsers).

let ctx: AudioContext | null = null;

export function unlockAudio(): void {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
}

function hit(at: number, freq: number, gain: number): void {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, at);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.5, at + 0.12);
  amp.gain.setValueAtTime(0.0001, at);
  amp.gain.exponentialRampToValueAtTime(gain, at + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
  osc.connect(amp).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + 0.2);
}

/** Lub-dub. */
export function playThump(): void {
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  hit(now, 90, 0.9);
  hit(now + 0.18, 75, 0.5);
}
