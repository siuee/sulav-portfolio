/**
 * Original cinematic intro sting, synthesized in the browser.
 * A whoosh, a low hit, then a short two-note tone. It is not the Netflix sound mark.
 */

let ctx: AudioContext | null = null;
let lastStarted = 0;

function tone(context: AudioContext, dest: AudioNode, when: number, freq: number, peak: number, length: number) {
  const osc = context.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, when);
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(peak, when + 0.028);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + length);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(when);
  osc.stop(when + length + 0.05);
}

function schedule(context: AudioContext) {
  const t = context.currentTime + 0.03;
  const master = context.createGain();
  master.gain.setValueAtTime(0.85, t);
  master.connect(context.destination);

  const dur = 0.85;
  const noiseBuf = context.createBuffer(1, Math.floor(context.sampleRate * dur), context.sampleRate);
  const data = noiseBuf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = context.createBufferSource();
  noise.buffer = noiseBuf;
  const band = context.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.setValueAtTime(320, t);
  band.frequency.exponentialRampToValueAtTime(1600, t + 0.4);
  band.Q.value = 0.65;
  const noiseGain = context.createGain();
  noiseGain.gain.setValueAtTime(0.0001, t);
  noiseGain.gain.exponentialRampToValueAtTime(0.16, t + 0.3);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.72);
  noise.connect(band);
  band.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(t);
  noise.stop(t + dur);

  const thump = context.createOscillator();
  thump.type = 'sine';
  thump.frequency.setValueAtTime(150, t + 0.4);
  thump.frequency.exponentialRampToValueAtTime(40, t + 0.95);
  const thumpGain = context.createGain();
  thumpGain.gain.setValueAtTime(0.0001, t + 0.4);
  thumpGain.gain.exponentialRampToValueAtTime(0.9, t + 0.445);
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
  thump.connect(thumpGain);
  thumpGain.connect(master);
  thump.start(t + 0.4);
  thump.stop(t + 1.45);

  const click = context.createOscillator();
  click.type = 'triangle';
  click.frequency.setValueAtTime(880, t + 0.4);
  click.frequency.exponentialRampToValueAtTime(140, t + 0.52);
  const clickGain = context.createGain();
  clickGain.gain.setValueAtTime(0.0001, t + 0.4);
  clickGain.gain.exponentialRampToValueAtTime(0.18, t + 0.43);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.56);
  click.connect(clickGain);
  clickGain.connect(master);
  click.start(t + 0.4);
  click.stop(t + 0.58);

  tone(context, master, t + 0.48, 196, 0.2, 0.95);
  tone(context, master, t + 0.6, 294, 0.14, 1.05);
}

/** Play the sting. Safe to call twice in a row — the second call is ignored. */
export function playIntroSting() {
  const AudioCtx = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  if (!ctx) ctx = new AudioCtx();
  const start = () => {
    if (!ctx || ctx.state !== 'running') return;
    const now = performance.now();
    if (now - lastStarted < 900) return;
    lastStarted = now;
    schedule(ctx);
  };
  if (ctx.state === 'suspended') {
    void ctx.resume().then(start);
    return;
  }
  start();
}
