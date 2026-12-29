// Synthesized Web Audio sound effects with zero external audio files

let audioCtx: AudioContext | null = null;
let isMuted = false;

export function setAudioMuted(muted: boolean) {
  isMuted = muted;
}

function getCtx(): AudioContext | null {
  if (isMuted) return null;
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0,
  endFreq?: number
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const sfx = {
  step() {
    playTone(130 + Math.random() * 25, 0.045, 'triangle', 0.025, 0, 80);
  },
  talk() {
    playTone(420 + Math.random() * 90, 0.05, 'sine', 0.045, 0, 480);
  },
  click() {
    playTone(540, 0.055, 'triangle', 0.05, 0, 620);
  },
  roomEnter() {
    playTone(392, 0.14, 'sine', 0.05, 0);
    playTone(523.25, 0.18, 'sine', 0.045, 0.07);
  },
  correct() {
    playTone(523.25, 0.12, 'triangle', 0.09, 0);
    playTone(659.25, 0.12, 'triangle', 0.09, 0.07);
    playTone(783.99, 0.24, 'triangle', 0.1, 0.14);
  },
  wrong() {
    playTone(220, 0.16, 'sawtooth', 0.055, 0, 175);
    playTone(185, 0.22, 'sawtooth', 0.05, 0.11, 145);
  },
  questComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => playTone(n, 0.22, 'triangle', 0.08, i * 0.09));
  },
  chaiSip() {
    playTone(340, 0.12, 'sine', 0.06, 0, 520);
    playTone(640, 0.18, 'sine', 0.05, 0.1, 720);
  },
  levelUp() {
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((n, i) => playTone(n, 0.28, 'triangle', 0.085, i * 0.08));
  },
  sheetSent() {
    playTone(587.33, 0.14, 'sine', 0.07, 0);
    playTone(880, 0.24, 'sine', 0.08, 0.09);
  },
  hint() {
    playTone(698.46, 0.1, 'sine', 0.06, 0);
    playTone(932.33, 0.16, 'sine', 0.05, 0.07);
  },
  flip() {
    playTone(320, 0.06, 'triangle', 0.04, 0, 520);
  },
  combo() {
    const notes = [659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => playTone(n, 0.16, 'triangle', 0.07, i * 0.06));
  },
  goalComplete() {
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((n, i) => playTone(n, 0.2, 'sine', 0.075, i * 0.075));
  },
  bell() {
    // Classic heritage brass college bell chime (multi-strike harmonic shimmer)
    [0, 0.34, 0.68].forEach((offset) => {
      playTone(880, 0.42, 'sine', 0.09, offset);
      playTone(1760, 0.28, 'triangle', 0.04, offset);
      playTone(1318.5, 0.32, 'sine', 0.03, offset + 0.01);
    });
  },
  lateWarning() {
    playTone(330, 0.16, 'triangle', 0.08, 0, 290);
    playTone(260, 0.26, 'sawtooth', 0.045, 0.14, 220);
  },
  monsoonToggle() {
    playTone(220, 0.35, 'sine', 0.06, 0, 140);
    playTone(523.25, 0.22, 'triangle', 0.05, 0.1, 659.25);
  },
};
