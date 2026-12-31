export type VoiceGender = 'male' | 'female';

// Synthesized Web Audio sound effects, monsoon rain ambience, gentle Vande Mataram & soft gender-aware speech

let audioCtx: AudioContext | null = null;
let isMuted = false;
let isSfxEnabled = true;
let isVoiceEnabled = true;

// Rain ambience Web Audio nodes
let rainGain: GainNode | null = null;
let rainSource: AudioBufferSourceNode | null = null;
let rainTargetGain = 0;

// Speech playback tracking for strict room-only lecture audio
let currentSpeechTag = '';
let speechListeners: Array<(tag: string) => void> = [];
let cachedVoices: SpeechSynthesisVoice[] = [];
let activeAudioEl: HTMLAudioElement | null = null;
let activeTtsAbort: AbortController | null = null;
let speechRequestId = 0;
const clientTtsCache = new Map<string, string>();
const MAX_CLIENT_TTS_CACHE = 40;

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

export function setAudioPreferences(prefs: { muted: boolean; sfxEnabled: boolean; voiceEnabled: boolean }) {
  isSfxEnabled = prefs.sfxEnabled;
  isVoiceEnabled = prefs.voiceEnabled;
  setAudioMuted(prefs.muted);
  if (!prefs.voiceEnabled) {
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
    .replace(/\bDr\.\s*/gi, 'ডক্টর ')
    .replace(/\bMr\.\s*/gi, 'মিস্টার ')
    .replace(/\bMrs\.\s*/gi, 'মিসেস ')
    .replace(/\bMs\.\s*/gi, 'মিস ')
    .replace(/\bProf\.\s*/gi, 'প্রফেসর ')
    .replace(/\bWBUTTEPA\b/gi, 'ডব্লিউবিইউটিটিইপিএ')
    .replace(/\bB\.Ed\.?\b/gi, 'বি এড')
    .replace(/\bICT\b/gi, 'আইসিটি')
    .replace(/\bTLM\b/gi, 'টিএলএম')
    .replace(/\bUDL\b/gi, 'ইউডিএল')
    .replace(/\bEPC\s*/gi, 'ইপিসি ')
    .replace(/\bZPD\b/gi, 'জেডপিডি')
    .replace(/\bMKO\b/gi, 'এমকেও')
    .replace(/\bLAC\b/gi, 'এলএসি')
    .replace(/\bLSRW\b/gi, 'এলএসআরডব্লিউ')
    .replace(/\bNEP\b/gi, 'এনইপি')
    .replace(/\bRTE\b/gi, 'আরটিই')
    .replace(/\bRPwD\b/gi, 'আরপিডব্লিউডি')
    .replace(/\bIEP\b/gi, 'আইইপি')
    .replace(/\bTPACK\b/gi, 'টিপ্যাক')
    .replace(/\bSQ3R\b/gi, 'এসকিউথ্রিআর')
    .replace(/\bSensorimotor\b/gi, 'সংবেদন-সঞ্চালনমূলক')
    .replace(/\bPreoperational\b/gi, 'প্রাক-সক্রিয়')
    .replace(/\bConcrete Operational\b/gi, 'মূর্ত-সক্রিয়')
    .replace(/\bFormal Operational\b/gi, 'যৌক্তিক-সক্রিয়')
    .replace(/\bScaffolding\b/gi, 'স্ক্যাফোল্ডিং')
    .replace(/\bSchema\b/gi, 'স্কিমা')
    .replace(/\bAssimilation\b/gi, 'অ্যাসিমিলেশন')
    .replace(/\bAccommodation\b/gi, 'অ্যাকোমোডেশন')
    .replace(/\bIdentity vs\.?\s*Role Confusion\b/gi, 'আত্মপরিচয় বনাম ভূমিকা বিভ্রান্তি')
    .replace(/\bLanguage Across the Curriculum\b/gi, 'পাঠ্যক্রমের সর্বত্র ভাষা')
    .replace(/\bMultilingualism as a Resource\b/gi, 'সম্পদ হিসেবে বহুভাষিকতা')
    .replace(/\bPhotosynthesis\b/gi, 'সালোকসংশ্লেষ')
    .replace(/\bBridging\b/gi, 'ব্রিজিং')
    .replace(/\bHeredity\s*[×x]\s*Environment\b/gi, 'বংশগতি ও পরিবেশ')
    .replace(/\bGrowth\b/gi, 'বৃদ্ধি')
    .replace(/\bDevelopment\b/gi, 'বিকাশ')
    .replace(/\bMore Knowledgeable Other\b/gi, 'অধিকতর জ্ঞানী ব্যক্তি')
    .replace(/\b5E\b/gi, 'ফাইভ ই')
    .replace(/\bMicro-?Teaching\b/gi, 'অণু-শিক্ষণ')
    .replace(/\bAction Research\b/gi, 'কর্মমূলক গবেষণা')
    .replace(/\bLearning Design\b/gi, 'লার্নিং ডিজাইন')
    .replace(/\bAssessment for Learning\b/gi, 'শিখনের জন্য মূল্যায়ন')
    .replace(/\bSet Induction\b/gi, 'সেট ইনডাকশন')
    .replace(/\bBloom['’]?s Taxonomy\b/gi, 'ব্লুমস ট্যাক্সোনমি')
    .replace(/\bFlipped Classroom\b/gi, 'ফ্লিপড ক্লাসরুম')
    .replace(/\bDIKSHA\b/gi, 'দীক্ষা')
    .replace(/\bSWAYAM\b/gi, 'স্বয়ং')
    .replace(/\bInclusive Education\b/gi, 'অন্তর্ভুক্তিমূলক শিক্ষা')
    .replace(/\bMultiple Intelligences\b/gi, 'বহু বুদ্ধিমত্তা')
    .replace(/\bConstructivism\b/gi, 'নির্মিতিবাদ')
    .replace(/\bBehaviorism\b/gi, 'আচরণবাদ')
    .replace(/\bPedagogy\b/gi, 'পেডাগজি')
    .replace(/\bSemester\b/gi, 'সেমিস্টার')
    .replace(/\b(\d+\.\d+(?:\.\d+[A-Z]?)?)\b/g, '')
    .replace(/\([A-Za-z0-9\s,&/+.-]{2,}\)/g, '')
    .replace(/[·•|→]/g, ', ')
    .replace(/[—–]/g, ', ')
    .replace(/[:;]/g, ', ')
    .replace(/\s+,/g, ',')
    .replace(/,\s*,/g, ', ')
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

    // Strictly prefer authentic Bengali voices when speaking Bengali (never force an English voice object)
    if (lang === 'bn') {
      if (vLang === 'bn-in') score += 140;
      else if (vLang === 'bn-bd') score += 130;
      else if (vLang.startsWith('bn')) score += 120;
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
    key.includes('piyali') ||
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

function truncateAtSentenceBoundary(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text;
  const slice = text.slice(0, maxChars);
  const lastStop = Math.max(slice.lastIndexOf('।'), slice.lastIndexOf('.'), slice.lastIndexOf('?'), slice.lastIndexOf('!'));
  return lastStop > maxChars * 0.5 ? slice.slice(0, lastStop + 1).trim() : slice.trim();
}

function getCachedAudioUrl(key: string): string | undefined {
  const hit = clientTtsCache.get(key);
  if (!hit) return undefined;
  clientTtsCache.delete(key);
  clientTtsCache.set(key, hit);
  return hit;
}

function setCachedAudioUrl(key: string, url: string) {
  if (clientTtsCache.has(key)) clientTtsCache.delete(key);
  clientTtsCache.set(key, url);
  if (clientTtsCache.size > MAX_CLIENT_TTS_CACHE) {
    const oldestKey = clientTtsCache.keys().next().value;
    if (oldestKey) {
      const oldestUrl = clientTtsCache.get(oldestKey);
      clientTtsCache.delete(oldestKey);
      if (oldestUrl) {
        try {
          URL.revokeObjectURL(oldestUrl);
        } catch {
          // ignore
        }
      }
    }
  }
}

function speakWithBrowserFallback(
  cleaned: string,
  tag: string,
  gender: VoiceGender,
  reqId: number,
  onEnd?: () => void
) {
  if (reqId !== speechRequestId || isMuted || !isVoiceEnabled) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (currentSpeechTag === tag) {
      currentSpeechTag = '';
      notifySpeechListeners();
    }
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(cleaned);
    const liveVoices = window.speechSynthesis.getVoices();
    const voices = liveVoices.length > 0 ? liveVoices : cachedVoices;
    if (liveVoices.length > 0) cachedVoices = liveVoices;

    const { voice, matchedGender } = pickSoftVoice(voices, 'bn', gender);
    if (voice && voice.lang.toLowerCase().startsWith('bn')) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = 'bn-IN';
    }

    utter.rate = 0.88;
    utter.volume = 0.82;
    utter.pitch = gender === 'male' ? (matchedGender ? 0.94 : 0.85) : (matchedGender ? 1.02 : 1.08);

    utter.onend = () => {
      if (reqId === speechRequestId && currentSpeechTag === tag) {
        currentSpeechTag = '';
        notifySpeechListeners();
      }
      if (reqId === speechRequestId && onEnd) onEnd();
    };
    utter.onerror = () => {
      if (reqId === speechRequestId && currentSpeechTag === tag) {
        currentSpeechTag = '';
        notifySpeechListeners();
      }
    };
    window.speechSynthesis.speak(utter);
  } catch {
    if (reqId === speechRequestId && currentSpeechTag === tag) {
      currentSpeechTag = '';
      notifySpeechListeners();
    }
  }
}

function playWavObjectUrl(
  url: string,
  tag: string,
  reqId: number,
  onEnd?: () => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (reqId !== speechRequestId || isMuted || !isVoiceEnabled) {
      resolve();
      return;
    }
    const audio = new Audio(url);
    audio.volume = 0.92;
    activeAudioEl = audio;

    audio.onended = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      if (reqId === speechRequestId && currentSpeechTag === tag) {
        currentSpeechTag = '';
        notifySpeechListeners();
      }
      if (reqId === speechRequestId && onEnd) onEnd();
      resolve();
    };
    audio.onerror = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      reject(new Error('Audio element playback failed'));
    };
    audio.play().catch((err) => {
      if (activeAudioEl === audio) activeAudioEl = null;
      reject(err);
    });
  });
}

