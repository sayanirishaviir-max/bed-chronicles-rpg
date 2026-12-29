import { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  X,
  FileSpreadsheet,
  Download,
  CheckCircle2,
  ExternalLink,
  LogOut,
  AlertCircle,
  Loader2,
  Plus,
} from 'lucide-react';
import { sfx } from '../game/audio';
import { buildExportPayload, downloadCsvBackup } from '../game/storage';
import { PlayerSave, QuestDef } from '../game/types';
import {
  googleSignInForSheets,
  googleSignOut,
  initGoogleAuth,
  clearCachedSheetsToken,
} from '../services/googleAuth';
import {
  appendStudentResult,
  createResultsSpreadsheet,
  fetchSpreadsheetMeta,
  SheetsAuthError,
  SpreadsheetMeta,
} from '../services/googleSheets';

interface SheetsExportModalProps {
  save: PlayerSave;
  quests: QuestDef[];
  onSaveSheetMeta: (sheetId: string, sheetUrl: string, syncedAt: string) => void;
  onUpdateRollNumber: (roll: string, name: string) => void;
  onClose: () => void;
}

export function SheetsExportModal({
  save,
  quests,
  onSaveSheetMeta,
  onUpdateRollNumber,
  onClose,
}: SheetsExportModalProps) {
  const lang = save.language;
  const [rollDraft, setRollDraft] = useState(save.rollNumber);
  const [nameDraft, setNameDraft] = useState(save.playerName);

  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const [sheetInput, setSheetInput] = useState(save.lastSheetUrl || save.lastSheetId || '');
  const [sheetMeta, setSheetMeta] = useState<SpreadsheetMeta | null>(null);
  const [selectedTab, setSelectedTab] = useState('');

  const [busyMsg, setBusyMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Explicit user confirmation state before mutating/appending or creating a sheet
  const [confirmMode, setConfirmMode] = useState<'none' | 'create' | 'append'>('none');

  const livePayload = buildExportPayload(
    { ...save, rollNumber: rollDraft.trim().toUpperCase() || save.rollNumber, playerName: nameDraft.trim() || save.playerName },
    quests
  );

  useEffect(() => {
    const unsub = initGoogleAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setIsCheckingAuth(false);
      }
    );
    return unsub;
  }, []);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const res = await googleSignInForSheets();
      setUser(res.user);
      setToken(res.accessToken);
      if (save.lastSheetId) {
        try {
          const meta = await fetchSpreadsheetMeta(res.accessToken, save.lastSheetId);
          setSheetMeta(meta);
          setSelectedTab(meta.sheetTitles[0] || '');
        } catch {
          // User can select or create sheet manually
        }
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'bn'
            ? 'Google সাইন-ইন বাতিল হয়েছে বা ব্লক করা হয়েছে।'
            : 'Sign-in was cancelled or blocked. Please allow pop-ups and try again.'
      );
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await googleSignOut();
    setUser(null);
    setToken(null);
    setSheetMeta(null);
    setSelectedTab('');
  };

  const handleAuthError = (err: unknown) => {
    if (err instanceof SheetsAuthError) {
      clearCachedSheetsToken();
      setToken(null);
      setUser(null);
      setErrorMsg(
        lang === 'bn'
          ? 'সেশন শেষ হয়েছে। পুনরায় Google দিয়ে সাইন-ইন করো।'
          : 'Your session expired. Please sign in with Google again.'
      );
      return;
    }
    setErrorMsg(err instanceof Error ? err.message : 'Operation failed.');
  };

  const handleLoadExistingSheet = async () => {
    if (!token) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    setBusyMsg(lang === 'bn' ? 'শিট যাচাই করা হচ্ছে...' : 'Loading spreadsheet metadata...');
    try {
      const meta = await fetchSpreadsheetMeta(token, sheetInput);
      setSheetMeta(meta);
      setSelectedTab(meta.sheetTitles[0] || '');
      setSuccessMsg(
        lang === 'bn'
          ? `শিট যুক্ত হয়েছে: ${meta.title}`
          : `Connected to "${meta.title}"`
      );
    } catch (err) {
      handleAuthError(err);
    } finally {
      setBusyMsg(null);
    }
  };

  const executeCreateSheet = async () => {
    if (!token) return;
    setConfirmMode('none');
    setErrorMsg(null);
    setSuccessMsg(null);
    setBusyMsg(lang === 'bn' ? 'নতুন Google Sheet তৈরি হচ্ছে...' : 'Creating spreadsheet...');
    try {
      const meta = await createResultsSpreadsheet(token, 'B.Ed. Chronicles Results');
      setSheetMeta(meta);
      setSheetInput(meta.spreadsheetUrl);
      const tab = meta.sheetTitles[0] || 'Results';
      setSelectedTab(tab);

      // Immediately save student's own confirmed row
      onUpdateRollNumber(livePayload.rollNumber, livePayload.studentName);
      await appendStudentResult(token, meta.spreadsheetId, tab, livePayload);
      const nowStr = new Date().toLocaleString('en-IN');
      onSaveSheetMeta(meta.spreadsheetId, meta.spreadsheetUrl, nowStr);
      sfx.sheetSent();
      setSuccessMsg(
        lang === 'bn'
          ? `নতুন শিট তৈরি করে রোল ${livePayload.rollNumber}-এর রেজাল্ট পাঠানো হয়েছে!`
          : `Created "${meta.title}" and recorded Roll ${livePayload.rollNumber}!`
      );
    } catch (err) {
      handleAuthError(err);
    } finally {
      setBusyMsg(null);
    }
  };

  const executeAppendResult = async () => {
    if (!token || !sheetMeta || !selectedTab) return;
    setConfirmMode('none');
    setErrorMsg(null);
    setSuccessMsg(null);
    setBusyMsg(lang === 'bn' ? 'Google Sheets-এ ফলাফল পাঠানো হচ্ছে...' : 'Sending result row...');
    try {
      onUpdateRollNumber(livePayload.rollNumber, livePayload.studentName);
      const res = await appendStudentResult(
        token,
        sheetMeta.spreadsheetId,
        selectedTab,
        livePayload
      );
      const nowStr = new Date().toLocaleString('en-IN');
      onSaveSheetMeta(sheetMeta.spreadsheetId, sheetMeta.spreadsheetUrl, nowStr);
      sfx.sheetSent();
      setSuccessMsg(
        lang === 'bn'
          ? `সফলভাবে পাঠানো হয়েছে (${res.updatedRange}) — রোল ${livePayload.rollNumber}!`
          : `Result saved to ${res.updatedRange} for Roll ${livePayload.rollNumber}!`
      );
    } catch (err) {
      handleAuthError(err);
    } finally {
      setBusyMsg(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B121B]/75 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/60 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 bg-[#0F4C45] text-[#FAF7F0]">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileSpreadsheet className="w-5 h-5 text-[#A7F3D0] shrink-0" />
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-lg font-bold truncate">
                {lang === 'bn' ? 'Google Sheets-এ রেজাল্ট পাঠাও' : 'Export Results to Google Sheets'}
              </h3>
              <p className="text-[11px] text-[#D1FAE5]">
                {lang === 'bn' ? 'রোল নম্বর, সেমিস্টার অগ্রগতি ও গ্রেড সহ' : 'Includes Roll Number, Semester Progress & Grade'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-[#D1FAE5] hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-6 space-y-4">
          {/* Student Roll Number & Transcript Preview */}
          <div className="rounded-xl bg-white border border-[#D6CEBC] p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="block text-[11px] font-bold text-[#475569] mb-1">
                  {lang === 'bn' ? 'রোল নম্বর' : 'Roll Number'}
                </span>
                <input
                  type="text"
                  value={rollDraft}
                  onChange={(e) => setRollDraft(e.target.value)}
                  className="w-full min-h-[42px] px-3 rounded-lg bg-[#FAF7F0] border border-[#CBD5E1] font-mono-num text-sm text-[#14202E] focus:outline-none focus:border-[#0F766E]"
                />
              </label>
              <label className="block">
                <span className="block text-[11px] font-bold text-[#475569] mb-1">
                  {lang === 'bn' ? 'শিক্ষার্থীর নাম' : 'Student Name'}
                </span>
                <input
                  type="text"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  className="w-full min-h-[42px] px-3 rounded-lg bg-[#FAF7F0] border border-[#CBD5E1] text-sm text-[#14202E] focus:outline-none focus:border-[#0F766E]"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs tabular-nums">
              <div className="rounded-lg bg-[#F5F2EA] py-2">
                <div className="font-bold font-mono-num text-[#1E3A5F]">
                  {livePayload.totalCorrect}/{livePayload.totalAttempted}
                </div>
                <div className="text-[10px] text-[#64748B]">
                  {livePayload.accuracyPct}% Acc
                </div>
              </div>
              <div className="rounded-lg bg-[#F5F2EA] py-2">
                <div className="font-bold font-mono-num text-[#1E3A5F]">
                  {livePayload.completedQuests}/{livePayload.totalQuests}
                </div>
                <div className="text-[10px] text-[#64748B]">Chapters</div>
              </div>
              <div className="rounded-lg bg-[#F5F2EA] py-2">
                <div className="font-bold text-[#0F766E] truncate px-1">
                  {livePayload.grade.split(' ')[0]}
                </div>
                <div className="text-[10px] text-[#64748B]">XP {livePayload.xp}</div>
              </div>
            </div>
          </div>

          {/* Auth Gate / Signed-In Google Sheets Controls */}
          {isCheckingAuth ? (
            <div className="flex items-center justify-center py-6 text-sm text-[#64748B] gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              {lang === 'bn' ? 'সংযোগ যাচাই করা হচ্ছে...' : 'Checking Google connection...'}
            </div>
          ) : !user || !token ? (
            <div className="rounded-xl bg-[#F0FDF9] border border-[#99F6E4] p-4 sm:p-5 text-center space-y-3">
              <p className="text-sm font-semibold text-[#115E59]">
                {lang === 'bn'
                  ? 'Google Sheets-এ রোল নম্বরসহ রেজাল্ট পাঠাতে তোমার Google অ্যাকাউন্টে সাইন-ইন করো।'
                  : 'Connect with Google to create a results spreadsheet or append your roll number row to an existing Google Sheet.'}
              </p>
              <p className="text-xs text-[#0F766E]">
                {lang === 'bn'
                  ? 'কেবলমাত্র Google Sheets-এর অনুমতি ব্যবহার করে তোমার ফলাফল লেখা হবে।'
                  : 'Accesses Google Sheets only, with your explicit confirmation before every write.'}
              </p>
              <button
                type="button"
                disabled={isSigningIn}
                onClick={handleSignIn}
                className="gsi-material-button mx-auto"
              >
                <div className="gsi-material-button-content-wrapper">
                  <div className="gsi-material-button-icon">
                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    </svg>
                  </div>
                  <span className="gsi-material-button-contents">
                    {isSigningIn
                      ? lang === 'bn'
                        ? 'সাইন-ইন হচ্ছে...'
                        : 'Signing in...'
                      : 'Sign in with Google'}
                  </span>
                </div>
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {/* Signed-in account bar */}
              <div className="flex items-center justify-between gap-2 text-xs text-[#475569] px-1">
                <span className="truncate">
                  {lang === 'bn' ? 'সংযুক্ত:' : 'Connected:'}{' '}
                  <strong className="text-[#14202E]">{user.email}</strong>
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1 text-[#991B1B] font-semibold hover:underline cursor-pointer shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {lang === 'bn' ? 'সাইন আউট' : 'Sign out'}
                </button>
              </div>

              {/* Existing Sheet Loader */}
              <div className="rounded-xl bg-white border border-[#D6CEBC] p-4 space-y-2.5">
                <div className="text-xs font-bold text-[#14202E]">
                  {lang === 'bn' ? 'বিদ্যমান Google Sheet লিঙ্ক বা ID দাও' : 'Use an Existing Google Sheet (URL or ID)'}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={sheetInput}
                    onChange={(e) => setSheetInput(e.target.value)}
                    placeholder="https://docs.google.com/spreadsheets/d/..."
                    className="flex-1 min-w-0 min-h-[42px] px-3 rounded-lg bg-[#FAF7F0] border border-[#CBD5E1] text-xs text-[#14202E] focus:outline-none focus:border-[#0F766E]"
                  />
                  <button
                    type="button"
                    disabled={!sheetInput.trim() || Boolean(busyMsg)}
                    onClick={handleLoadExistingSheet}
                    className="min-h-[42px] px-4 rounded-lg bg-[#1E3A5F] text-white text-xs font-bold disabled:opacity-40 cursor-pointer shrink-0"
                  >
                    {lang === 'bn' ? 'যাচাই' : 'Load'}
                  </button>
                </div>

                {sheetMeta && (
                  <div className="pt-2 space-y-2 border-t border-[#EFE9DC]">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#0F766E] truncate">{sheetMeta.title}</span>
                      <a
                        href={sheetMeta.spreadsheetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#1E3A5F] font-semibold hover:underline shrink-0"
                      >
                        Open
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <label className="block">
                      <span className="block text-[11px] text-[#64748B] mb-1">
                        {lang === 'bn' ? 'ট্যাব বেছে নাও' : 'Select Sheet Tab'}
                      </span>
                      <select
                        value={selectedTab}
                        onChange={(e) => setSelectedTab(e.target.value)}
                        className="w-full min-h-[40px] px-3 rounded-lg bg-[#FAF7F0] border border-[#CBD5E1] text-xs font-medium"
                      >
                        {sheetMeta.sheetTitles.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="button"
                      disabled={Boolean(busyMsg) || !selectedTab}
                      onClick={() => setConfirmMode('append')}
                      className="w-full min-h-[44px] rounded-xl bg-[#0F766E] text-white text-sm font-bold hover:bg-[#0D625B] disabled:opacity-40 cursor-pointer"
                    >
                      {lang === 'bn'
                        ? `এই শিটে রোল ${livePayload.rollNumber}-এর রেজাল্ট যোগ করো`
                        : `Append Roll ${livePayload.rollNumber} Result`}
                    </button>
                  </div>
                )}
              </div>

              {/* Create brand new Sheet button */}
              <button
                type="button"
                disabled={Boolean(busyMsg)}
                onClick={() => setConfirmMode('create')}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#0F766E] text-[#0F766E] bg-white text-sm font-bold hover:bg-[#F0FDF9] disabled:opacity-40 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {lang === 'bn'
                  ? 'নতুন "B.Ed. Chronicles Results" শিট তৈরি করে পাঠাও'
                  : 'Create New "B.Ed. Chronicles Results" Sheet'}
              </button>
            </div>
          )}

          {/* Live Status / Error Feedback */}
          {busyMsg && (
            <div className="flex items-center gap-2 text-xs font-medium text-[#1E3A5F] bg-[#EFF6FF] p-3 rounded-xl">
              <Loader2 className="w-4 h-4 animate-spin" />
              {busyMsg}
            </div>
          )}
          {errorMsg && (
            <div className="flex items-start gap-2 text-xs font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FCA5A5] p-3 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}
          {successMsg && (
            <div className="flex items-start gap-2 text-xs font-medium text-[#065F46] bg-[#ECFDF5] border border-[#6EE7B7] p-3 rounded-xl">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Mandatory Explicit Confirmation Dialog before Mutating Google Sheets */}
          {confirmMode !== 'none' && (
            <div className="rounded-xl bg-[#FFFBEB] border-2 border-[#D97706] p-4 space-y-3">
              <div className="text-sm font-bold text-[#92400E]">
                {confirmMode === 'create'
                  ? lang === 'bn'
                    ? 'নতুন Google Sheet তৈরি ও ফলাফল সংরক্ষণ নিশ্চিত করবে?'
                    : 'Create new spreadsheet and save your result?'
                  : lang === 'bn'
                    ? `"${sheetMeta?.title}" (${selectedTab})-এ নতুন সারি যোগ করবে?`
                    : `Append a new row to "${sheetMeta?.title}" (${selectedTab})?`}
              </div>
              <p className="text-xs text-[#78350F] leading-relaxed">
                {lang === 'bn'
                  ? `রোল: ${livePayload.rollNumber} · নাম: ${livePayload.studentName} · সঠিকতা: ${livePayload.accuracyPct}% · গ্রেড: ${livePayload.grade} · অধ্যায়: ${livePayload.completedQuests}/${livePayload.totalQuests}`
                  : `Roll: ${livePayload.rollNumber} · Name: ${livePayload.studentName} · Accuracy: ${livePayload.accuracyPct}% · Grade: ${livePayload.grade} · Chapters: ${livePayload.completedQuests}/${livePayload.totalQuests}`}
              </p>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmMode('none')}
                  className="min-h-[40px] px-4 rounded-lg border border-[#D97706]/50 text-xs font-semibold text-[#78350F] bg-white cursor-pointer"
                >
                  {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={confirmMode === 'create' ? executeCreateSheet : executeAppendResult}
                  className="min-h-[40px] px-4 rounded-lg bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
                >
                  {lang === 'bn' ? 'হ্যাঁ, পাঠাও' : 'Confirm & Send'}
                </button>
              </div>
            </div>
          )}

          {/* Local CSV Backup Always Available */}
          <div className="pt-2 border-t border-[#DFD6C2] flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#64748B]">
              {save.lastSyncedAt
                ? `${lang === 'bn' ? 'সর্বশেষ সিঙ্ক:' : 'Last synced:'} ${save.lastSyncedAt}`
                : lang === 'bn'
                  ? 'অফলাইন ব্যাকআপের জন্য CSV ডাউনলোড করো'
                  : 'Download a local CSV copy anytime'}
            </span>
            <button
              type="button"
              onClick={() => {
                downloadCsvBackup(livePayload);
                sfx.click();
              }}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg bg-[#EFE9DC] text-[#14202E] text-xs font-semibold hover:bg-[#E2D9C5] cursor-pointer shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              CSV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
