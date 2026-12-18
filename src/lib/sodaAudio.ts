// Synthesized crisp soda-can audio effects using the Web Audio API (no external audio files required).

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Crisp metallic pull-tab "clack" followed by a carbonation "pssshhh" release.
 */
export function playCanCrackSound(isMuted: boolean): void {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1. Metallic tab snap/clack (two sharp resonant clicks)
  const clackFreqs = [2150, 3800];
  clackFreqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now + idx * 0.035);
    osc.frequency.exponentialRampToValueAtTime(
      freq * 0.48,
      now + idx * 0.035 + 0.045
    );

    gain.gain.setValueAtTime(0.001, now + idx * 0.035);
    gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.035 + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.035 + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.035);
    osc.stop(now + idx * 0.035 + 0.055);
  });

  // 2. Carbonation "pssshhh" burst
  const fizzStart = now + 0.045;
  const fizzDuration = 0.48;
  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, fizzDuration);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(5800, fizzStart);
  filter.frequency.exponentialRampToValueAtTime(2100, fizzStart + fizzDuration);
  filter.Q.setValueAtTime(1.1, fizzStart);

  const fizzGain = ctx.createGain();
  fizzGain.gain.setValueAtTime(0.001, fizzStart);
  fizzGain.gain.linearRampToValueAtTime(0.22, fizzStart + 0.03);
  fizzGain.gain.exponentialRampToValueAtTime(0.001, fizzStart + fizzDuration);

  noise.connect(filter);
  filter.connect(fizzGain);
  fizzGain.connect(ctx.destination);

  noise.start(fizzStart);
  noise.stop(fizzStart + fizzDuration + 0.02);
}

/**
 * Subtle, short "pssshhh-clack" for major link and dock clicks.
 */
export function playClickFizzSound(isMuted: boolean): void {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Short crisp clack
  const osc = ctx.createOscillator();
  const clackGain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(2600, now);
  osc.frequency.exponentialRampToValueAtTime(1100, now + 0.028);

  clackGain.gain.setValueAtTime(0.001, now);
  clackGain.gain.linearRampToValueAtTime(0.09, now + 0.003);
  clackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

  osc.connect(clackGain);
  clackGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.035);

  // Subtle micro-fizz
  const fizzDuration = 0.14;
  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, fizzDuration);

  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.setValueAtTime(3400, now);

  const fizzGain = ctx.createGain();
  fizzGain.gain.setValueAtTime(0.001, now + 0.01);
  fizzGain.gain.linearRampToValueAtTime(0.065, now + 0.025);
  fizzGain.gain.exponentialRampToValueAtTime(0.001, now + fizzDuration);

  noise.connect(filter);
  filter.connect(fizzGain);
  fizzGain.connect(ctx.destination);

  noise.start(now + 0.01);
  noise.stop(now + fizzDuration + 0.01);
}

/**
 * Fizzy pressurized shake burst for the Easter egg.
 */
export function playCanShakeSound(isMuted: boolean): void {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.55;
  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, duration);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1800, now);
  filter.frequency.linearRampToValueAtTime(6400, now + 0.25);
  filter.frequency.exponentialRampToValueAtTime(2600, now + duration);
  filter.Q.setValueAtTime(1.6, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.24, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + duration + 0.02);
}
