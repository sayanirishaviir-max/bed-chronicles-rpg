import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { computeOfficialMarks } from '../game/syllabusData';
import { PlayerSave, QuestionDef, Semester } from '../game/types';
import { auth, db, handleFirestoreError, OperationType } from './firebaseClient';

export const PRIMARY_ADMIN_EMAIL = 'sayanirishaviir@gmail.com';

export interface GlobalPortalSettings {
  passRatioPct: number;
  classesPerSemester: number;
  breakRealSeconds: number;
  examQuestionCount: number;
  collegeName: string;
  principalName: string;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  updatedAt?: Timestamp | null;
}

export const DEFAULT_PORTAL_SETTINGS: GlobalPortalSettings = {
  passRatioPct: 40,
  classesPerSemester: 5,
  breakRealSeconds: 120,
  examQuestionCount: 6,
  collegeName: 'Purba Medinipur B.Ed. College · Chaitanyapur',
  principalName: 'Dr. Goutam Das',
  maintenanceMode: false,
  maintenanceMessage: 'কলেজ পোর্টালের রক্ষণাবেক্ষণ চলছে। কিছুক্ষণ পর আবার চেষ্টা করুন।',
};

export interface ManagedQuestionDoc {
  id: string;
  semester: Semester;
  subjectBn: string;
  subjectEn: string;
  questionBn: string;
  questionEn: string;
  optionsBn: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationBn: string;
  explanationEn: string;
  difficulty: 'core' | 'applied' | 'mastery';
  isHidden: boolean;
  isCustom: boolean;
  updatedAt?: Timestamp | null;
}

export interface CollegeNotice {
  id: string;
  titleBn: string;
  titleEn: string;
  bodyBn: string;
  bodyEn: string;
  active: boolean;
  priority: 'info' | 'exam' | 'urgent';
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface StudentResultRecord {
  uid: string;
  studentName: string;
  rollNumber: string;
  gender: 'male' | 'female';
  currentSemester: Semester;
  classesDoneInSem: number;
  totalMarks: number;
  totalCredits: number;
  accuracyPct: number;
  learningDesignsCount: number;
  microSkillsCount: number;
  outreachCount: number;
  optionalCourseId: string;
  level: number;
  xp: number;
  examsPassedCount: number;
  session?: string;
  onTimeCount?: number;
  lateCount?: number;
  missedClassesCount?: number;
  loginStreak?: number;
  updatedAt?: Timestamp | null;
}

export interface LeaderboardEntry {
  uid: string;
  rollNumber: string;
  studentName: string;
  session: string;
  currentSemester: Semester;
  xp: number;
  accuracyPct: number;
  onTimeCount: number;
  loginStreak: number;
  level: number;
  updatedAt?: Timestamp | null;
}

const SAFE_ID_RE = /^[a-zA-Z0-9_-]+$/;
export function sanitizeId(raw: string): string {
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
  return cleaned && SAFE_ID_RE.test(cleaned) ? cleaned : `item_${Date.now()}`;
}

export function managedDocToQuestion(d: ManagedQuestionDoc): QuestionDef {
  return {
    id: d.id,
    semester: d.semester,
    subject: { bn: d.subjectBn, en: d.subjectEn },
    question: { bn: d.questionBn, en: d.questionEn },
    options: [
      { bn: d.optionsBn[0], en: d.optionsEn[0] },
      { bn: d.optionsBn[1], en: d.optionsEn[1] },
      { bn: d.optionsBn[2], en: d.optionsEn[2] },
      { bn: d.optionsBn[3], en: d.optionsEn[3] },
    ],
    correctIndex: d.correctIndex,
    explanation: { bn: d.explanationBn, en: d.explanationEn },
    difficulty: d.difficulty,
  };
}

export function questionToManagedDoc(q: QuestionDef, isCustom = false, isHidden = false): ManagedQuestionDoc {
  return {
    id: sanitizeId(q.id),
    semester: q.semester,
    subjectBn: q.subject.bn.slice(0, 120),
    subjectEn: q.subject.en.slice(0, 120),
    questionBn: q.question.bn.slice(0, 500),
    questionEn: q.question.en.slice(0, 500),
    optionsBn: [
      q.options[0].bn.slice(0, 220),
      q.options[1].bn.slice(0, 220),
      q.options[2].bn.slice(0, 220),
      q.options[3].bn.slice(0, 220),
    ],
    optionsEn: [
      q.options[0].en.slice(0, 220),
      q.options[1].en.slice(0, 220),
      q.options[2].en.slice(0, 220),
      q.options[3].en.slice(0, 220),
    ],
    correctIndex: q.correctIndex,
    explanationBn: q.explanation.bn.slice(0, 500),
    explanationEn: q.explanation.en.slice(0, 500),
    difficulty: q.difficulty,
    isHidden,
    isCustom,
  };
}

// Check if signed-in user is verified admin (either primary admin email or in /admins/{uid})
export async function checkIsAdminUser(uid: string, email?: string | null, emailVerified?: boolean): Promise<boolean> {
  if (!uid || !emailVerified) return false;
  if (email?.toLowerCase() === PRIMARY_ADMIN_EMAIL.toLowerCase()) return true;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

// ---------- Live Subscriptions (Public non-PII curriculum content) ----------
export function subscribePortalSettings(cb: (s: GlobalPortalSettings) => void): () => void {
  const ref = doc(db, 'settings', 'global');
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        const d = snap.data() as Partial<GlobalPortalSettings>;
        cb({
          passRatioPct: typeof d.passRatioPct === 'number' ? d.passRatioPct : DEFAULT_PORTAL_SETTINGS.passRatioPct,
          classesPerSemester:
            typeof d.classesPerSemester === 'number'
              ? d.classesPerSemester
              : DEFAULT_PORTAL_SETTINGS.classesPerSemester,
          breakRealSeconds:
            typeof d.breakRealSeconds === 'number'
              ? d.breakRealSeconds
              : DEFAULT_PORTAL_SETTINGS.breakRealSeconds,
          examQuestionCount:
            typeof d.examQuestionCount === 'number'
              ? d.examQuestionCount
              : DEFAULT_PORTAL_SETTINGS.examQuestionCount,
          collegeName: d.collegeName || DEFAULT_PORTAL_SETTINGS.collegeName,
          principalName: d.principalName || DEFAULT_PORTAL_SETTINGS.principalName,
          maintenanceMode: Boolean(d.maintenanceMode),
          maintenanceMessage: d.maintenanceMessage || DEFAULT_PORTAL_SETTINGS.maintenanceMessage,
          updatedAt: d.updatedAt ?? null,
        });
      } else {
        cb(DEFAULT_PORTAL_SETTINGS);
      }
    },
    (err) => {
      console.warn('Settings snapshot fallback:', err.message);
      cb(DEFAULT_PORTAL_SETTINGS);
    }
  );
}