export function speakLecture(
  text: string,
  tag = 'lecture',
  _lang: 'bn' | 'en' = 'bn',
  gender: VoiceGender = 'female',
  onEnd?: () => void
): boolean {
  if (isMuted || !isVoiceEnabled || typeof window === 'undefined') return false;
  stopLectureSpeech();

  const cleaned = truncateAtSentenceBoundary(cleanTextForSoftSpeech(text), 1850);
  if (!cleaned) return false;

  const reqId = ++speechRequestId;
  currentSpeechTag = tag;
  notifySpeechListeners();

  const cacheKey = `${gender}:${cleaned}`;
  const cachedUrl = getCachedAudioUrl(cacheKey);
  if (cachedUrl) {
    playWavObjectUrl(cachedUrl, tag, reqId, onEnd).catch(() => {
      if (reqId === speechRequestId && currentSpeechTag === tag) {
        currentSpeechTag = '';
        notifySpeechListeners();
      }
    });
    return true;
  }

  const controller = new AbortController();
  activeTtsAbort = controller;

  fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: cleaned, gender }),
    signal: controller.signal,
  })
    .then(async (resp) => {
      if (!resp.ok) {
        throw new Error(`TTS HTTP ${resp.status}`);
      }
      const blob = await resp.blob();
      if (!blob || blob.size === 0) throw new Error('Empty audio blob');
      const url = URL.createObjectURL(blob);
      setCachedAudioUrl(cacheKey, url);
      if (activeTtsAbort === controller) activeTtsAbort = null;
      if (reqId !== speechRequestId || isMuted || !isVoiceEnabled) return;
      await playWavObjectUrl(url, tag, reqId, onEnd);
    })
    .catch((err) => {
      if (activeTtsAbort === controller) activeTtsAbort = null;
      if (reqId !== speechRequestId) return;
      if (err instanceof DOMException && err.name === 'AbortError') return;
      // Autoplay block on silent room entry should simply clear speaking state cleanly
      if (err instanceof DOMException && err.name === 'NotAllowedError') {
        if (currentSpeechTag === tag) {
          currentSpeechTag = '';
          notifySpeechListeners();
        }
        return;
      }
      console.warn('[Audio] Falling back to browser Bengali TTS:', err);
      speakWithBrowserFallback(cleaned, tag, gender, reqId, onEnd);
    });

  return true;
}

