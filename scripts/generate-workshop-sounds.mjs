/**
 * Synthesizes short placeholder UI sounds (WAV PCM).
 * Run: node scripts/generate-workshop-sounds.mjs
 *
 * Netflix sting: bundled separately as public/sounds/netflix-tadum.mp3
 * (from Quick Sounds — see public/sounds/README.md). This script does not overwrite it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'public', 'sounds');

const SR = 22050;

function writeWav(filepath, samples) {
  const numChannels = 1;
  const bitsPerSample = 16;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = SR * blockAlign;
  const dataSize = samples.length * 2;
  const buf = Buffer.alloc(44 + dataSize);

  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(numChannels, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(byteRate, 28);
  buf.writeUInt16LE(blockAlign, 32);
  buf.writeUInt16LE(bitsPerSample, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);

  let o = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(s * 32767), o);
    o += 2;
  }
  fs.writeFileSync(filepath, buf);
}

function envADSR(n, i, a, d, s, r) {
  const t = i / SR;
  const dur = n / SR;
  if (t < a) return t / a;
  if (t < a + d) return 1 - (1 - s) * ((t - a) / d);
  if (t < dur - r) return s;
  if (t < dur) return s * (1 - (t - (dur - r)) / r);
  return 0;
}

function sine(i, hz) {
  return Math.sin((2 * Math.PI * hz * i) / SR);
}

function square(i, hz) {
  return sine(i, hz) >= 0 ? 0.35 : -0.35;
}

function noise() {
  return Math.random() * 2 - 1;
}

/** Slack-style double ping */
function genSlack() {
  const n = Math.floor(SR * 0.45);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const e = envADSR(n, i, 0.002, 0.08, 0.2, 0.12);
    const t = i / SR;
    const f = t < 0.12 ? 784 : 1046; // G5 / C6-ish
    const phase = t < 0.12 ? i : i - Math.floor(0.12 * SR);
    out[i] = 0.45 * sine(phase, f) * e * (t < 0.12 ? 1 : Math.exp(-(t - 0.12) * 8));
  }
  return out;
}

/** Crackle / dust */
function genVinyl() {
  const n = Math.floor(SR * 1.0);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const c = noise() * (0.08 + 0.12 * Math.sin(t * 40));
    out[i] = c * (0.4 + 0.6 * Math.exp(-t * 0.8));
  }
  return out;
}

/** Short harsh buzz */
function genError() {
  const n = Math.floor(SR * 0.28);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const e = envADSR(n, i, 0.001, 0.05, 0.7, 0.08);
    out[i] = 0.42 * square(i, 180) * e;
  }
  return out;
}

/** Noise whoosh */
function genSwoosh() {
  const n = Math.floor(SR * 0.35);
  const out = new Float32Array(n);
  let b0 = 0;
  let b1 = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const f = 800 + 2200 * (1 - t);
    const x = noise();
    const r = Math.exp((-2 * Math.PI * f) / SR);
    b0 = r * b0 + (1 - r) * x;
    const e = Math.sin(t * Math.PI);
    out[i] = 0.5 * b0 * e * e;
  }
  return out;
}

/** Pleasant success arpeggio */
function genSuccess() {
  const n = Math.floor(SR * 0.42);
  const out = new Float32Array(n);
  const notes = [523.25, 659.25, 783.99];
  const seg = Math.floor(n / 3);
  for (let i = 0; i < n; i++) {
    const ni = Math.min(2, Math.floor(i / seg));
    const phase = i - ni * seg;
    const e = envADSR(seg, phase, 0.005, 0.06, 0.5, 0.1);
    out[i] += 0.35 * sine(phase, notes[ni]) * e;
  }
  return out;
}

/** Single soft ping */
function genNotification() {
  const n = Math.floor(SR * 0.22);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const e = envADSR(n, i, 0.003, 0.04, 0.25, 0.1);
    out[i] = 0.4 * sine(i, 880) * e;
  }
  return out;
}

fs.mkdirSync(OUT, { recursive: true });

const files = [
  ['slack-notification.wav', genSlack()],
  ['vinyl-crackle.wav', genVinyl()],
  ['error-buzz.wav', genError()],
  ['swoosh.wav', genSwoosh()],
  ['success.wav', genSuccess()],
  ['notification.wav', genNotification()],
];

for (const [name, samples] of files) {
  writeWav(path.join(OUT, name), samples);
  console.log('Wrote', name, `(${(samples.length / SR).toFixed(2)}s)`);
}
