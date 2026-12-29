import { useState } from 'react';
import { Eye, EyeOff, Play, ShieldCheck, ArrowRight, RotateCcw } from 'lucide-react';
import { GAME_ASSETS } from '../game/assets';
import {
  ALLOWED_SESSIONS,
  AuthorizedStudentRecord,
  verifyAuthorizedStudentLogin,
} from '../game/authorizedStudents';
import { PlayerSave, Semester } from '../game/types';
import { PWAInstallButton } from './PWAInstallBanner';

interface TitleScreenProps {
  existingSave: PlayerSave | null;
  onContinue: () => void;
  onLoginSuccess: (student: AuthorizedStudentRecord) => void;
  onOpenAdmin?: () => void;
  collegeName?: string;
  collegeLogoUrl?: string;
}

export function TitleScreen({
  existingSave,
  onContinue,
  onLoginSuccess,
  onOpenAdmin,
  collegeName,
  collegeLogoUrl,
}: TitleScreenProps) {
  const [showForm, setShowForm] = useState<boolean>(!existingSave);
  const [collegeId, setCollegeId] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [session, setSession] = useState<string>(ALLOWED_SESSIONS[0] || '2025-2027');
  const [semester, setSemester] = useState<Semester>(2);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanId = collegeId.trim();
    const cleanPwd = password.trim();
    if (!cleanId) {
      setError('College Unique ID লিখুন (যেমন: 12527001)।');
      return;
    }
    if (!cleanPwd) {
      setError('পাসওয়ার্ড লিখুন।');
      return;
    }
    setVerifying(true);
    try {
      const result = await verifyAuthorizedStudentLogin(cleanId, cleanPwd, session, semester);
      if (!result.ok) {
        if (result.reason === 'not_found') {
          setError('এই College Unique ID অনুমোদিত তালিকায় নেই।');
        } else if (result.reason === 'inactive') {
          setError('এই অ্যাকাউন্টটি নিষ্ক্রিয়। অ্যাডমিনের সাথে যোগাযোগ করুন।');
        } else if (result.reason === 'session_mismatch') {
          setError('Session এই ID-এর সাথে মিলছে না।');
        } else if (result.reason === 'semester_mismatch') {
          setError('Semester এই ID-এর সাথে মিলছে না।');
        } else {
          setError('পাসওয়ার্ড সঠিক নয়।');
        }
        return;
      }
      onLoginSuccess(result.student);
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#0E1620] text-[#F8FAFC] flex flex-col">
      {/* Full-bleed twilight monsoon heritage college courtyard */}
      <img
        src={GAME_ASSETS.loginHero}
        alt="Twilight monsoon heritage B.Ed. college courtyard"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Measured atmospheric scrim for crisp contrast without hiding the painting */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B121C]/78 via-[#0B121C]/42 to-[#0B121C]/76" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090F17]/82 via-transparent to-[#090F17]/48" />

      {/* Minimal Top Bar: Logo/College Name + Admin link only */}
      <header className="relative z-10 flex items-center justify-between gap-4 px-5 py-4 sm:px-10 sm:py-5">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={collegeLogoUrl || GAME_ASSETS.badgeSeal}
            alt="College logo"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-full object-cover border border-[#D9A441]/60 bg-white shrink-0"
          />
          <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-[#FEF3C7] truncate">
            {collegeName || 'B.Ed. Chronicles'}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <PWAInstallButton compact />
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg bg-[#0F1824]/60 hover:bg-[#162435]/85 border border-[#FAF7F0]/18 text-xs font-medium text-[#E2E8F0] hover:text-[#FDE68A] transition-colors whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-sm"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#D9A441]" />
              Admin
            </button>
          )}
        </div>
      </header>

      {/* Main Split Focal Composition: Game Name (Left) + Login Portal (Right) */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-5 pb-8 sm:px-10 lg:px-16 overflow-y-auto">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 my-auto">
          {/* Left: Pure Sculpted Game Title — zero clutter, zero paragraph copy */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h1 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-bold leading-[1.03] tracking-tight text-[#FAF7F0] text-balance drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]">
              B.Ed.
              <br className="hidden lg:block" />{' '}
              <span className="text-[#F5C563]">Chronicles</span>
            </h1>
            <div className="mt-5 h-[2px] w-20 bg-gradient-to-r from-[#D9A441] to-[#D9A441]/15 rounded-full" />
          </div>

          {/* Right: Sleek Compact Login Portal */}
          <div className="lg:col-span-5 w-full max-w-[400px] mx-auto lg:ml-auto lg:mr-0">
            <div className="rounded-2xl bg-[#0F1926]/82 backdrop-blur-xl border border-[#FAF7F0]/14 shadow-[0_24px_60px_rgba(0,0,0,0.55)] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 mb-5">
                <h2 className="font-display text-xl font-semibold tracking-tight text-[#FAF7F0]">
                  Student Login
                </h2>
                {existingSave && showForm && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setError('');
                    }}
                    className="text-xs font-medium text-[#F5C563] hover:text-[#FDE68A] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Saved ID
                  </button>
                )}
              </div>

              {existingSave && !showForm ? (
                <div className="space-y-4">
                  <div className="rounded-xl bg-[#162334]/90 border border-[#FAF7F0]/10 px-4 py-3.5">
                    <div className="text-sm font-semibold text-[#FAF7F0] truncate">
                      {existingSave.playerName}
                    </div>
                    <div className="mt-0.5 text-xs font-mono-num text-[#CBD5E1] tabular-nums">
                      {existingSave.rollNumber}
                      {existingSave.session ? ` · ${existingSave.session}` : ''}
                      {` · Sem ${existingSave.currentSemester || 1}`}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onContinue}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9A441] hover:bg-[#E5B454] active:scale-[0.98] text-[#111923] text-sm font-bold transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Continue
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowForm(true)}
                    className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#162334]/75 hover:bg-[#1E2F44] border border-[#FAF7F0]/12 text-xs font-semibold text-[#CBD5E1] hover:text-[#FAF7F0] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Switch Student
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <label className="block">
                    <span className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                      College Unique ID
                    </span>
                    <input
                      type="text"
                      value={collegeId}
                      onChange={(e) => {
                        setCollegeId(e.target.value);
                        setError('');
                      }}
                      placeholder="12527001"
                      autoComplete="username"
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#09111A]/85 border border-[#FAF7F0]/15 text-sm font-mono-num text-[#FAF7F0] placeholder:text-[#64748B] focus:outline-none focus:border-[#D9A441] transition-colors"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                      Password
                    </span>
                    <div className="relative">
                      <input
                        type={showPwd ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError('');
                        }}
                        placeholder="Password"
                        autoComplete="current-password"
                        className="w-full min-h-[44px] pl-3.5 pr-10 rounded-xl bg-[#09111A]/85 border border-[#FAF7F0]/15 text-sm text-[#FAF7F0] placeholder:text-[#64748B] focus:outline-none focus:border-[#D9A441] transition-colors"
                      />
                      <button
                        type="button"
                        aria-label={showPwd ? 'Hide password' : 'Show password'}
                        onClick={() => setShowPwd((v) => !v)}
                        className="absolute inset-y-0 right-0 flex items-center justify-center w-10 text-[#94A3B8] hover:text-[#FAF7F0] cursor-pointer"
                      >
                        {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                        Session
                      </span>
                      <select
                        value={session}
                        onChange={(e) => {
                          const next = e.target.value;
                          setSession(next);
                          setSemester(next === '2026-2028' ? 1 : 2);
                          setError('');
                        }}
                        className="w-full min-h-[44px] px-2.5 rounded-xl bg-[#09111A]/85 border border-[#FAF7F0]/15 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D9A441] transition-colors"
                      >
                        {ALLOWED_SESSIONS.map((s) => (
                          <option key={s} value={s} className="bg-[#0F1926]">
                            {s}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block">
                      <span className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                        Semester
                      </span>
                      <select
                        value={semester}
                        onChange={(e) => {
                          setSemester(Number(e.target.value) as Semester);
                          setError('');
                        }}
                        className="w-full min-h-[44px] px-2.5 rounded-xl bg-[#09111A]/85 border border-[#FAF7F0]/15 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D9A441] transition-colors"
                      >
                        <option value={1} className="bg-[#0F1926]">Sem 1</option>
                        <option value={2} className="bg-[#0F1926]">Sem 2</option>
                        <option value={3} className="bg-[#0F1926]">Sem 3</option>
                        <option value={4} className="bg-[#0F1926]">Sem 4</option>
                      </select>
                    </label>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-lg bg-[#7F1D1D]/55 border border-[#FCA5A5]/45 px-3 py-2 text-xs font-medium text-[#FEE2E2]"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={verifying}
                    className="mt-1 w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9A441] hover:bg-[#E5B454] active:scale-[0.98] text-[#111923] text-sm font-bold transition-all cursor-pointer disabled:opacity-60 whitespace-nowrap"
                  >
                    {verifying ? 'Checking...' : 'Sign In'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