export function stopLectureSpeech() {
  speechRequestId += 1;
  if (activeTtsAbort) {
    try {
      activeTtsAbort.abort();
    } catch {
      // ignore
    }
    activeTtsAbort = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }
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
  if (!ctx || !isSfxEnabled) return;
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
  templeBell() {
    const ctx = getCtx();
    if (!ctx || !isSfxEnabled) return;
    const now = ctx.currentTime;
    // Resonant brass bell harmonics
    [520, 1044, 1568, 2240].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.09 / (i + 1), now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.4 / (i * 0.5 + 1));
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2.5);
    });
  },
  carHorn() {
    const ctx = getCtx();
    if (!ctx || !isSfxEnabled) return;
    const now = ctx.currentTime;
    [392, 494].forEach((freq) => {
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(1400, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.022, now + 0.03);
      g.gain.setValueAtTime(0.02, now + 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      osc.connect(flt);
      flt.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    });
  },
  policeSirenBurst(distanceFactor = 0.5) {
    const ctx = getCtx();
    if (!ctx || !isSfxEnabled) return;
    const vol = Math.max(0.004, Math.min(0.032, 0.032 * distanceFactor));
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.linearRampToValueAtTime(980, now + 0.36);
    osc.frequency.linearRampToValueAtTime(640, now + 0.72);
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(920, now);
    flt.Q.value = 1.2;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.78);
    osc.connect(flt);
    flt.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.8);
  },
  footstepSurface(surface: 'grass' | 'tile' | 'road') {
    const ctx = getCtx();
    if (!ctx || !isSfxEnabled) return;
    const now = ctx.currentTime;
    // Short filtered noise burst mimics real shoes on grass/paver/asphalt!
    const len = Math.floor(ctx.sampleRate * (surface === 'grass' ? 0.09 : 0.055));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const flt = ctx.createBiquadFilter();
    flt.type = surface === 'grass' ? 'bandpass' : 'lowpass';
    flt.frequency.value = surface === 'tile' ? 620 : surface === 'road' ? 460 : 1200 + Math.random() * 260;
    const g = ctx.createGain();
    g.gain.setValueAtTime(surface === 'grass' ? 0.025 : 0.036, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + (surface === 'grass' ? 0.085 : 0.052));
    src.connect(flt);
    flt.connect(g);
    g.connect(ctx.destination);
    src.start(now);
  },
  jump() {
    playTone(220, 0.13, 'sine', 0.045, 0, 440);
  },
  land() {
    playTone(135, 0.09, 'triangle', 0.04, 0, 68);
  },
  pickupStar() {
    playTone(698.46, 0.11, 'sine', 0.065, 0);
    playTone(1046.5, 0.14, 'sine', 0.07, 0.06);
    playTone(1396.91, 0.22, 'sine', 0.065, 0.12);
  },
  missionComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => playTone(n, 0.28, 'sine', 0.075, i * 0.085));
  },
  mountToggle() {
    playTone(290, 0.08, 'triangle', 0.045, 0, 390);
    playTone(440, 0.12, 'sine', 0.045, 0.06, 520);
  },
  scooterHorn() {
    playTone(580, 0.1, 'triangle', 0.04, 0, 600);
    playTone(725, 0.12, 'triangle', 0.036, 0.11, 740);
  },
};

