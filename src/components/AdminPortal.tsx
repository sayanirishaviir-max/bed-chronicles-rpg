import { useEffect, useMemo, useState } from 'react';
import {
  ShieldCheck,
  LogOut,
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Save,
  Search,
  Download,
  RefreshCw,
  BookOpen,
  Settings2,
  Megaphone,
  Users,
  RotateCcw,
  Lock,
  ImagePlus,
  Upload,
  BarChart3,
} from 'lucide-react';
import {
  clearRuntimeRosterOverrides,
  getMergedAuthorizedStudents,
  getRuntimeRosterOverrideCount,
  saveRuntimeRosterOverrides,
  sha256Hex,
  AuthorizedStudentRecord,
} from '../game/authorizedStudents';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { auth } from '../services/firebaseClient';
import {
  checkIsAdminUser,
  CollegeNotice,
  DEFAULT_PORTAL_SETTINGS,
  deleteManagedQuestionOverride,
  deleteNotice,
  deleteStudentResultForAdmin,
  fetchAllStudentResultsForAdmin,
  GlobalPortalSettings,
  ManagedQuestionDoc,
  PRIMARY_ADMIN_EMAIL,
  questionToManagedDoc,
  resizeLogoFileToDataUrl,
  sanitizeId,
  saveCollegeLogo,
  saveGlobalSettings,
  saveManagedQuestion,
  saveNotice,
  StudentResultRecord,
} from '../services/portalService';
import { QUESTION_BANK } from '../game/questions';
import { Language, Semester } from '../game/types';

type AdminTab = 'qa' | 'settings' | 'notices' | 'students' | 'analytics';

interface AdminPortalProps {
  language: Language;
  onToggleLanguage: () => void;
  liveSettings: GlobalPortalSettings;
  collegeLogoUrl: string;
  liveQuestionDocs: ManagedQuestionDoc[];
  liveNotices: CollegeNotice[];
  onBackToStudentPortal: () => void;
}

function emptyQuestionDraft(sem: Semester = 1): ManagedQuestionDoc {
  return {
    id: `custom_s${sem}_${Date.now()}`,
    semester: sem,
    subjectBn: '',
    subjectEn: '',
    questionBn: '',
    questionEn: '',
    optionsBn: ['', '', '', ''],
    optionsEn: ['', '', '', ''],
    correctIndex: 0,
    explanationBn: '',
    explanationEn: '',
    difficulty: 'core',
    isHidden: false,
    isCustom: true,
  };
}

function emptyNoticeDraft(): CollegeNotice {
  return {
    id: `notice_${Date.now()}`,
    titleBn: '',
    titleEn: '',
    bodyBn: '',
    bodyEn: '',
    active: true,
    priority: 'info',
  };
}