export function subscribeCollegeLogo(cb: (logoDataUrl: string) => void): () => void {
  const ref = doc(db, 'settings', 'branding');
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        const val = (snap.data() as { logoDataUrl?: string }).logoDataUrl;
        if (typeof val === 'string' && /^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(val)) {
          cb(val);
          return;
        }
      }
      cb('');
    },
    (err) => {
      console.warn('Branding snapshot fallback:', err.message);
      cb('');
    }
  );
}

export async function saveCollegeLogo(logoDataUrl: string): Promise<void> {
  const safe = logoDataUrl.trim();
  if (
    safe !== '' &&
    (safe.length > 250000 || !/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(safe))
  ) {
    throw new Error('Logo must be a PNG or JPEG image under 180 KB after compression.');
  }
  const path = 'settings/branding';
  try {
    await setDoc(doc(db, 'settings', 'branding'), {
      logoDataUrl: safe,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function resizeLogoFileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const validMime = file.type === 'image/png' || file.type === 'image/jpeg';
    if (!validMime) {
      reject(new Error('শুধুমাত্র PNG বা JPEG ফরম্যাটের ছবি আপলোড করুন। (Only PNG or JPEG allowed.)'));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      reject(new Error('ছবির সাইজ ৫ MB-এর কম হতে হবে। (File must be under 5 MB.)'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('ছবি পড়া যায়নি।'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('বৈধ ছবি নয়।'));
      img.onload = () => {
        const tryEncode = (maxDim: number, forceJpeg: boolean, quality: number): string => {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) return '';
          if (forceJpeg) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, w, h);
          }
          ctx.drawImage(img, 0, 0, w, h);
          return forceJpeg
            ? canvas.toDataURL('image/jpeg', quality)
            : canvas.toDataURL('image/png');
        };

        const preferPng = file.type === 'image/png';
        let out = tryEncode(256, !preferPng, 0.88);
        if (out.length > 235000) out = tryEncode(220, true, 0.82);
        if (out.length > 235000) out = tryEncode(180, true, 0.72);
        if (!out || out.length > 248000) {
          reject(new Error('ছবিটি আরও ছোট করে আপলোড করুন।'));
          return;
        }
        resolve(out);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function subscribeManagedQuestions(cb: (rows: ManagedQuestionDoc[]) => void): () => void {
  const q = query(collection(db, 'questions'), limit(250));
  return onSnapshot(
    q,
    (snap) => {
      const list: ManagedQuestionDoc[] = [];
      snap.forEach((d) => list.push(d.data() as ManagedQuestionDoc));
      cb(list);
    },
    (err) => {
      console.warn('Questions snapshot fallback:', err.message);
      cb([]);
    }
  );
}

export function subscribeNotices(cb: (rows: CollegeNotice[]) => void): () => void {
  const q = query(collection(db, 'notices'), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const list: CollegeNotice[] = [];
      snap.forEach((d) => list.push(d.data() as CollegeNotice));
      list.sort((a, b) => (b.updatedAt?.toMillis?.() || 0) - (a.updatedAt?.toMillis?.() || 0));
      cb(list);
    },
    (err) => {
      console.warn('Notices snapshot fallback:', err.message);
      cb([]);
    }
  );
}

// ---------- Admin Write Operations ----------
export async function saveGlobalSettings(settings: Omit<GlobalPortalSettings, 'updatedAt'>): Promise<void> {
  const path = 'settings/global';
  try {
    await setDoc(doc(db, 'settings', 'global'), {
      passRatioPct: Math.min(90, Math.max(20, Math.round(settings.passRatioPct))),
      classesPerSemester: Math.min(10, Math.max(1, Math.round(settings.classesPerSemester))),
      breakRealSeconds: Math.min(300, Math.max(10, Math.round(settings.breakRealSeconds))),
      examQuestionCount: Math.min(15, Math.max(3, Math.round(settings.examQuestionCount))),
      collegeName: settings.collegeName.trim().slice(0, 140) || DEFAULT_PORTAL_SETTINGS.collegeName,
      principalName: settings.principalName.trim().slice(0, 100) || DEFAULT_PORTAL_SETTINGS.principalName,
      maintenanceMode: Boolean(settings.maintenanceMode),
      maintenanceMessage: settings.maintenanceMessage.trim().slice(0, 300),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveManagedQuestion(qDoc: Omit<ManagedQuestionDoc, 'updatedAt'>): Promise<void> {
  const safeId = sanitizeId(qDoc.id);
  const path = `questions/${safeId}`;
  try {
    await setDoc(doc(db, 'questions', safeId), {
      id: safeId,
      semester: qDoc.semester,
      subjectBn: qDoc.subjectBn.trim().slice(0, 120),
      subjectEn: (qDoc.subjectEn.trim() || qDoc.subjectBn.trim()).slice(0, 120),
      questionBn: qDoc.questionBn.trim().slice(0, 500),
      questionEn: (qDoc.questionEn.trim() || qDoc.questionBn.trim()).slice(0, 500),
      optionsBn: qDoc.optionsBn.map((o) => o.trim().slice(0, 220) || '—'),
      optionsEn: qDoc.optionsEn.map((o, i) => (o.trim() || qDoc.optionsBn[i].trim() || '—').slice(0, 220)),
      correctIndex: qDoc.correctIndex,
      explanationBn: qDoc.explanationBn.trim().slice(0, 500),
      explanationEn: (qDoc.explanationEn.trim() || qDoc.explanationBn.trim()).slice(0, 500),
      difficulty: qDoc.difficulty,
      isHidden: Boolean(qDoc.isHidden),
      isCustom: Boolean(qDoc.isCustom),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteManagedQuestionOverride(questionId: string): Promise<void> {
  const safeId = sanitizeId(questionId);
  const path = `questions/${safeId}`;
  try {
    await deleteDoc(doc(db, 'questions', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveNotice(
  notice: Omit<CollegeNotice, 'createdAt' | 'updatedAt'>,
  isExisting: boolean
): Promise<void> {
  const safeId = sanitizeId(notice.id);
  const path = `notices/${safeId}`;
  try {
    if (isExisting) {
      await updateDoc(doc(db, 'notices', safeId), {
        titleBn: notice.titleBn.trim().slice(0, 140),
        titleEn: (notice.titleEn.trim() || notice.titleBn.trim()).slice(0, 140),
        bodyBn: notice.bodyBn.trim().slice(0, 600),
        bodyEn: (notice.bodyEn.trim() || notice.bodyBn.trim()).slice(0, 600),
        active: Boolean(notice.active),
        priority: notice.priority,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'notices', safeId), {
        id: safeId,
        titleBn: notice.titleBn.trim().slice(0, 140),
        titleEn: (notice.titleEn.trim() || notice.titleBn.trim()).slice(0, 140),
        bodyBn: notice.bodyBn.trim().slice(0, 600),
        bodyEn: (notice.bodyEn.trim() || notice.bodyBn.trim()).slice(0, 600),
        active: Boolean(notice.active),
        priority: notice.priority,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteNotice(noticeId: string): Promise<void> {
  const safeId = sanitizeId(noticeId);
  const path = `notices/${safeId}`;
  try {
    await deleteDoc(doc(db, 'notices', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ---------- Student Results (No PII; Owner or Admin only) ----------
export async function syncStudentResultToCloud(save: PlayerSave): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const uid = user.uid;
  const path = `studentResults/${uid}`;
  const marks = computeOfficialMarks(save);
  const entries = Object.values(save.answeredQuestions);
  const accuracyPct =
    entries.length > 0
      ? Math.round((entries.filter((e) => e.correct).length / entries.length) * 100)
      : 0;
  try {
    await setDoc(doc(db, 'studentResults', uid), {
      uid,
      studentName: (save.playerName || 'Student').trim().slice(0, 80),
      rollNumber: (save.rollNumber || 'N/A').trim().slice(0, 40),
      gender: save.gender,
      currentSemester: (save.currentSemester || 1) as Semester,
      classesDoneInSem: Math.min(10, Math.max(0, save.classesDoneInSem || 0)),
      totalMarks: Math.min(2000, Math.max(0, marks.grandTotal)),
      totalCredits: Math.min(80, Math.max(0, marks.totalCredits)),
      accuracyPct: Math.min(100, Math.max(0, accuracyPct)),
      learningDesignsCount: Math.min(
        60,
        Math.max(0, save.learningDesignsCount ?? (save.govtSchoolDoneIds || []).length * 12)
      ),
      microSkillsCount: Math.min(5, Math.max(0, (save.microSkillsDone || []).length)),
      outreachCount: Math.min(4, Math.max(0, (save.outreachDoneIds || []).length)),
      optionalCourseId: (save.optionalCourseId || 'opt_guidance').slice(0, 40),
      level: Math.min(100, Math.max(1, save.level || 1)),
      xp: Math.min(1000000, Math.max(0, save.xp || 0)),
      examsPassedCount: Math.min(4, Math.max(0, save.semExamsPassed.length)),
      session: (save.session || '2025-2027').trim().slice(0, 20),
      onTimeCount: Math.min(500, Math.max(0, save.onTimeCount || 0)),
      lateCount: Math.min(500, Math.max(0, save.lateCount || 0)),
      missedClassesCount: Math.min(500, Math.max(0, save.missedClassesCount || 0)),
      loginStreak: Math.min(3650, Math.max(0, save.loginStreak || 0)),
      updatedAt: serverTimestamp(),
    });
    // Mirror non-PII summary into public cloud leaderboard
    await syncLeaderboardEntry(save);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function syncLeaderboardEntry(save: PlayerSave): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const uid = user.uid;
  const path = `leaderboard/${uid}`;
  const entries = Object.values(save.answeredQuestions);
  const accuracyPct =
    entries.length > 0
      ? Math.round((entries.filter((e) => e.correct).length / entries.length) * 100)
      : 0;
  try {
    await setDoc(doc(db, 'leaderboard', uid), {
      uid,
      rollNumber: (save.rollNumber || 'N/A').trim().slice(0, 40),
      studentName: (save.playerName || 'Student').trim().slice(0, 80),
      session: (save.session || '2025-2027').trim().slice(0, 20) || '2025-2027',
      currentSemester: (save.currentSemester || 1) as Semester,
      xp: Math.min(1000000, Math.max(0, save.xp || 0)),
      accuracyPct: Math.min(100, Math.max(0, accuracyPct)),
      onTimeCount: Math.min(500, Math.max(0, save.onTimeCount || 0)),
      loginStreak: Math.min(3650, Math.max(0, save.loginStreak || 0)),
      level: Math.min(100, Math.max(1, save.level || 1)),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchCloudLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const snap = await getDocs(query(collection(db, 'leaderboard'), limit(150)));
    const rows: LeaderboardEntry[] = [];
    snap.forEach((d) => rows.push(d.data() as LeaderboardEntry));
    rows.sort((a, b) => (b.xp || 0) - (a.xp || 0));
    return rows;
  } catch (err) {
    console.warn('Cloud leaderboard fallback:', err);
    return [];
  }
}

export async function fetchAllStudentResultsForAdmin(): Promise<StudentResultRecord[]> {
  const path = 'studentResults';
  try {
    const snap = await getDocs(query(collection(db, path), limit(200)));
    const rows: StudentResultRecord[] = [];
    snap.forEach((d) => rows.push(d.data() as StudentResultRecord));
    rows.sort((a, b) => (b.updatedAt?.toMillis?.() || 0) - (a.updatedAt?.toMillis?.() || 0));
    return rows;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteStudentResultForAdmin(uid: string): Promise<void> {
  const safeUid = sanitizeId(uid);
  const path = `studentResults/${safeUid}`;
  try {
    await deleteDoc(doc(db, 'studentResults', safeUid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
