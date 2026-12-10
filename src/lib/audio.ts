/**
 * Lightweight sound helpers. Sounds are synthesised with the Web Audio API,
 * so no extra audio assets are needed for page-turn and chime effects.
 */
let ctx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/** Soft paper-rustle page turn. Must be called from a user gesture for the first time. */
export function playPageTurn(enabled: boolean): void {
  if (!enabled) return;
  const audio = getContext();
  if (!audio) return;

  const duration = 0.55;
  const buffer = audio.createBuffer(1, audio.sampleRate * duration, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    const t = i / data.length;
    // Noise shaped by an envelope that swells then fades, like paper sliding.
    data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) ** 2 * 0.25;
  }

  const source = audio.createBufferSource();
  source.buffer = buffer;

  const filter = audio.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 2400;
  filter.Q.value = 0.7;

  const gain = audio.createGain();
  gain.gain.value = 0.8;

  source.connect(filter).connect(gain).connect(audio.destination);
  source.start();
}

/** Short golden chime used when the tassel is pulled. */
export function playChime(enabled: boolean): void {
  if (!enabled) return;
  const audio = getContext();
  if (!audio) return;

  const notes = [880, 1320, 1760];
  notes.forEach((freq, i) => {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const start = audio.currentTime + i * 0.09;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.2);
    osc.connect(gain).connect(audio.destination);
    osc.start(start);
    osc.stop(start + 1.3);
  });
}
