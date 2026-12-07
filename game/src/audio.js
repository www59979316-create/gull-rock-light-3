// Gull Rock Light — tiny synthesized sounds. No audio files: every effect is a
// WebAudio oscillator or a burst of filtered noise, made on the spot. The
// context is created lazily and resumed from click handlers, as browsers ask.

let ctx = null;

function ensure() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq, { at = 0, dur = 0.12, type = 'sine', gain = 0.12, slide = 0 } = {}) {
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise({ at = 0, dur = 0.15, gain = 0.1, from = 400, to = 4000 } = {}) {
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + at;
  const len = Math.max(1, Math.floor(ac.sampleRate * dur));
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 0.9;
  filter.frequency.setValueAtTime(from, t0);
  filter.frequency.exponentialRampToValueAtTime(Math.max(40, to), t0 + dur);
  const amp = ac.createGain();
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(amp).connect(ac.destination);
  src.start(t0);
}

export const sfx = {
  blip() { tone(660, { dur: 0.05, type: 'triangle', gain: 0.05 }); },
  step() { noise({ dur: 0.04, gain: 0.02, from: 300, to: 200 }); },
  unlock() { tone(320, { dur: 0.06, type: 'square', gain: 0.06 }); tone(520, { at: 0.07, dur: 0.09, type: 'square', gain: 0.06 }); },
  creak() { tone(90, { dur: 0.35, type: 'sawtooth', gain: 0.07, slide: 60 }); },
  pour() { noise({ dur: 0.5, gain: 0.06, from: 900, to: 2400 }); },
  take() { tone(520, { dur: 0.07, type: 'triangle', gain: 0.09 }); tone(780, { at: 0.06, dur: 0.1, type: 'triangle', gain: 0.09 }); },
  squawk() { tone(880, { dur: 0.16, type: 'square', gain: 0.05, slide: -420 }); tone(760, { at: 0.18, dur: 0.12, type: 'square', gain: 0.04, slide: -300 }); },
  rattle() { for (let i = 0; i < 6; i++) noise({ at: i * 0.07, dur: 0.04, gain: 0.08, from: 1800, to: 900 }); },
  spark() { noise({ dur: 0.06, gain: 0.14, from: 3000, to: 6000 }); tone(1400, { dur: 0.05, type: 'triangle', gain: 0.05 }); },
  ignite() { tone(180, { dur: 0.7, type: 'sine', gain: 0.1, slide: 320 }); tone(660, { at: 0.25, dur: 0.5, type: 'sine', gain: 0.05 }); },
  denied() { tone(160, { dur: 0.14, type: 'triangle', gain: 0.08, slide: -40 }); },
};
