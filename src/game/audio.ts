export type VoiceGender = 'male' | 'female';

// Synthesized Web Audio sound effects, monsoon rain ambience, gentle Vande Mataram & soft gender-aware speech

let audioCtx: AudioContext | null = null;
let isMuted = false;

// Rain ambience Web Audio nodes
let rainGain: GainNode | null = null;
let rainSource: AudioBufferSourceNode | null = null;
let rainTargetGain = 0;

// Speech synthesis tracking for strict room-only lecture audio
let currentSpeechTag = '';
let speechListeners: Array<(tag: string) => void> = [];
let cachedVoices: SpeechSynthesisVoice[] = [];

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const refreshVoices = () => {
    try {
      cachedVoices = window.speechSynthesis.getVoices();
    } catch {
      cachedVoices = [];
    }
  };
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

// Vande Mataram instrumental state (soft bansuri/harmonium synth)
let vmPlaying = false;
let vmTimerId: number | null = null;
let vmMasterGain: GainNode | null = null;
let vmListeners: Array<(playing: boolean) => void> = [];

function notifySpeechListeners() {
  for (const fn of speechListeners) fn(currentSpeechTag);
}

function notifyVmListeners() {
  for (const fn of vmListeners) fn(vmPlaying);
}

export function subscribeSpeechState(cb: (tag: string) => void): () => void {
  speechListeners.push(cb);
  cb(currentSpeechTag);
  return () => {
    speechListeners = speechListeners.filter((fn) => fn !== cb);
  };
}

export function subscribeVandeMataramState(cb: (playing: boolean) => void): () => void {
  vmListeners.push(cb);
  cb(vmPlaying);
  return () => {
    vmListeners = vmListeners.filter((fn) => fn !== cb);
  };
}

export function isVandeMataramPlaying(): boolean {
  return vmPlaying;
}

export function setAudioMuted(muted: boolean) {
  isMuted = muted;
  if (rainGain && audioCtx) {
    rainGain.gain.setTargetAtTime(muted ? 0 : rainTargetGain, audioCtx.currentTime, 0.18);
  }
  if (muted) {
    stopLectureSpeech();
    stopVandeMataram();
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
  // Softened rain ambience so speech and music stay gentle and clear
  rainTargetGain = level === 'outdoor' ? 0.042 : level === 'indoor' ? 0.013 : 0;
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
      data[i] = (lastOut + 0.036 * white) / 1.036;
      lastOut = data[i];
      data[i] *= 2.1;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 950;
    filter.Q.value = 0.48;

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
    rainGain.gain.setTargetAtTime(isMuted ? 0 : rainTargetGain, ctx.currentTime, 0.4);
  }
}