export function AdminPortal({
  language,
  onToggleLanguage,
  liveSettings,
  collegeLogoUrl,
  liveQuestionDocs,
  liveNotices,
  onBackToStudentPortal,
}: AdminPortalProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [tab, setTab] = useState<AdminTab>('qa');
  const [banner, setBanner] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Q&A manager state
  const [semFilter, setSemFilter] = useState<0 | Semester>(0);
  const [qSearch, setQSearch] = useState('');
  const [editingQ, setEditingQ] = useState<ManagedQuestionDoc | null>(null);

  // Settings draft state
  const [settingsDraft, setSettingsDraft] = useState<GlobalPortalSettings>(liveSettings);

  // Notices draft state
  const [editingNotice, setEditingNotice] = useState<CollegeNotice | null>(null);
  const [editingNoticeIsExisting, setEditingNoticeIsExisting] = useState(false);

  // Student results state
  const [students, setStudents] = useState<StudentResultRecord[]>([]);
  const [studentSearch, setStudentSearch] = useState('');
  const [studentsLoaded, setStudentsLoaded] = useState(false);
  const [overrideCount, setOverrideCount] = useState(() => getRuntimeRosterOverrideCount());
  const [totalRosterCount, setTotalRosterCount] = useState(() => getMergedAuthorizedStudents().length);

  const notify = (kind: 'ok' | 'err', text: string) => {
    setBanner({ kind, text });
    window.setTimeout(() => {
      setBanner((prev) => (prev?.text === text ? null : prev));
    }, 3400);
  };

  useEffect(() => {
    setSettingsDraft(liveSettings);
  }, [liveSettings]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const ok = await checkIsAdminUser(u.uid, u.email, u.emailVerified);
        setIsAdmin(ok);
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loadStudents = async () => {
    setBusy(true);
    try {
      const rows = await fetchAllStudentResultsForAdmin();
      setStudents(rows);
      setStudentsLoaded(true);
    } catch (e) {
      notify('err', e instanceof Error ? e.message : 'Failed to load students');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (isAdmin && (tab === 'students' || tab === 'analytics') && !studentsLoaded) {
      void loadStudents();
    }
  }, [isAdmin, tab, studentsLoaded]);

  const handleAdminSignIn = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const res = await signInWithPopup(auth, provider);
      const ok = await checkIsAdminUser(res.user.uid, res.user.email, res.user.emailVerified);
      setIsAdmin(ok);
      if (!ok) {
        setAuthError(
          language === 'bn'
            ? `এই অ্যাকাউন্টটির (${res.user.email || 'unknown'}) অ্যাডমিন অনুমতি নেই। অনুগ্রহ করে ${PRIMARY_ADMIN_EMAIL} দিয়ে লগইন করুন।`
            : `Account ${res.user.email || ''} is not authorized as Admin. Please sign in with ${PRIMARY_ADMIN_EMAIL}.`
        );
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in cancelled.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setIsAdmin(false);
    setStudents([]);
    setStudentsLoaded(false);
  };

  // Merge built-in questions with Firestore overrides/custom docs for unified editing
  const overrideMap = useMemo(
    () => new Map(liveQuestionDocs.map((d) => [d.id, d])),
    [liveQuestionDocs]
  );

  const combinedQuestions = useMemo(() => {
    const builtInIds = new Set(QUESTION_BANK.map((q) => q.id));
    const list: Array<{ doc: ManagedQuestionDoc; isOverride: boolean; isBuiltIn: boolean }> = [];

    for (const base of QUESTION_BANK) {
      const ov = overrideMap.get(base.id);
      list.push({
        doc: ov ?? questionToManagedDoc(base, false, false),
        isOverride: Boolean(ov),
        isBuiltIn: true,
      });
    }
    for (const custom of liveQuestionDocs) {
      if (!builtInIds.has(custom.id)) {
        list.push({ doc: custom, isOverride: false, isBuiltIn: false });
      }
    }
    return list;
  }, [overrideMap, liveQuestionDocs]);

  const filteredQuestions = useMemo(() => {
    const needle = qSearch.trim().toLowerCase();
    return combinedQuestions.filter(({ doc }) => {
      if (semFilter !== 0 && doc.semester !== semFilter) return false;
      if (!needle) return true;
      return (
        doc.id.toLowerCase().includes(needle) ||
        doc.questionBn.toLowerCase().includes(needle) ||
        doc.questionEn.toLowerCase().includes(needle) ||
        doc.subjectBn.toLowerCase().includes(needle) ||
        doc.subjectEn.toLowerCase().includes(needle)
      );
    });
  }, [combinedQuestions, semFilter, qSearch]);

  const filteredStudents = useMemo(() => {
    const needle = studentSearch.trim().toLowerCase();
    if (!needle) return students;
    return students.filter(
      (s) =>
        s.studentName.toLowerCase().includes(needle) ||
        s.rollNumber.toLowerCase().includes(needle)
    );
  }, [students, studentSearch]);

  const handleSaveQuestion = async () => {
    if (!editingQ) return;
    if (!editingQ.questionBn.trim() && !editingQ.questionEn.trim()) {
      notify('err', language === 'bn' ? 'প্রশ্ন লেখা আবশ্যিক!' : 'Question text is required.');
      return;
    }
    if (editingQ.optionsBn.some((o, i) => !o.trim() && !editingQ.optionsEn[i].trim())) {
      notify('err', language === 'bn' ? '৪টি অপশনই পূরণ করুন!' : 'Please fill in all 4 options.');
      return;
    }
    setBusy(true);
    try {
      await saveManagedQuestion({
        ...editingQ,
        id: sanitizeId(editingQ.id),
        subjectBn: editingQ.subjectBn.trim() || 'সাধারণ বি.এড.',
        subjectEn: editingQ.subjectEn.trim() || 'General B.Ed.',
      });
      setEditingQ(null);
      notify(
        'ok',
        language === 'bn'
          ? 'প্রশ্নটি সংরক্ষিত হয়েছে ও সব ছাত্রের পোর্টালে লাইভ আপডেট হয়েছে!'
          : 'Question saved and synced live to all students!'
      );
    } catch (e) {
      notify('err', e instanceof Error ? e.message : 'Save failed');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleHideQuestion = async (row: ManagedQuestionDoc) => {
    setBusy(true);
    try {
      await saveManagedQuestion({ ...row, isHidden: !row.isHidden });
      notify(
        'ok',
        row.isHidden
          ? language === 'bn'
            ? 'প্রশ্নটি পুনরায় চালু করা হয়েছে।'
            : 'Question restored.'
          : language === 'bn'
            ? 'প্রশ্নটি ছাত্রদের কাছ থেকে লুকানো হয়েছে।'
            : 'Question hidden from students.'
      );
    } catch (e) {
      notify('err', e instanceof Error ? e.message : 'Update failed');
    } finally {
      setBusy(false);
    }
  };

  const handleRevertOrDeleteQuestion = async (row: ManagedQuestionDoc, isBuiltIn: boolean) => {
    setBusy(true);
    try {
      await deleteManagedQuestionOverride(row.id);
      notify(
        'ok',
        isBuiltIn
          ? language === 'bn'
            ? 'মূল ডিফল্ট প্রশ্নে ফিরিয়ে আনা হয়েছে।'
            : 'Reverted to default question.'
          : language === 'bn'
            ? 'কাস্টম প্রশ্নটি মুছে ফেলা হয়েছে।'
            : 'Custom question deleted.'
      );
    } catch (e) {
      notify('err', e instanceof Error ? e.message : 'Delete failed');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async () => {
    setBusy(true);
    try {
      await saveGlobalSettings(settingsDraft);
      notify(
        'ok',
        language === 'bn'
          ? 'কলেজ ও পরীক্ষার সেটিংস সব পোর্টালে লাইভ আপডেট হয়েছে!'
          : 'Global college & exam settings updated live!'
      );
    } catch (e) {
      notify('err', e instanceof Error ? e.message : 'Save failed');
    } finally {
      setBusy(false);
    }
  };

  const handleUploadLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await resizeLogoFileToDataUrl(file);
      await saveCollegeLogo(dataUrl);
      notify(
        'ok',
        language === 'bn'
          ? 'কলেজের লোগো আপলোড হয়েছে ও সব পোর্টালে লাইভ দেখাচ্ছে!'
          : 'College logo uploaded and live across all portals!'
      );
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Logo upload failed');
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveLogo = async () => {
    setBusy(true);
    try {
      await saveCollegeLogo('');
      notify(
        'ok',
        language === 'bn' ? 'কলেজের লোগো সরিয়ে ডিফল্ট সিল রাখা হয়েছে।' : 'Logo removed; default seal restored.'
      );
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Remove failed');
    } finally {
      setBusy(false);
    }
  };

  const handleUploadRosterCsv = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    try {
      const text = await file.text();
      const lines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length < 2) {
        notify('err', 'CSV needs a header row and at least 1 student row.');
        return;
      }
      const header = lines[0].split(',').map((h) => h.trim().toLowerCase().replace(/[^a-z0-9_]/g, ''));
      const findCol = (...names: string[]) => header.findIndex((h) => names.includes(h));
      const idIdx = findCol('college_id', 'collegeid', 'id', 'unique_id', 'roll');
      const nameIdx = findCol('name', 'student_name', 'studentname');
      const pwdIdx = findCol('password', 'pwd', 'pass');
      const sessIdx = findCol('session');
      const semIdx = findCol('semester', 'sem');
      const secIdx = findCol('section', 'sec');
      const statusIdx = findCol('status');

      if (idIdx < 0 || nameIdx < 0 || pwdIdx < 0) {
        notify('err', 'Required CSV columns: college_id, name, password (optional: session, semester, section, status).');
        return;
      }

      const parsed: AuthorizedStudentRecord[] = [];
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',').map((c) => c.trim().replace(/^"|"$/g, ''));
        const id = (cols[idIdx] || '').toUpperCase();
        const name = cols[nameIdx] || '';
        const pwd = cols[pwdIdx] || '';
        if (!id || !name || !pwd) continue;
        const session = (sessIdx >= 0 && cols[sessIdx]) || '2025-2027';
        const rawSem = Number(semIdx >= 0 ? cols[semIdx] : 1);
        const semester = ([1, 2, 3, 4].includes(rawSem) ? rawSem : 1) as 1 | 2 | 3 | 4;
        const section = (secIdx >= 0 && cols[secIdx]) || 'A';
        const status = (statusIdx >= 0 && cols[statusIdx]) || 'Active';
        const pwdHash = await sha256Hex(`bed_chronicles_v1:${id}:${pwd}`);
        parsed.push({ id, pwdHash, name: name.toUpperCase(), session, semester, section, status });
      }

      if (parsed.length === 0) {
        notify('err', 'No valid student rows found in CSV.');
        return;
      }

      const ovCount = saveRuntimeRosterOverrides(parsed);
      setOverrideCount(ovCount);
      setTotalRosterCount(getMergedAuthorizedStudents().length);
      notify('ok', `Imported ${parsed.length} student(s) safely with SHA-256 hashing! (${ovCount} local roster update(s) active)`);
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Roster CSV import failed');
    } finally {
      setBusy(false);
    }
  };

  const handleClearRosterOverrides = () => {
    clearRuntimeRosterOverrides();
    setOverrideCount(0);
    setTotalRosterCount(getMergedAuthorizedStudents().length);
    notify('ok', 'Cleared local roster CSV updates. Default allowlist restored.');
  };

  const handleSaveNotice = async () => {
    if (!editingNotice) return;
    if (!editingNotice.titleBn.trim() && !editingNotice.titleEn.trim()) {
      notify('err', language === 'bn' ? 'নোটিশের শিরোনাম লিখুন!' : 'Notice title is required.');
      return;
    }
    setBusy(true);
    try {
      await saveNotice(editingNotice, editingNoticeIsExisting);
      setEditingNotice(null);
      notify(
        'ok',
        language === 'bn'
          ? 'নোটিশ প্রকাশিত হয়েছে! ছাত্রদের স্ক্রিনে দেখা যাবে।'
          : 'Notice published live to Student Portal!'
      );
    } catch (e) {
      notify('err', e instanceof Error ? e.message : 'Save failed');
    } finally {
      setBusy(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'College Unique ID',
      'Student Name',
      'Session',
      'Semester',
      'Classes Done',
      'On Time',
      'Late',
      'Missed',
      'Login Streak',
      'Marks /2000',
      'Credits /80',
      'Accuracy %',
      'Learning Designs /60',
      'Micro-Skills /5',
      'Outreach /4',
      'Exams Passed',
      'Level',
      'XP',
    ];
    const rows = filteredStudents.map((s) =>
      [
        s.rollNumber,
        s.studentName,
        s.session || '',
        s.currentSemester,
        s.classesDoneInSem,
        s.onTimeCount ?? 0,
        s.lateCount ?? 0,
        s.missedClassesCount ?? 0,
        s.loginStreak ?? 0,
        s.totalMarks,
        s.totalCredits,
        s.accuracyPct,
        s.learningDesignsCount,
        s.microSkillsCount,
        s.outreachCount,
        s.examsPassedCount,
        s.level,
        s.xp,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bed-student-results-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ---------------- SIGN-IN / UNAUTHORIZED GATE ----------------
  if (!authReady) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-[#141C24] text-[#FAF7F0]">
        <div className="text-sm font-semibold text-[#FDE68A]">
          {language === 'bn' ? 'অ্যাডমিন পোর্টাল লোড হচ্ছে...' : 'Loading Admin Portal...'}
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-[#141C24] text-[#FAF7F0] p-4">
        <div className="w-full max-w-md rounded-2xl bg-[#1D2A38] border border-[#D9A441]/55 p-6 sm:p-8 shadow-2xl space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-xl bg-[#D9A441]/20 border border-[#D9A441] flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#FDE68A]" />
              </div>
              <div>
                <h1 className="font-display text-lg font-bold text-[#FAF7F0]">
                  {language === 'bn' ? 'অ্যাডমিন পোর্টাল' : 'Admin Portal'}
                </h1>
                <p className="text-[11px] text-[#CBD5E1]">
                  {language === 'bn' ? 'B.Ed. Chronicles নিয়ন্ত্রণ কক্ষ' : 'B.Ed. Chronicles Control Panel'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onBackToStudentPortal}
              className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {language === 'bn' ? 'ফিরুন' : 'Back'}
            </button>
          </div>

          <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
            {language === 'bn'
              ? 'প্রশ্নোত্তর (Q&A), পরীক্ষার পাস নম্বর, নোটিশ বোর্ড এবং ছাত্রছাত্রীদের রেজাল্ট পরিচালনা করতে অনুমোদিত অ্যাডমিন Google অ্যাকাউন্ট দিয়ে সাইন ইন করুন।'
              : 'Sign in with an authorized Admin Google account to manage Q&A, exam rules, college notices, and student results.'}
          </p>

          {authError && (
            <div className="rounded-xl bg-[#7F1D1D]/60 border border-[#FCA5A5]/60 p-3 text-xs text-[#FEE2E2]">
              {authError}
            </div>
          )}

          <button
            type="button"
            disabled={authBusy}
            onClick={handleAdminSignIn}
            className="gsi-material-button w-full"
          >
            <span className="gsi-material-button-content-wrapper">
              <span className="gsi-material-button-icon">
                <svg viewBox="0 0 48 48" className="w-5 h-5">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </span>
              <span>
                {authBusy
                  ? language === 'bn'
                    ? 'যাচাই হচ্ছে...'
                    : 'Verifying...'
                  : language === 'bn'
                    ? 'Google দিয়ে অ্যাডমিন লগইন'
                    : 'Sign in with Google (Admin)'}
              </span>
            </span>
          </button>

          {user && !isAdmin && (
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full min-h-[40px] rounded-xl border border-white/20 text-xs font-semibold text-[#CBD5E1] hover:bg-white/10 cursor-pointer"
            >
              {language === 'bn' ? 'অন্য অ্যাকাউন্ট দিয়ে চেষ্টা করুন' : 'Sign out & switch account'}
            </button>
          )}
        </div>
      </div>
    );
  }

  // ---------------- FULL ADMIN DASHBOARD ----------------
  const customCount = liveQuestionDocs.filter((d) => !QUESTION_BANK.some((b) => b.id === d.id)).length;
  const hiddenCount = liveQuestionDocs.filter((d) => d.isHidden).length;
  const activeNoticesCount = liveNotices.filter((n) => n.active).length;

  return (
    <div className="h-[100dvh] flex flex-col bg-[#F4F1EA] text-[#1C242B] overflow-hidden">
      {/* Top Admin Header */}
      <header className="shrink-0 bg-[#13202D] text-[#FAF7F0] border-b border-[#D9A441]/45 px-3 sm:px-6 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          {collegeLogoUrl ? (
            <img
              src={collegeLogoUrl}
              alt="College logo"
              className="h-9 w-9 rounded-lg object-cover border border-[#D9A441] bg-white shrink-0"
            />
          ) : (
            <div className="h-9 w-9 rounded-lg bg-[#D9A441]/20 border border-[#D9A441] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#FDE68A]" />
            </div>
          )}
          <div className="min-w-0">
            <h1 className="font-display text-sm sm:text-base font-bold truncate">
              {language === 'bn' ? 'অ্যাডমিন কন্ট্রোল পোর্টাল' : 'Admin Control Portal'}
            </h1>
            <p className="text-[11px] text-[#CBD5E1] truncate">{user.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="min-h-[36px] px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-[#FEF3C7] cursor-pointer"
          >
            {language === 'bn' ? 'EN' : 'বাং'}
          </button>
          <button
            type="button"
            onClick={onBackToStudentPortal}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg bg-[#D9A441] text-[#141C24] text-xs font-bold hover:bg-[#E8B857] cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {language === 'bn' ? 'স্টুডেন্ট পোর্টাল' : 'Student Portal'}
            </span>
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            title="Sign out"
            className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-[#FCA5A5]" />
          </button>
        </div>
      </header>

      {/* Tabs */}
      <nav className="shrink-0 bg-white border-b border-[#DFD6C2] px-3 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto">
        {(
          [
            {
              id: 'qa',
              icon: BookOpen,
              label: language === 'bn' ? `প্রশ্নোত্তর (${combinedQuestions.length})` : `Q&A Bank (${combinedQuestions.length})`,
            },
            {
              id: 'settings',
              icon: Settings2,
              label: language === 'bn' ? 'কলেজ ও পরীক্ষা সেটিংস' : 'Exam & Settings',
            },
            {
              id: 'notices',
              icon: Megaphone,
              label: language === 'bn' ? `নোটিশ (${activeNoticesCount})` : `Notices (${activeNoticesCount})`,
            },
            {
              id: 'students',
              icon: Users,
              label: language === 'bn' ? 'ছাত্রছাত্রী ও রেজাল্ট' : 'Students & Results',
            },
            {
              id: 'analytics',
              icon: BarChart3,
              label: 'Analytics',
            },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                tab === t.id
                  ? 'bg-[#1E3A5F] text-white'
                  : 'text-[#475569] hover:bg-[#EFE9DC]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </nav>

      {/* Notification Banner */}
      {banner && (
        <div
          className={`shrink-0 px-4 py-2 text-xs font-bold text-center ${
            banner.kind === 'ok'
              ? 'bg-[#059669] text-white'
              : 'bg-[#B91C1C] text-white'
          }`}
        >
          {banner.text}
        </div>
      )}

      {/* Main Scrollable Workspace */}
      <main className="flex-1 overflow-y-auto scroll-parchment p-3.5 sm:p-6">
        <div className="max-w-5xl mx-auto space-y-5">
          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="rounded-xl bg-white border border-[#D6CEBC] p-3">
              <div className="font-mono-num text-xl font-bold text-[#1E3A5F]">
                {combinedQuestions.length}
              </div>
              <div className="text-[11px] text-[#64748B]">
                {language === 'bn'
                  ? `মোট প্রশ্ন (${customCount} নতুন, ${hiddenCount} লুকানো)`
                  : `Questions (${customCount} new, ${hiddenCount} hidden)`}
              </div>
            </div>
            <div className="rounded-xl bg-white border border-[#D6CEBC] p-3">
              <div className="font-mono-num text-xl font-bold text-[#0F766E]">
                {liveSettings.passRatioPct}%
              </div>
              <div className="text-[11px] text-[#64748B]">
                {language === 'bn' ? 'পরীক্ষায় পাস নম্বর' : 'Exam Pass Mark'}
              </div>
            </div>
            <div className="rounded-xl bg-white border border-[#D6CEBC] p-3">
              <div className="font-mono-num text-xl font-bold text-[#9A3412]">
                {activeNoticesCount}
              </div>
              <div className="text-[11px] text-[#64748B]">
                {language === 'bn' ? 'সক্রিয় নোটিশ' : 'Active Notices'}
              </div>
            </div>
            <div className="rounded-xl bg-white border border-[#D6CEBC] p-3">
              <div className="font-mono-num text-xl font-bold text-[#15803D]">
                {studentsLoaded ? students.length : '—'}
              </div>
              <div className="text-[11px] text-[#64748B]">
                {language === 'bn' ? 'সিঙ্ক হওয়া ছাত্র' : 'Synced Students'}
              </div>
            </div>
          </div>

          {/* ===================== TAB 1: Q&A MANAGER ===================== */}
          {tab === 'qa' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {([0, 1, 2, 3, 4] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSemFilter(s)}
                      className={`min-h-[36px] px-3 rounded-lg text-xs font-bold cursor-pointer ${
                        semFilter === s
                          ? 'bg-[#C5902E] text-[#141C24]'
                          : 'bg-white border border-[#D6CEBC] text-[#475569]'
                      }`}
                    >
                      {s === 0 ? (language === 'bn' ? 'সব' : 'All') : `Sem ${s}`}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
                  <div className="relative flex-1 sm:w-56">
                    <Search className="w-4 h-4 text-[#94A3B8] absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={qSearch}
                      onChange={(e) => setQSearch(e.target.value)}
                      placeholder={language === 'bn' ? 'প্রশ্ন খুঁজুন...' : 'Search questions...'}
                      className="w-full min-h-[38px] pl-8 pr-3 rounded-lg bg-white border border-[#D6CEBC] text-xs"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingQ(emptyQuestionDraft(semFilter === 0 ? 1 : semFilter))}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg bg-[#1E3A5F] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    {language === 'bn' ? 'নতুন প্রশ্ন' : 'Add Q&A'}
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {filteredQuestions.map(({ doc: q, isOverride, isBuiltIn }) => (
                  <div
                    key={q.id}
                    className={`rounded-xl bg-white border p-4 space-y-2 ${
                      q.isHidden ? 'border-[#FCA5A5] opacity-65' : 'border-[#D6CEBC]'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-num text-[#64748B]">
                          <span className="font-bold text-[#1E3A5F]">Sem {q.semester}</span>
                          <span>· {q.id}</span>
                          <span>· {q.subjectBn || q.subjectEn}</span>
                          {!isBuiltIn && <span className="text-[#059669] font-bold">CUSTOM</span>}
                          {isBuiltIn && isOverride && (
                            <span className="text-[#B45309] font-bold">EDITED</span>
                          )}
                          {q.isHidden && <span className="text-[#B91C1C] font-bold">HIDDEN</span>}
                        </div>
                        <p className="text-sm font-bold text-[#14202E] mt-1">
                          {language === 'bn' ? q.questionBn : q.questionEn}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingQ({ ...q, optionsBn: [...q.optionsBn] as [string, string, string, string], optionsEn: [...q.optionsEn] as [string, string, string, string] })}
                          title="Edit"
                          className="h-9 w-9 rounded-lg bg-[#EFF6FF] text-[#1E3A5F] flex items-center justify-center cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleToggleHideQuestion(q)}
                          title={q.isHidden ? 'Unhide' : 'Hide'}
                          className="h-9 w-9 rounded-lg bg-[#FEF3C7] text-[#92400E] flex items-center justify-center cursor-pointer"
                        >
                          {q.isHidden ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                        {(isOverride || !isBuiltIn) && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleRevertOrDeleteQuestion(q, isBuiltIn)}
                            title={isBuiltIn ? 'Revert to default' : 'Delete custom question'}
                            className="h-9 w-9 rounded-lg bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center cursor-pointer"
                          >
                            {isBuiltIn ? <RotateCcw className="w-4 h-4" /> : <Trash2 className="w-4 h-4" />}
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                      {(language === 'bn' ? q.optionsBn : q.optionsEn).map((opt, idx) => (
                        <div
                          key={idx}
                          className={`rounded-lg px-2.5 py-1.5 border ${
                            idx === q.correctIndex
                              ? 'bg-[#ECFDF5] border-[#6EE7B7] font-bold text-[#065F46]'
                              : 'bg-[#FAF7F0] border-[#EFE9DC] text-[#475569]'
                          }`}
                        >
                          {String.fromCharCode(65 + idx)}. {opt}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===================== TAB 2: GLOBAL SETTINGS ===================== */}
          {tab === 'settings' && (
            <div className="rounded-2xl bg-white border border-[#D6CEBC] p-5 sm:p-6 space-y-5">
              <div>
                <h2 className="font-display text-lg font-bold text-[#14202E]">
                  {language === 'bn' ? 'কলেজ ও পরীক্ষার লাইভ সেটিংস' : 'Live College & Exam Settings'}
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {language === 'bn'
                    ? 'এখানে পরিবর্তন করে Save করলেই সব ছাত্রছাত্রীর গেমে সাথে সাথে কার্যকর হবে।'
                    : 'Changes saved here immediately take effect across the Student Portal.'}
                </p>
              </div>

              {/* College Logo Uploader (PNG / JPEG) */}
              <div className="rounded-xl bg-[#FAF7F0] border border-[#DFD6C2] p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="h-16 w-16 rounded-xl bg-white border border-[#C5902E]/70 flex items-center justify-center overflow-hidden shrink-0">
                    {collegeLogoUrl ? (
                      <img
                        src={collegeLogoUrl}
                        alt="College logo preview"
                        className="h-full w-full object-contain p-1"
                      />
                    ) : (
                      <ImagePlus className="w-6 h-6 text-[#94A3B8]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#14202E]">
                      {language === 'bn' ? 'কলেজের লোগো (PNG / JPEG)' : 'College Logo (PNG / JPEG)'}
                    </div>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {language === 'bn'
                        ? 'হোম স্ক্রিন, অ্যাডমিন পোর্টাল ও সার্টিফিকেটে দেখা যাবে (স্বয়ংক্রিয়ভাবে ছোট ও পরিষ্কার করে সেভ হবে)।'
                        : 'Shown on Title Screen, Admin Portal & Certificate (auto-resized cleanly).'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <label className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold hover:bg-[#274B7A] cursor-pointer">
                    <ImagePlus className="w-4 h-4" />
                    {language === 'bn' ? 'লোগো আপলোড' : 'Upload PNG/JPEG'}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,.png,.jpg,.jpeg"
                      disabled={busy}
                      onChange={handleUploadLogo}
                      className="sr-only"
                    />
                  </label>
                  {collegeLogoUrl && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleRemoveLogo}
                      className="min-h-[40px] px-3 rounded-xl border border-[#FCA5A5] text-[#B91C1C] text-xs font-bold hover:bg-[#FEF2F2] cursor-pointer"
                    >
                      {language === 'bn' ? 'সরান' : 'Remove'}
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1 text-xs font-bold text-[#334155]">
                  <span>{language === 'bn' ? 'কলেজের নাম' : 'College Name'}</span>
                  <input
                    type="text"
                    maxLength={140}
                    value={settingsDraft.collegeName}
                    onChange={(e) => setSettingsDraft((p) => ({ ...p, collegeName: e.target.value }))}
                    className="w-full min-h-[42px] px-3 rounded-lg border border-[#CBD5E1] font-normal text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-bold text-[#334155]">
                  <span>{language === 'bn' ? 'অধ্যক্ষের নাম' : 'Principal Name'}</span>
                  <input
                    type="text"
                    maxLength={100}
                    value={settingsDraft.principalName}
                    onChange={(e) => setSettingsDraft((p) => ({ ...p, principalName: e.target.value }))}
                    className="w-full min-h-[42px] px-3 rounded-lg border border-[#CBD5E1] font-normal text-sm"
                  />
                </label>

                <label className="space-y-1 text-xs font-bold text-[#334155]">
                  <span>{language === 'bn' ? 'পরীক্ষায় পাস নম্বর (%)' : 'Exam Pass Mark (%)'}</span>
                  <input
                    type="number"
                    min={20}
                    max={90}
                    value={settingsDraft.passRatioPct}
                    onChange={(e) => setSettingsDraft((p) => ({ ...p, passRatioPct: Number(e.target.value) || 40 }))}
                    className="w-full min-h-[42px] px-3 rounded-lg border border-[#CBD5E1] font-mono-num text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-bold text-[#334155]">
                  <span>{language === 'bn' ? 'প্রতি সেমিস্টারে ক্লাস সংখ্যা' : 'Classes per Semester'}</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={settingsDraft.classesPerSemester}
                    onChange={(e) => setSettingsDraft((p) => ({ ...p, classesPerSemester: Number(e.target.value) || 5 }))}
                    className="w-full min-h-[42px] px-3 rounded-lg border border-[#CBD5E1] font-mono-num text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-bold text-[#334155]">
                  <span>{language === 'bn' ? 'প্রতি পরীক্ষায় প্রশ্ন সংখ্যা' : 'Questions per Exam'}</span>
                  <input
                    type="number"
                    min={3}
                    max={15}
                    value={settingsDraft.examQuestionCount}
                    onChange={(e) => setSettingsDraft((p) => ({ ...p, examQuestionCount: Number(e.target.value) || 6 }))}
                    className="w-full min-h-[42px] px-3 rounded-lg border border-[#CBD5E1] font-mono-num text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-bold text-[#334155]">
                  <span>{language === 'bn' ? 'বিরতির সময় (রিয়েল সেকেন্ড)' : 'Break Timer (real seconds)'}</span>
                  <input
                    type="number"
                    min={10}
                    max={300}
                    value={settingsDraft.breakRealSeconds}
                    onChange={(e) => setSettingsDraft((p) => ({ ...p, breakRealSeconds: Number(e.target.value) || 40 }))}
                    className="w-full min-h-[42px] px-3 rounded-lg border border-[#CBD5E1] font-mono-num text-sm"
                  />
                </label>
              </div>

              <div className="rounded-xl bg-[#FEF3C7]/60 border border-[#FCD34D] p-4 space-y-3">
                <label className="flex items-center gap-2.5 text-sm font-bold text-[#78350F] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settingsDraft.maintenanceMode}
                    onChange={(e) => setSettingsDraft((p) => ({ ...p, maintenanceMode: e.target.checked }))}
                    className="h-4 w-4"
                  />
                  {language === 'bn'
                    ? 'রক্ষণাবেক্ষণ মোড (ছাত্রদের গেম সাময়িকভাবে বন্ধ রাখো)'
                    : 'Maintenance Mode (Pause Student Portal temporarily)'}
                </label>
                <input
                  type="text"
                  maxLength={300}
                  value={settingsDraft.maintenanceMessage}
                  onChange={(e) => setSettingsDraft((p) => ({ ...p, maintenanceMessage: e.target.value }))}
                  placeholder={language === 'bn' ? 'রক্ষণাবেক্ষণ বার্তা...' : 'Maintenance banner message...'}
                  className="w-full min-h-[40px] px-3 rounded-lg bg-white border border-[#F59E0B]/60 text-xs"
                />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSettingsDraft(DEFAULT_PORTAL_SETTINGS)}
                  className="min-h-[42px] px-4 rounded-xl border border-[#CBD5E1] text-xs font-bold text-[#475569] cursor-pointer"
                >
                  {language === 'bn' ? 'ডিফল্ট মান' : 'Reset Defaults'}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleSaveSettings}
                  className="inline-flex items-center gap-2 min-h-[42px] px-5 rounded-xl bg-[#0F766E] text-white text-xs font-bold hover:bg-[#0D625B] cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  {language === 'bn' ? 'সেটিংস সেভ করো' : 'Save Live Settings'}
                </button>
              </div>
            </div>
          )}

          {/* ===================== TAB 3: NOTICES ===================== */}
          {tab === 'notices' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#14202E]">
                  {language === 'bn' ? 'কলেজ নোটিশ বোর্ড' : 'College Notice Board'}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setEditingNoticeIsExisting(false);
                    setEditingNotice(emptyNoticeDraft());
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {language === 'bn' ? 'নতুন নোটিশ' : 'New Notice'}
                </button>
              </div>

              {liveNotices.length === 0 ? (
                <div className="rounded-xl bg-white border border-dashed border-[#CBD5E1] p-8 text-center text-xs text-[#64748B]">
                  {language === 'bn'
                    ? 'এখনো কোনো নোটিশ প্রকাশ করা হয়নি। “নতুন নোটিশ” বাটনে ক্লিক করে ছাত্রদের জন্য ঘোষণা দিন।'
                    : 'No notices published yet. Click “New Notice” to send a live announcement to students.'}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {liveNotices.map((n) => (
                    <div
                      key={n.id}
                      className="rounded-xl bg-white border border-[#D6CEBC] p-4 flex flex-wrap items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-2 text-[11px] font-bold">
                          <span className={n.active ? 'text-[#059669]' : 'text-[#94A3B8]'}>
                            {n.active ? (language === 'bn' ? 'সক্রিয়' : 'ACTIVE') : language === 'bn' ? 'বন্ধ' : 'PAUSED'}
                          </span>
                          <span className="text-[#9A3412] uppercase">{n.priority}</span>
                        </div>
                        <h3 className="text-sm font-bold text-[#14202E]">
                          {language === 'bn' ? n.titleBn : n.titleEn}
                        </h3>
                        <p className="text-xs text-[#475569]">
                          {language === 'bn' ? n.bodyBn : n.bodyEn}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoticeIsExisting(true);
                            setEditingNotice({ ...n });
                          }}
                          className="h-9 w-9 rounded-lg bg-[#EFF6FF] text-[#1E3A5F] flex items-center justify-center cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={async () => {
                            setBusy(true);
                            try {
                              await deleteNotice(n.id);
                              notify('ok', language === 'bn' ? 'নোটিশ মুছে ফেলা হয়েছে।' : 'Notice deleted.');
                            } finally {
                              setBusy(false);
                            }
                          }}
                          className="h-9 w-9 rounded-lg bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ===================== TAB 4: STUDENTS & RESULTS ===================== */}
          {tab === 'students' && (
            <div className="space-y-4">
              {/* Authorized Student Roster CSV Uploader */}
              <div className="rounded-xl bg-[#FAF7F0] border border-[#DFD6C2] p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#14202E]">
                    Student Allowlist CSV Upload ({totalRosterCount} authorized)
                  </div>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    CSV format: <code>college_id,name,password,session,semester,section,status</code> — পাসওয়ার্ড সরাসরি ব্রাউজারে SHA-256 হ্যাশ হয়ে সুরক্ষিত থাকে।
                    {overrideCount > 0 ? ` (${overrideCount} uploaded override(s) active)` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <label className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg bg-[#1E3A5F] text-white text-xs font-bold hover:bg-[#274B7A] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Upload CSV
                    <input
                      type="file"
                      accept=".csv,text/csv"
                      disabled={busy}
                      onChange={handleUploadRosterCsv}
                      className="sr-only"
                    />
                  </label>
                  {overrideCount > 0 && (
                    <button
                      type="button"
                      onClick={handleClearRosterOverrides}
                      className="min-h-[38px] px-3 rounded-lg border border-[#FCA5A5] text-[#B91C1C] text-xs font-bold hover:bg-[#FEF2F2] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="relative flex-1 min-w-[200px] sm:max-w-xs">
                  <Search className="w-4 h-4 text-[#94A3B8] absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Search name or College ID (e.g. 12527001)..."
                    className="w-full min-h-[38px] pl-8 pr-3 rounded-lg bg-white border border-[#D6CEBC] text-xs"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={loadStudents}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg bg-white border border-[#D6CEBC] text-xs font-bold cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Refresh
                  </button>
                  <button
                    type="button"
                    disabled={filteredStudents.length === 0}
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg bg-[#0F766E] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export Report CSV
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-[#D6CEBC] overflow-x-auto">
                <table className="w-full min-w-[680px] text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#F5EFE6] border-b border-[#D6CEBC] text-left text-[#475569]">
                      <th className="py-2.5 px-3 font-bold">College ID</th>
                      <th className="py-2.5 px-3 font-bold">Student</th>
                      <th className="py-2.5 px-2.5 font-bold text-right">Sem</th>
                      <th className="py-2.5 px-2.5 font-bold text-right">Marks</th>
                      <th className="py-2.5 px-2.5 font-bold text-right">Cr /80</th>
                      <th className="py-2.5 px-2.5 font-bold text-right">Acc %</th>
                      <th className="py-2.5 px-2.5 font-bold text-right">LD /60</th>
                      <th className="py-2.5 px-2.5 font-bold text-right">MT /5</th>
                      <th className="py-2.5 px-3 font-bold text-right">Del</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE9DC] tabular-nums">
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="py-8 text-center text-[#64748B]">
                          {language === 'bn'
                            ? 'কোনো সিঙ্ক হওয়া ছাত্রের তথ্য পাওয়া যায়নি।'
                            : 'No synced student results yet. Students appear here once they sync via Cloud/Google sign-in.'}
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((s) => (
                        <tr key={s.uid} className="hover:bg-[#FAF7F0]">
                          <td className="py-2.5 px-3 font-mono-num font-bold text-[#1E3A5F]">{s.rollNumber}</td>
                          <td className="py-2.5 px-3 font-semibold">{s.studentName}</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num">{s.currentSemester}</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num font-bold">{s.totalMarks}/2000</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num">{s.totalCredits}/80</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num">{s.accuracyPct}%</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num">{s.learningDesignsCount}</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num">{s.microSkillsCount}</td>
                          <td className="py-2.5 px-3 text-right">
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteStudentResultForAdmin(s.uid);
                                setStudents((prev) => prev.filter((r) => r.uid !== s.uid));
                              }}
                              className="p-1.5 rounded-lg text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ===================== TAB 5: ANALYTICS & ATTENDANCE CHARTS ===================== */}
          {tab === 'analytics' && (() => {
            const total = students.length;
            const semCounts = [1, 2, 3, 4].map((sem) => ({
              label: `Sem ${sem}`,
              count: students.filter((s) => s.currentSemester === sem).length,
            }));
            const maxSem = Math.max(1, ...semCounts.map((x) => x.count));

            const onTimeTot = students.reduce((a, s) => a + (s.onTimeCount || 0), 0);
            const lateTot = students.reduce((a, s) => a + (s.lateCount || 0), 0);
            const missTot = students.reduce((a, s) => a + (s.missedClassesCount || 0), 0);
            const maxAtt = Math.max(1, onTimeTot, lateTot, missTot);

            const avgAcc =
              total > 0 ? Math.round(students.reduce((a, s) => a + (s.accuracyPct || 0), 0) / total) : 0;
            const avgStreak =
              total > 0 ? (students.reduce((a, s) => a + (s.loginStreak || 0), 0) / total).toFixed(1) : '0.0';
            const accBands = [
              { label: '0–39%', color: '#EF4444', count: students.filter((s) => s.accuracyPct < 40).length },
              { label: '40–69%', color: '#F59E0B', count: students.filter((s) => s.accuracyPct >= 40 && s.accuracyPct < 70).length },
              { label: '70–100%', color: '#10B981', count: students.filter((s) => s.accuracyPct >= 70).length },
            ];
            const maxBand = Math.max(1, ...accBands.map((b) => b.count));

            return (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#14202E]">
                      Real-Time Student Analytics & Attendance
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      {total > 0
                        ? `Live metrics aggregated from ${total} synced student record(s)`
                        : 'No synced student records yet — charts populate automatically as students sync.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={loadStudents}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg bg-white border border-[#D6CEBC] text-xs font-bold cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Refresh
                    </button>
                    <button
                      type="button"
                      disabled={students.length === 0}
                      onClick={handleExportCsv}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg bg-[#0F766E] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export Attendance CSV
                    </button>
                  </div>
                </div>

                {/* KPI Summary Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5">
                    <div className="font-mono-num text-xl font-bold text-[#1E3A5F]">{total}</div>
                    <div className="text-[11px] text-[#64748B]">Synced Students</div>
                  </div>
                  <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5">
                    <div className="font-mono-num text-xl font-bold text-[#059669]">{avgAcc}%</div>
                    <div className="text-[11px] text-[#64748B]">Average Accuracy</div>
                  </div>
                  <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5">
                    <div className="font-mono-num text-xl font-bold text-[#B45309]">{avgStreak}d</div>
                    <div className="text-[11px] text-[#64748B]">Avg Login Streak</div>
                  </div>
                  <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5">
                    <div className="font-mono-num text-xl font-bold text-[#0F766E]">{onTimeTot}</div>
                    <div className="text-[11px] text-[#64748B]">Total On-Time Joins</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Semester Distribution Bar Chart */}
                  <div className="rounded-xl bg-white border border-[#D6CEBC] p-5 space-y-3">
                    <h3 className="text-sm font-bold text-[#14202E]">Semester Distribution</h3>
                    <div className="space-y-3">
                      {semCounts.map((s) => (
                        <div key={s.label} className="space-y-1">
                          <div className="flex justify-between text-xs font-mono-num">
                            <span className="font-bold text-[#334155]">{s.label}</span>
                            <span className="text-[#1E3A5F] font-bold">{s.count}</span>
                          </div>
                          <div className="h-3 rounded-full bg-[#EFE9DC] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#1E3A5F] transition-all"
                              style={{ width: `${Math.round((s.count / maxSem) * 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Attendance Breakdown Bar Chart */}
                  <div className="rounded-xl bg-white border border-[#D6CEBC] p-5 space-y-3">
                    <h3 className="text-sm font-bold text-[#14202E]">Class Attendance Totals</h3>
                    <div className="space-y-3">
                      {[
                        { label: 'On Time', val: onTimeTot, color: '#059669' },
                        { label: 'Late Entry', val: lateTot, color: '#D97706' },
                        { label: 'Missed Class', val: missTot, color: '#DC2626' },
                      ].map((row) => (
                        <div key={row.label} className="space-y-1">
                          <div className="flex justify-between text-xs font-mono-num">
                            <span className="font-bold text-[#334155]">{row.label}</span>
                            <span className="font-bold" style={{ color: row.color }}>
                              {row.val}
                            </span>
                          </div>
                          <div className="h-3 rounded-full bg-[#EFE9DC] overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${Math.round((row.val / maxAtt) * 100)}%`,
                                backgroundColor: row.color,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Accuracy Distribution Chart */}
                <div className="rounded-xl bg-white border border-[#D6CEBC] p-5 space-y-3">
                  <h3 className="text-sm font-bold text-[#14202E]">Accuracy Performance Bands</h3>
                  <div className="grid grid-cols-3 gap-4 items-end h-36 pt-2">
                    {accBands.map((b) => (
                      <div key={b.label} className="flex flex-col items-center justify-end h-full gap-1.5">
                        <span className="font-mono-num text-xs font-bold text-[#14202E]">{b.count}</span>
                        <div className="w-full max-w-[84px] rounded-t-lg bg-[#EFE9DC] h-24 flex items-end overflow-hidden">
                          <div
                            className="w-full rounded-t-lg transition-all"
                            style={{
                              height: `${Math.round((b.count / maxBand) * 100)}%`,
                              backgroundColor: b.color,
                            }}
                          />
                        </div>
                        <span className="text-[11px] font-bold text-[#475569]">{b.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </main>

      {/* ===================== Q&A EDITOR MODAL ===================== */}
      {editingQ && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3">
          <div className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E] p-5 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#1E3A5F]">
              {language === 'bn' ? 'প্রশ্নোত্তর সম্পাদনা / নতুন প্রশ্ন' : 'Add / Edit Question'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1 font-bold">
                <span>Semester</span>
                <select
                  value={editingQ.semester}
                  onChange={(e) => setEditingQ((p) => (p ? { ...p, semester: Number(e.target.value) as Semester } : p))}
                  className="w-full min-h-[38px] px-2.5 rounded-lg bg-white border border-[#CBD5E1]"
                >
                  <option value={1}>Semester 1</option>
                  <option value={2}>Semester 2</option>
                  <option value={3}>Semester 3</option>
                  <option value={4}>Semester 4</option>
                </select>
              </label>
              <label className="space-y-1 font-bold">
                <span>Difficulty</span>
                <select
                  value={editingQ.difficulty}
                  onChange={(e) =>
                    setEditingQ((p) =>
                      p ? { ...p, difficulty: e.target.value as 'core' | 'applied' | 'mastery' } : p
                    )
                  }
                  className="w-full min-h-[38px] px-2.5 rounded-lg bg-white border border-[#CBD5E1]"
                >
                  <option value="core">Core</option>
                  <option value="applied">Applied</option>
                  <option value="mastery">Mastery</option>
                </select>
              </label>
              <label className="space-y-1 font-bold">
                <span>Correct Answer</span>
                <select
                  value={editingQ.correctIndex}
                  onChange={(e) =>
                    setEditingQ((p) =>
                      p ? { ...p, correctIndex: Number(e.target.value) as 0 | 1 | 2 | 3 } : p
                    )
                  }
                  className="w-full min-h-[38px] px-2.5 rounded-lg bg-white border border-[#CBD5E1]"
                >
                  <option value={0}>Option A (1st)</option>
                  <option value={1}>Option B (2nd)</option>
                  <option value={2}>Option C (3rd)</option>
                  <option value={3}>Option D (4th)</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1 font-bold">
                <span>Subject (বাংলা)</span>
                <input
                  type="text"
                  maxLength={120}
                  value={editingQ.subjectBn}
                  onChange={(e) => setEditingQ((p) => (p ? { ...p, subjectBn: e.target.value } : p))}
                  className="w-full min-h-[38px] px-3 rounded-lg bg-white border border-[#CBD5E1] font-normal"
                />
              </label>
              <label className="space-y-1 font-bold">
                <span>Subject (English)</span>
                <input
                  type="text"
                  maxLength={120}
                  value={editingQ.subjectEn}
                  onChange={(e) => setEditingQ((p) => (p ? { ...p, subjectEn: e.target.value } : p))}
                  className="w-full min-h-[38px] px-3 rounded-lg bg-white border border-[#CBD5E1] font-normal"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1 font-bold">
                <span>Question (বাংলা)</span>
                <textarea
                  rows={2}
                  maxLength={500}
                  value={editingQ.questionBn}
                  onChange={(e) => setEditingQ((p) => (p ? { ...p, questionBn: e.target.value } : p))}
                  className="w-full p-2.5 rounded-lg bg-white border border-[#CBD5E1] font-normal"
                />
              </label>
              <label className="space-y-1 font-bold">
                <span>Question (English)</span>
                <textarea
                  rows={2}
                  maxLength={500}
                  value={editingQ.questionEn}
                  onChange={(e) => setEditingQ((p) => (p ? { ...p, questionEn: e.target.value } : p))}
                  className="w-full p-2.5 rounded-lg bg-white border border-[#CBD5E1] font-normal"
                />
              </label>
            </div>

            <div className="space-y-2 text-xs">
              <div className="font-bold">Options A–D (বাংলা | English)</div>
              {[0, 1, 2, 3].map((idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    maxLength={220}
                    placeholder={`${String.fromCharCode(65 + idx)} (বাংলা)`}
                    value={editingQ.optionsBn[idx]}
                    onChange={(e) =>
                      setEditingQ((p) => {
                        if (!p) return p;
                        const next = [...p.optionsBn] as [string, string, string, string];
                        next[idx] = e.target.value;
                        return { ...p, optionsBn: next };
                      })
                    }
                    className="min-h-[36px] px-3 rounded-lg bg-white border border-[#CBD5E1]"
                  />
                  <input
                    type="text"
                    maxLength={220}
                    placeholder={`${String.fromCharCode(65 + idx)} (English)`}
                    value={editingQ.optionsEn[idx]}
                    onChange={(e) =>
                      setEditingQ((p) => {
                        if (!p) return p;
                        const next = [...p.optionsEn] as [string, string, string, string];
                        next[idx] = e.target.value;
                        return { ...p, optionsEn: next };
                      })
                    }
                    className="min-h-[36px] px-3 rounded-lg bg-white border border-[#CBD5E1]"
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1 font-bold">
                <span>Explanation (বাংলা)</span>
                <textarea
                  rows={2}
                  maxLength={500}
                  value={editingQ.explanationBn}
                  onChange={(e) => setEditingQ((p) => (p ? { ...p, explanationBn: e.target.value } : p))}
                  className="w-full p-2.5 rounded-lg bg-white border border-[#CBD5E1] font-normal"
                />
              </label>
              <label className="space-y-1 font-bold">
                <span>Explanation (English)</span>
                <textarea
                  rows={2}
                  maxLength={500}
                  value={editingQ.explanationEn}
                  onChange={(e) => setEditingQ((p) => (p ? { ...p, explanationEn: e.target.value } : p))}
                  className="w-full p-2.5 rounded-lg bg-white border border-[#CBD5E1] font-normal"
                />
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingQ(null)}
                className="min-h-[40px] px-4 rounded-xl border border-[#CBD5E1] text-xs font-bold cursor-pointer"
              >
                {language === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleSaveQuestion}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-5 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold cursor-pointer"
              >
                <Save className="w-4 h-4" />
                {language === 'bn' ? 'সংরক্ষণ করুন' : 'Save Live'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== NOTICE EDITOR MODAL ===================== */}
      {editingNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3">
          <div className="w-full max-w-lg rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E] p-5 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#1E3A5F]">
              {editingNoticeIsExisting
                ? language === 'bn'
                  ? 'নোটিশ সম্পাদনা'
                  : 'Edit Notice'
                : language === 'bn'
                  ? 'নতুন কলেজ নোটিশ'
                  : 'New College Notice'}
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1 font-bold">
                <span>Priority</span>
                <select
                  value={editingNotice.priority}
                  onChange={(e) =>
                    setEditingNotice((p) =>
                      p ? { ...p, priority: e.target.value as 'info' | 'exam' | 'urgent' } : p
                    )
                  }
                  className="w-full min-h-[38px] px-2.5 rounded-lg bg-white border border-[#CBD5E1]"
                >
                  <option value="info">Info</option>
                  <option value="exam">Exam</option>
                  <option value="urgent">Urgent</option>
                </select>
              </label>
              <label className="flex items-center gap-2 font-bold pt-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingNotice.active}
                  onChange={(e) =>
                    setEditingNotice((p) => (p ? { ...p, active: e.target.checked } : p))
                  }
                  className="h-4 w-4"
                />
                {language === 'bn' ? 'সক্রিয় রাখো' : 'Active'}
              </label>
            </div>

            <div className="space-y-2.5 text-xs">
              <label className="block space-y-1 font-bold">
                <span>Title (বাংলা)</span>
                <input
                  type="text"
                  maxLength={140}
                  value={editingNotice.titleBn}
                  onChange={(e) => setEditingNotice((p) => (p ? { ...p, titleBn: e.target.value } : p))}
                  className="w-full min-h-[38px] px-3 rounded-lg bg-white border border-[#CBD5E1] font-normal"
                />
              </label>
              <label className="block space-y-1 font-bold">
                <span>Title (English)</span>
                <input
                  type="text"
                  maxLength={140}
                  value={editingNotice.titleEn}
                  onChange={(e) => setEditingNotice((p) => (p ? { ...p, titleEn: e.target.value } : p))}
                  className="w-full min-h-[38px] px-3 rounded-lg bg-white border border-[#CBD5E1] font-normal"
                />
              </label>
              <label className="block space-y-1 font-bold">
                <span>Message (বাংলা)</span>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={editingNotice.bodyBn}
                  onChange={(e) => setEditingNotice((p) => (p ? { ...p, bodyBn: e.target.value } : p))}
                  className="w-full p-2.5 rounded-lg bg-white border border-[#CBD5E1] font-normal"
                />
              </label>
              <label className="block space-y-1 font-bold">
                <span>Message (English)</span>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={editingNotice.bodyEn}
                  onChange={(e) => setEditingNotice((p) => (p ? { ...p, bodyEn: e.target.value } : p))}
                  className="w-full p-2.5 rounded-lg bg-white border border-[#CBD5E1] font-normal"
                />
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingNotice(null)}
                className="min-h-[40px] px-4 rounded-xl border border-[#CBD5E1] text-xs font-bold cursor-pointer"
              >
                {language === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleSaveNotice}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-5 rounded-xl bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
              >
                <Save className="w-4 h-4" />
                {language === 'bn' ? 'প্রকাশ করো' : 'Publish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
