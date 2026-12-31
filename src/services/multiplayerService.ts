import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  where,
  Timestamp,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebaseClient';
import { Semester } from '../game/types';

export interface OnlinePresence {
  roomKey: string;
  uid: string;
  studentName: string;
  rollNumber: string;
  avatarId: string;
  roomId: string;
  x: number;
  y: number;
  micActive: boolean;
  updatedAt?: Timestamp | null;
}

export interface OnlineMessage {
  roomKey: string;
  id: string;
  senderUid: string;
  senderName: string;
  senderRoll: string;
  text: string;
  createdAt?: Timestamp | null;
}

export type CreationCategory = 'lesson_plan' | 'tlm' | 'story' | 'idea';

export interface OnlineCreation {
  roomKey: string;
  id: string;
  authorUid: string;
  authorName: string;
  authorRoll: string;
  category: CreationCategory;
  title: string;
  body: string;
  collaborators: string[];
  upvotes: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface OnlineCrisis {
  roomKey: string;
  id: string;
  title: string;
  scenario: string;
  createdByUid: string;
  createdByName: string;
  status: 'active' | 'solved';
  progress: number;
  target: number;
  contributionsCount: number;
  lastActionText: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export type VoiceSignalKind = 'offer' | 'answer' | 'candidate' | 'bye';

export interface VoiceSignal {
  roomKey: string;
  id: string;
  fromUid: string;
  fromName: string;
  toUid: string;
  kind: VoiceSignalKind;
  payload: string;
  createdAt?: Timestamp | null;
}

export interface CrisisTemplate {
  title: string;
  scenario: string;
  target: number;
  actions: { label: string; points: number }[];
}

export const CRISIS_TEMPLATES: CrisisTemplate[] = [
  {
    title: 'Exam Hall Power Cut',
    scenario:
      'পরীক্ষার হলে হঠাৎ লোডশেডিং! আলো নিভে যাওয়ায় সবাই অস্থির। গ্রুপে মিলে জরুরি টর্চ, জানালা খোলা আর শান্তির বার্তা দিয়ে পরিস্থিতি সামলাও।',
    target: 100,
    actions: [
      { label: 'জানালা খুলে দাও (+25)', points: 25 },
      { label: 'জরুরি লাইট ব্যবস্থা করো (+30)', points: 30 },
      { label: 'সবার মনোবল বাড়াও (+20)', points: 20 },
    ],
  },
  {
    title: 'Monsoon Flood in Courtyard',
    scenario:
      'প্রবল বৃষ্টিতে ক্যাম্পাসের উঠোনে জল জমে গেছে! লাইব্রেরির বই আর নোটিশ বোর্ড বাঁচাতে সবাই মিলে হাত লাগাও।',
    target: 100,
    actions: [
      { label: 'বইগুলো ওপরে তুলে রাখো (+30)', points: 30 },
      { label: 'জল বের হওয়ার নালা পরিষ্কার করো (+35)', points: 35 },
      { label: 'শিক্ষার্থীদের নিরাপদ করিডরে আনো (+20)', points: 20 },
    ],
  },
  {
    title: 'Surprise District Inspector',
    scenario:
      'হঠাৎ জেলা পরিদর্শক কলেজে আসছেন! লেসন প্ল্যান, ক্লাসরুম ডেকোরেশন আর ল্যাব ফাইলগুলো দ্রুত গুছিয়ে ফেলো।',
    target: 100,
    actions: [
      { label: 'লেসন প্ল্যান ফাইল সাজাও (+30)', points: 30 },
      { label: 'ক্লাস বোর্ড পরিষ্কার করে লিখো (+25)', points: 25 },
      { label: 'স্বাগত বক্তব্য তৈরি করো (+25)', points: 25 },
    ],
  },
  {
    title: 'Projector Crash Before Seminar',
    scenario:
      'সেমিনার শুরু হওয়ার ৫ মিনিট আগে ICT প্রোজেক্টর বন্ধ হয়ে গেল! বিকল্প চার্ট, স্লাইড ব্যাকআপ ও টিমওয়ার্ক দিয়ে প্রেজেন্টেশন বাঁচাও।',
    target: 100,
    actions: [
      { label: 'ব্যাকআপ কেবল চেক করো (+25)', points: 25 },
      { label: 'হাতে লেখা TLM চার্ট দেখাও (+35)', points: 35 },
      { label: 'দর্শকদের প্রশ্নোত্তরে যুক্ত করো (+20)', points: 20 },
    ],
  },
  {
    title: 'Missing Attendance Register',
    scenario:
      'ক্লাস শুরুর আগে গুরুত্বপূর্ণ হাজিরা খাতাটা কোথাও পাওয়া যাচ্ছে না! ক্যাম্পাস জুড়ে সবাই মিলে খুঁজে বের করো।',
    target: 100,
    actions: [
      { label: 'লাইব্রেরি ডেস্কে খোঁজো (+25)', points: 25 },
      { label: 'প্রিন্সিপাল অফিসে যাচাই করো (+30)', points: 30 },
      { label: 'ক্যান্টিন ও করিডর দেখো (+25)', points: 25 },
    ],
  },
];

export function sanitizeRoomKey(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 60) || 'default-room';
}

export function getOnlineRoomKey(session: string | undefined, semester: Semester): string {
  const safeSession = (session || '2025-2027').replace(/[^a-zA-Z0-9-]/g, '-');
  return sanitizeRoomKey(`${safeSession}_s${semester}`);
}

export function isOnlineVerified(): boolean {
  return Boolean(auth.currentUser && auth.currentUser.emailVerified);
}

export async function connectOnlineGoogle(): Promise<{ uid: string; email: string | null }> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  if (!result.user.emailVerified) {
    throw new Error('আপনার Google ইমেইলটি যাচাই করা নয়। অনুগ্রহ করে যাচাইকৃত Google অ্যাকাউন্ট ব্যবহার করুন।');
  }
  return { uid: result.user.uid, email: result.user.email };
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

export async function upsertPresence(
  roomKey: string,
  payload: {
    studentName: string;
    rollNumber: string;
    avatarId: string;
    roomId: string;
    x: number;
    y: number;
    micActive: boolean;
  }
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const path = `onlineRooms/${safeRoomKey}/presence/${user.uid}`;
  try {
    await setDoc(doc(db, 'onlineRooms', safeRoomKey, 'presence', user.uid), {
      roomKey: safeRoomKey,
      uid: user.uid,
      studentName: (payload.studentName || 'Student').trim().slice(0, 80),
      rollNumber: (payload.rollNumber || 'N/A').trim().slice(0, 40),
      avatarId: (payload.avatarId || 'scholar_m').slice(0, 40),
      roomId: (payload.roomId || 'courtyard').slice(0, 60),
      x: Math.max(0, Math.min(5000, Math.round(payload.x))),
      y: Math.max(0, Math.min(5000, Math.round(payload.y))),
      micActive: Boolean(payload.micActive),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function removePresence(roomKey: string): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const safeRoomKey = sanitizeRoomKey(roomKey);
  try {
    await deleteDoc(doc(db, 'onlineRooms', safeRoomKey, 'presence', user.uid));
  } catch {
    // Ignore cleanup errors on logout/unmount
  }
}

export function subscribePresence(
  roomKey: string,
  onUpdate: (peers: OnlinePresence[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const q = query(
    collection(db, 'onlineRooms', safeRoomKey, 'presence'),
    where('roomKey', '==', safeRoomKey),
    orderBy('updatedAt', 'desc'),
    limit(40)
  );
  return onSnapshot(
    q,
    (snap) => {
      const nowMs = Date.now();
      const peers: OnlinePresence[] = [];
      snap.forEach((d) => {
        const data = d.data() as OnlinePresence;
        const tsMs = data.updatedAt?.toMillis?.() ?? nowMs;
        // Consider active if heartbeat within last 5 minutes
        if (nowMs - tsMs <= 5 * 60 * 1000) {
          peers.push(data);
        }
      });
      onUpdate(peers);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export function subscribeChatMessages(
  roomKey: string,
  onUpdate: (messages: OnlineMessage[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const q = query(
    collection(db, 'onlineRooms', safeRoomKey, 'messages'),
    where('roomKey', '==', safeRoomKey),
    orderBy('createdAt', 'desc'),
    limit(60)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list: OnlineMessage[] = [];
      snap.forEach((d) => list.push(d.data() as OnlineMessage));
      list.reverse();
      onUpdate(list);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function sendChatMessage(
  roomKey: string,
  senderName: string,
  senderRoll: string,
  text: string
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) throw new Error('Google sign-in required.');
  const trimmed = text.trim().slice(0, 400);
  if (!trimmed) return;
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const id = makeDocId('msg');
  await setDoc(doc(db, 'onlineRooms', safeRoomKey, 'messages', id), {
    roomKey: safeRoomKey,
    id,
    senderUid: user.uid,
    senderName: (senderName || 'Student').trim().slice(0, 80),
    senderRoll: (senderRoll || 'N/A').trim().slice(0, 40),
    text: trimmed,
    createdAt: serverTimestamp(),
  });
}

export function subscribeCreations(
  roomKey: string,
  onUpdate: (items: OnlineCreation[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const q = query(
    collection(db, 'onlineRooms', safeRoomKey, 'creations'),
    where('roomKey', '==', safeRoomKey),
    orderBy('updatedAt', 'desc'),
    limit(40)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list: OnlineCreation[] = [];
      snap.forEach((d) => list.push(d.data() as OnlineCreation));
      onUpdate(list);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function createCollabItem(
  roomKey: string,
  payload: {
    authorName: string;
    authorRoll: string;
    category: CreationCategory;
    title: string;
    body: string;
  }
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) throw new Error('Google sign-in required.');
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const id = makeDocId('cr');
  const title = payload.title.trim().slice(0, 120);
  const body = payload.body.trim().slice(0, 1500);
  if (!title || !body) return;
  await setDoc(doc(db, 'onlineRooms', safeRoomKey, 'creations', id), {
    roomKey: safeRoomKey,
    id,
    authorUid: user.uid,
    authorName: (payload.authorName || 'Student').trim().slice(0, 80),
    authorRoll: (payload.authorRoll || 'N/A').trim().slice(0, 40),
    category: payload.category,
    title,
    body,
    collaborators: [(payload.authorName || 'Student').trim().slice(0, 50)],
    upvotes: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function appendCollabContribution(
  roomKey: string,
  itemId: string,
  contributorName: string,
  note: string
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) throw new Error('Google sign-in required.');
  const cleanNote = note.trim().slice(0, 320);
  if (!cleanNote) return;
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const ref = doc(db, 'onlineRooms', safeRoomKey, 'creations', itemId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists()) return;
    const data = snap.data() as OnlineCreation;
    const name = (contributorName || 'Student').trim().slice(0, 50);
    const nextCollaborators = data.collaborators.includes(name)
      ? data.collaborators
      : [...data.collaborators, name].slice(0, 10);
    const nextBody = `${data.body}\n\n[${name}]: ${cleanNote}`.slice(0, 1500);
    tx.update(ref, {
      body: nextBody,
      collaborators: nextCollaborators,
      updatedAt: serverTimestamp(),
    });
  });
}

export async function upvoteCollabItem(roomKey: string, itemId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) throw new Error('Google sign-in required.');
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const ref = doc(db, 'onlineRooms', safeRoomKey, 'creations', itemId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists()) return;
    const data = snap.data() as OnlineCreation;
    tx.update(ref, {
      upvotes: Math.min(100000, (data.upvotes || 0) + 1),
      updatedAt: serverTimestamp(),
    });
  });
}

export function subscribeCrises(
  roomKey: string,
  onUpdate: (crises: OnlineCrisis[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const q = query(
    collection(db, 'onlineRooms', safeRoomKey, 'crises'),
    where('roomKey', '==', safeRoomKey),
    orderBy('updatedAt', 'desc'),
    limit(20)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list: OnlineCrisis[] = [];
      snap.forEach((d) => list.push(d.data() as OnlineCrisis));
      onUpdate(list);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function triggerGroupCrisis(
  roomKey: string,
  creatorName: string,
  template?: CrisisTemplate
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) throw new Error('Google sign-in required.');
  const chosen =
    template || CRISIS_TEMPLATES[Math.floor(Math.random() * CRISIS_TEMPLATES.length)];
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const id = makeDocId('cz');
  await setDoc(doc(db, 'onlineRooms', safeRoomKey, 'crises', id), {
    roomKey: safeRoomKey,
    id,
    title: chosen.title.slice(0, 140),
    scenario: chosen.scenario.slice(0, 500),
    createdByUid: user.uid,
    createdByName: (creatorName || 'Student').trim().slice(0, 80),
    status: 'active',
    progress: 0,
    target: chosen.target,
    contributionsCount: 0,
    lastActionText: 'সকলের সাহায্য প্রয়োজন!',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function contributeToCrisis(
  roomKey: string,
  crisisId: string,
  actorName: string,
  actionLabel: string,
  points: number
): Promise<boolean> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) throw new Error('Google sign-in required.');
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const ref = doc(db, 'onlineRooms', safeRoomKey, 'crises', crisisId);
  let solvedNow = false;
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists()) return;
    const data = snap.data() as OnlineCrisis;
    if (data.status === 'solved') return;
    const nextProgress = Math.min(data.target, (data.progress || 0) + Math.max(5, Math.min(50, points)));
    const nextStatus = nextProgress >= data.target ? 'solved' : 'active';
    solvedNow = nextStatus === 'solved';
    tx.update(ref, {
      progress: nextProgress,
      status: nextStatus,
      contributionsCount: (data.contributionsCount || 0) + 1,
      lastActionText: `${(actorName || 'Student').trim().slice(0, 40)}: ${actionLabel}`.slice(0, 240),
      updatedAt: serverTimestamp(),
    });
  });
  return solvedNow;
}

export async function sendVoiceSignal(
  roomKey: string,
  fromName: string,
  toUid: string,
  kind: VoiceSignalKind,
  payload: string
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified || toUid === user.uid) return;
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const id = makeDocId('sig');
  await setDoc(doc(db, 'onlineRooms', safeRoomKey, 'voiceSignals', id), {
    roomKey: safeRoomKey,
    id,
    fromUid: user.uid,
    fromName: (fromName || 'Student').trim().slice(0, 80),
    toUid,
    kind,
    payload: payload.slice(0, 6000),
    createdAt: serverTimestamp(),
  });
}

export function subscribeVoiceSignals(
  roomKey: string,
  onSignal: (signal: VoiceSignal) => void,
  onError?: (err: unknown) => void
): () => void {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return () => {};
  const safeRoomKey = sanitizeRoomKey(roomKey);
  const q = query(
    collection(db, 'onlineRooms', safeRoomKey, 'voiceSignals'),
    where('roomKey', '==', safeRoomKey),
    where('toUid', '==', user.uid),
    limit(50)
  );
  return onSnapshot(
    q,
    (snap) => {
      snap.docChanges().forEach((change) => {
        if (change.type === 'added') {
          onSignal(change.doc.data() as VoiceSignal);
        }
      });
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function deleteVoiceSignal(roomKey: string, signalId: string): Promise<void> {
  const safeRoomKey = sanitizeRoomKey(roomKey);
  try {
    await deleteDoc(doc(db, 'onlineRooms', safeRoomKey, 'voiceSignals', signalId));
  } catch {
    // Ignore stale deletion
  }
}