// ===== LIVING REAL-WORLD OPEN-WORLD AMBIENT SOUNDSCAPE =====
let ambRunning = false;
let ambWindGain: GainNode | null = null;
let ambRoadGain: GainNode | null = null;
let ambBioTimer: number | null = null;
let ambIsNight = false;

function scheduleBirdOrCricket() {
  if (!ambRunning) return;
  if (!isMuted && isSfxEnabled && audioCtx && audioCtx.state === 'running') {
    const now = audioCtx.currentTime;
    if (ambIsNight) {
      // Gentle Bengal evening cricket chirp burst
      for (let k = 0; k < 3; k++) {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(3850 + Math.random() * 260, now + k * 0.085);
        g.gain.setValueAtTime(0.0001, now + k * 0.085);
        g.gain.linearRampToValueAtTime(0.007, now + k * 0.085 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + k * 0.085 + 0.065);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(now + k * 0.085);
        osc.stop(now + k * 0.085 + 0.075);
      }
    } else {
      // Soft melodious daytime bird call (bulbul / koel style 2-note chirp)
      const base = 1850 + Math.random() * 750;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 1.24, now + 0.09);
      osc.frequency.exponentialRampToValueAtTime(base * 0.94, now + 0.22);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.014, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.28);
    }
  }
  const nextMs = ambIsNight ? 1400 + Math.random() * 2100 : 2600 + Math.random() * 4400;
  ambBioTimer = window.setTimeout(scheduleBirdOrCricket, nextMs);
}

