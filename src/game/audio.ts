// Synthesized Web Audio sound effects, monsoon rain ambience & room-scoped lecture speech

let audioCtx: AudioContext | null = null;
let isMuted = false;

// Rain ambience Web Audio nodes
let rainGain: GainNode | null = null;
let rainSource: AudioBufferSourceNode | null = null;
let rainTargetGain = 0;

// Speech synthesis tracking for strict room-only lecture audio
let currentSpeechTag = '';
let speechListeners: Array<(tag: string) => void> = [];

function notifySpeechListeners() {
  for (const fn of speechListeners) fn(currentSpeechTag);
}

export function subscribeSpeechState(cb: (tag: string) => void): () => void {
  speechListeners.push(cb);
  cb(currentSpeechTag);
  return () => {
    speechListeners = speechListeners.filter((fn) => fn !== cb);
  };
}

export function setAudioMuted(muted: boolean) {
  isMuted = muted;
  if (rainGain && audioCtx) {
    rainGain.gain.setTargetAtTime(muted ? 0 : rainTargetGain, audioCtx.currentTime, 0.15);
  }
  if (muted) {
    stopLectureSpeech();
  }
}

function getCtx(): AudioContext | null {
  if (isMuted) return null;
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

export function setRainAmbience(level: 'off' | 'indoor' | 'outdoor') {
  rainTargetGain = level === 'outdoor' ? 0.065 : level === 'indoor' ? 0.018 : 0;
  if (typeof window === 'undefined') return;
  if (rainTargetGain === 0 && !rainGain) return;
  const ctx = getCtx();
  if (!ctx) return;

  if (!rainSource) {
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Soft pink-ish filtered rain texture
      data[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = data[i];
      data[i] *= 2.4;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1150;
    filter.Q.value = 0.55;

    const gain = ctx.createGain();
    gain.gain.value = 0.0001;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();

    rainSource = source;
    rainGain = gain;
  }

  if (rainGain) {
    rainGain.gain.setTargetAtTime(isMuted ? 0 : rainTargetGain, ctx.currentTime, 0.35);
  }
}

export function speakLecture(text: string, tag = 'lecture', lang: 'bn' | 'en' = 'bn'): boolean {
  if (isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      lang === 'bn'
        ? voices.find((v) => v.lang.toLowerCase().startsWith('bn')) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('en-in')) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('en'))
        : voices.find((v) => v.lang.toLowerCase().startsWith('en-in')) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('en'));

    if (preferred) {
      utter.voice = preferred;
      utter.lang = preferred.lang;
    } else {
      utter.lang = lang === 'bn' ? 'bn-IN' : 'en-IN';
    }
    utter.rate = lang === 'bn' ? 0.94 : 0.97;
    utter.pitch = 1.0;

    currentSpeechTag = tag;
    notifySpeechListeners();

    utter.onend = () => {
      if (currentSpeechTag === tag) {
        currentSpeechTag = '';
        notifySpeechListeners();
      }
    };
    utter.onerror = () => {
      if (currentSpeechTag === tag) {
        currentSpeechTag = '';
        notifySpeechListeners();
      }
    };

    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    currentSpeechTag = '';
    notifySpeechListeners();
    return false;
  }
}

export function stopLectureSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser synthesis errors
    }
  }
  if (currentSpeechTag !== '') {
    currentSpeechTag = '';
    notifySpeechListeners();
  }
}

export function getActiveSpeechTag(): string {
  return currentSpeechTag;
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