// Replace abrupt punctuation so TTS breathes smoothly and sounds mellow ("molayem")
function cleanTextForSoftSpeech(raw: string): string {
  return raw
    .replace(/[·•|→]/g, ', ')
    .replace(/[—–]/g, ', ')
    .replace(/[:;]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

const FEMALE_VOICE_HINTS = [
  'tanishaa',
  'kalpana',
  'heera',
  'neerja',
  'veena',
  'lekha',
  'swara',
  'nirmala',
  'priya',
  'ananya',
  'zira',
  'samantha',
  'aria',
  'jenny',
  'sonia',
  'natasha',
  'moira',
  'tessa',
  'karen',
  'female',
  'woman',
  'girl',
];

const MALE_VOICE_HINTS = [
  'bashkar',
  'prabhat',
  'rishi',
  'madhur',
  'hemant',
  'ravi',
  'arjun',
  'david',
  'mark',
  'george',
  'daniel',
  'guy',
  'ryan',
  'alex',
  'oliver',
  'thomas',
  'male',
  'man',
  'boy',
];

const SOFT_QUALITY_HINTS = [
  'google',
  'natural',
  'neural',
  'online',
  'premium',
  'enhanced',
  'microsoft',
];

function pickSoftVoice(
  voices: SpeechSynthesisVoice[],
  lang: 'bn' | 'en',
  gender: VoiceGender
): { voice?: SpeechSynthesisVoice; matchedGender: boolean } {
  if (!voices.length) return { matchedGender: false };

  const targetHints = gender === 'female' ? FEMALE_VOICE_HINTS : MALE_VOICE_HINTS;
  const oppositeHints = gender === 'female' ? MALE_VOICE_HINTS : FEMALE_VOICE_HINTS;

  let best: SpeechSynthesisVoice | undefined;
  let bestScore = -999;
  let bestMatchedGender = false;

  for (const v of voices) {
    const vLang = v.lang.toLowerCase();
    const vName = v.name.toLowerCase();
    let score = 0;

    // Language affinity (strongly prefer authentic Bengali voices)
    if (lang === 'bn') {
      if (vLang === 'bn-in' || vLang === 'bn-bd' || vLang.startsWith('bn')) score += 120;
      else if (vLang.startsWith('hi-in')) score += 28;
      else if (vLang.startsWith('en-in')) score += 24;
      else if (vLang.startsWith('en')) score += 8;
      else continue;
    } else {
      if (vLang.startsWith('en-in')) score += 55;
      else if (vLang.startsWith('en-gb')) score += 40;
      else if (vLang.startsWith('en')) score += 30;
      else continue;
    }

    // Quality/naturalness bonus
    if (SOFT_QUALITY_HINTS.some((h) => vName.includes(h))) score += 14;

    // Gender match bonus / mismatch penalty
    const matchesTarget = targetHints.some((h) => vName.includes(h));
    const matchesOpposite = oppositeHints.some((h) => vName.includes(h));
    if (matchesTarget) score += 45;
    if (matchesOpposite) score -= 38;

    if (score > bestScore) {
      bestScore = score;
      best = v;
      bestMatchedGender = matchesTarget;
    }
  }

  return { voice: best, matchedGender: bestMatchedGender };
}

export function getNpcVoiceGender(npcIdOrName: string): VoiceGender {
  const key = npcIdOrName.toLowerCase();
  if (
    key.includes('moumita') ||
    key.includes('sonali') ||
    key.includes('bandana') ||
    key.includes('chai_dada') ||
    key.includes('kabita') ||
    key.includes('asha_didi') ||
    key.includes('tania') ||
    key.includes('mousumi') ||
    key.includes('sampa') ||
    key.includes('madhumita') ||
    key.includes('aparna') ||
    key.includes('ms_banerjee') ||
    key.includes('mrs.') ||
    key.includes('ms.') ||
    key.includes('didi')
  ) {
    return 'female';
  }
  return 'male';
}

export function speakLecture(
  text: string,
  tag = 'lecture',
  _lang: 'bn' | 'en' = 'bn',
  gender: VoiceGender = 'female',
  onEnd?: () => void
): boolean {
  if (isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const cleaned = cleanTextForSoftSpeech(text);
    const utter = new SpeechSynthesisUtterance(cleaned);
    const liveVoices = window.speechSynthesis.getVoices();
    const voices = liveVoices.length > 0 ? liveVoices : cachedVoices;
    if (liveVoices.length > 0) cachedVoices = liveVoices;

    // Force Bengali voice across the entire game as requested
    const { voice, matchedGender } = pickSoftVoice(voices, 'bn', gender);

    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = 'bn-IN';
    }

    // Gentle, mellow ("molayem") Bengali pacing, pitch & volume
    utter.rate = 0.85;
    utter.volume = 0.74;
    if (gender === 'male') {
      utter.pitch = matchedGender ? 0.93 : 0.83;
    } else {
      utter.pitch = matchedGender ? 1.03 : 1.12;
    }

    currentSpeechTag = tag;
    notifySpeechListeners();

    utter.onend = () => {
      if (currentSpeechTag === tag) {
        currentSpeechTag = '';
        notifySpeechListeners();
      }
      if (onEnd) onEnd();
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

// ---------------- SOFT VANDE MATARAM INSTRUMENTAL (Raag Desh Bansuri/Harmonium) ----------------
// Frequencies around D4 (Sa = 293.66 Hz) for a warm, nostalgic, gentle timbre
const VM_NOTES: Array<{ f: number; d: number; g?: number }> = [
  // Van-de Ma-ta-ram
  { f: 293.66, d: 0.72, g: 1.0 }, // Sa
  { f: 329.63, d: 0.75, g: 1.0 }, // Re
  { f: 392.0, d: 0.62, g: 1.0 },  // Ma
  { f: 440.0, d: 0.65, g: 1.0 },  // Pa
  { f: 392.0, d: 0.55, g: 0.9 },  // Ma
  { f: 440.0, d: 1.25, g: 1.0 },  // Pa (hold)
  { f: 0, d: 0.25 },
  // Van-de Ma-ta-ram (higher phrase)
  { f: 392.0, d: 0.68, g: 1.0 },  // Ma
  { f: 440.0, d: 0.68, g: 1.0 },  // Pa
  { f: 523.25, d: 0.62, g: 1.0 }, // Ni (komal)
  { f: 587.33, d: 0.78, g: 1.0 }, // Sa'
  { f: 523.25, d: 0.55, g: 0.9 }, // Ni
  { f: 493.88, d: 0.55, g: 0.85 },// Dha
  { f: 440.0, d: 1.2, g: 1.0 },   // Pa (hold)
  { f: 0, d: 0.35 },
  // Su-ja-lam Su-pha-lam
  { f: 392.0, d: 0.52, g: 0.95 }, // Ma
  { f: 440.0, d: 0.52, g: 1.0 },  // Pa
  { f: 493.88, d: 0.5, g: 0.95 }, // Dha
  { f: 440.0, d: 0.5, g: 0.9 },   // Pa
  { f: 392.0, d: 0.55, g: 0.9 },  // Ma
  { f: 369.99, d: 0.55, g: 0.9 }, // Ga
  { f: 329.63, d: 0.62, g: 0.95 },// Re
  { f: 293.66, d: 1.15, g: 1.0 }, // Sa
  { f: 0, d: 0.28 },
  // Ma-la-ya-ja Shee-ta-lam
  { f: 329.63, d: 0.52, g: 0.92 },// Re
  { f: 392.0, d: 0.52, g: 0.98 }, // Ma
  { f: 440.0, d: 0.58, g: 1.0 },  // Pa
  { f: 493.88, d: 0.55, g: 0.95 },// Dha
  { f: 440.0, d: 0.52, g: 0.9 },  // Pa
  { f: 392.0, d: 0.55, g: 0.92 }, // Ma
  { f: 329.63, d: 0.62, g: 0.95 },// Re
  { f: 293.66, d: 1.35, g: 1.0 }, // Sa (resolve)
  { f: 0, d: 0.85 },
];

function scheduleVmPhrase() {
  if (!vmPlaying || isMuted) return;
  const ctx = getCtx();
  if (!ctx) return;

  if (!vmMasterGain) {
    vmMasterGain = ctx.createGain();
    vmMasterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1320;
    lp.Q.value = 0.7;
    vmMasterGain.connect(lp);
    lp.connect(ctx.destination);
  }
  vmMasterGain.gain.cancelScheduledValues(ctx.currentTime);
  vmMasterGain.gain.setTargetAtTime(0.068, ctx.currentTime, 0.25);

  let cursor = ctx.currentTime + 0.08;
  let totalSec = 0;

  for (const note of VM_NOTES) {
    if (note.f > 0) {
      const oscMain = ctx.createOscillator();
      const oscOvertone = ctx.createOscillator();
      const env = ctx.createGain();
      const overGain = ctx.createGain();

      oscMain.type = 'sine';
      oscMain.frequency.setValueAtTime(note.f, cursor);

      // Gentle flute/harmonium octave breath
      oscOvertone.type = 'triangle';
      oscOvertone.frequency.setValueAtTime(note.f * 2, cursor);
      overGain.gain.setValueAtTime(0.09, cursor);

      const peak = 0.75 * (note.g ?? 1);
      const attack = Math.min(0.11, note.d * 0.22);
      const release = Math.min(0.24, note.d * 0.35);

      env.gain.setValueAtTime(0.0001, cursor);
      env.gain.linearRampToValueAtTime(peak, cursor + attack);
      env.gain.setValueAtTime(peak * 0.85, Math.max(cursor + attack, cursor + note.d - release));
      env.gain.exponentialRampToValueAtTime(0.0001, cursor + note.d + 0.06);

      oscMain.connect(env);
      oscOvertone.connect(overGain);
      overGain.connect(env);
      env.connect(vmMasterGain);

      oscMain.start(cursor);
      oscOvertone.start(cursor);
      oscMain.stop(cursor + note.d + 0.1);
      oscOvertone.stop(cursor + note.d + 0.1);
    }
    cursor += note.d;
    totalSec += note.d;
  }

  if (vmTimerId !== null) window.clearTimeout(vmTimerId);
  vmTimerId = window.setTimeout(() => {
    if (vmPlaying && !isMuted) {
      scheduleVmPhrase();
    }
  }, Math.round(totalSec * 1000) + 120);
}

export function startVandeMataram() {
  if (isMuted || vmPlaying || typeof window === 'undefined') return;
  vmPlaying = true;
  notifyVmListeners();
  scheduleVmPhrase();
}

export function stopVandeMataram() {
  if (vmTimerId !== null) {
    window.clearTimeout(vmTimerId);
    vmTimerId = null;
  }
  if (vmMasterGain && audioCtx) {
    try {
      vmMasterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      vmMasterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.18);
    } catch {
      // Ignore context closed errors
    }
  }
  if (vmPlaying) {
    vmPlaying = false;
    notifyVmListeners();
  }
}

// Gentle lowpass-filtered tone helper (no harsh buzz or clipping)
function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.06,
  delay = 0,
  endFreq?: number
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = type === 'sawtooth' ? 'triangle' : type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2100, now);

  const softVol = volume * 0.72;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(softVol, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.03);
}

export const sfx = {
  step() {
    playTone(130 + Math.random() * 20, 0.045, 'sine', 0.022, 0, 88);
  },
  talk() {
    playTone(410 + Math.random() * 60, 0.06, 'sine', 0.038, 0, 455);
  },
  click() {
    playTone(500, 0.055, 'sine', 0.04, 0, 560);
  },
  roomEnter() {
    playTone(392, 0.16, 'sine', 0.045, 0);
    playTone(523.25, 0.22, 'sine', 0.04, 0.08);
  },
  correct() {
    playTone(523.25, 0.14, 'sine', 0.075, 0);
    playTone(659.25, 0.16, 'sine', 0.075, 0.08);
    playTone(783.99, 0.26, 'sine', 0.08, 0.16);
  },
  wrong() {
    playTone(260, 0.18, 'triangle', 0.055, 0, 220);
    playTone(215, 0.24, 'sine', 0.05, 0.12, 185);
  },
  questComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => playTone(n, 0.24, 'sine', 0.07, i * 0.1));
  },
  chaiSip() {
    playTone(340, 0.13, 'sine', 0.05, 0, 500);
    playTone(620, 0.2, 'sine', 0.045, 0.11, 700);
  },
  levelUp() {
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((n, i) => playTone(n, 0.3, 'sine', 0.07, i * 0.09));
  },
  sheetSent() {
    playTone(587.33, 0.16, 'sine', 0.06, 0);
    playTone(880, 0.26, 'sine', 0.065, 0.1);
  },
  hint() {
    playTone(659.25, 0.12, 'sine', 0.05, 0);
    playTone(880, 0.18, 'sine', 0.045, 0.08);
  },
  flip() {
    playTone(340, 0.07, 'sine', 0.036, 0, 490);
  },
  combo() {
    const notes = [659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => playTone(n, 0.18, 'sine', 0.06, i * 0.07));
  },
  goalComplete() {
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((n, i) => playTone(n, 0.22, 'sine', 0.065, i * 0.085));
  },
  bell() {
    [0, 0.38, 0.76].forEach((offset) => {
      playTone(840, 0.48, 'sine', 0.07, offset);
      playTone(1260, 0.32, 'sine', 0.028, offset + 0.01);
    });
  },
  lateWarning() {
    playTone(330, 0.18, 'triangle', 0.06, 0, 295);
    playTone(265, 0.26, 'sine', 0.05, 0.15, 235);
  },
  monsoonToggle() {
    playTone(260, 0.34, 'sine', 0.05, 0, 195);
    playTone(523.25, 0.24, 'sine', 0.045, 0.11, 659.25);
  },
};