export function startWorldAmbience() {
  if (ambRunning || typeof window === 'undefined') return;
  const ctx = getCtx();
  if (!ctx) return;
  ambRunning = true;

  // Filtered pink-ish noise buffer for realistic wind & distant highway hum
  const len = ctx.sampleRate * 3;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.975 * b0 + w * 0.09;
    d[i] = b0 * 2.2;
  }

  // Breeze bed
  const windSrc = ctx.createBufferSource();
  windSrc.buffer = buf;
  windSrc.loop = true;
  const windFlt = ctx.createBiquadFilter();
  windFlt.type = 'bandpass';
  windFlt.frequency.value = 340;
  windFlt.Q.value = 0.6;
  const windG = ctx.createGain();
  windG.gain.value = 0.0001;
  windSrc.connect(windFlt);
  windFlt.connect(windG);
  windG.connect(ctx.destination);
  windSrc.start();
  ambWindGain = windG;

  // Distant Balughata Road traffic rumble bed
  const roadSrc = ctx.createBufferSource();
  roadSrc.buffer = buf;
  roadSrc.loop = true;
  const roadFlt = ctx.createBiquadFilter();
  roadFlt.type = 'lowpass';
  roadFlt.frequency.value = 155;
  const roadG = ctx.createGain();
  roadG.gain.value = 0.0001;
  roadSrc.connect(roadFlt);
  roadFlt.connect(roadG);
  roadG.connect(ctx.destination);
  roadSrc.start();
  ambRoadGain = roadG;

  scheduleBirdOrCricket();
}

export function updateWorldAmbience(opts: {
  isNight: boolean;
  insideBuilding: boolean;
  roadProximity: number; // 0 (far) .. 1 (on Balughata Road)
}) {
  ambIsNight = opts.isNight;
  if (!audioCtx || !ambRunning) return;
  const now = audioCtx.currentTime;
  const active = !isMuted && isSfxEnabled;
  const windLevel = active ? (opts.insideBuilding ? 0.008 : 0.028) : 0.0001;
  const roadLevel = active ? (opts.insideBuilding ? 0.006 : 0.012 + opts.roadProximity * 0.068) : 0.0001;
  ambWindGain?.gain.setTargetAtTime(windLevel, now, 0.35);
  ambRoadGain?.gain.setTargetAtTime(roadLevel, now, 0.25);
}

export function stopWorldAmbience() {
  ambRunning = false;
  if (ambBioTimer !== null) {
    window.clearTimeout(ambBioTimer);
    ambBioTimer = null;
  }
  if (audioCtx) {
    const now = audioCtx.currentTime;
    ambWindGain?.gain.setTargetAtTime(0.0001, now, 0.15);
    ambRoadGain?.gain.setTargetAtTime(0.0001, now, 0.15);
  }
}

export function unlockAudioOnGesture() {
  if (isMuted) return;
  getCtx();
}

