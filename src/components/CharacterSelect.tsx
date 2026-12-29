import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import {
  ALLOWED_SESSIONS,
  AuthorizedStudentRecord,
  verifyAuthorizedStudentLogin,
} from '../game/authorizedStudents';
import { AVATAR_PRESETS, AvatarPreset } from '../game/avatars';
import { drawCharacter } from '../game/renderer';
import { Gender, Language, Semester } from '../game/types';

interface CharacterSelectProps {
  language: Language;
  initialVerifiedStudent?: AuthorizedStudentRecord | null;
  onBack: () => void;
  onConfirm: (
    name: string,
    collegeId: string,
    gender: Gender,
    avatarId: string,
    session: string,
    semester: Semester,
    section: string
  ) => void;
}

function AvatarCanvasPreview({ preset, selected }: { preset: AvatarPreset; selected: boolean }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 112;
    const h = 118;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, w, h);

    const grad = ctx.createRadialGradient(w / 2, h * 0.48, 8, w / 2, h * 0.48, 62);
    if (selected) {
      grad.addColorStop(0, 'rgba(217, 164, 65, 0.28)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    } else {
      grad.addColorStop(0, 'rgba(148, 163, 184, 0.14)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w / 2, h - 18);
    ctx.scale(1.18, 1.18);
    drawCharacter(ctx, 0, 0, 'down', 0, false, preset.appearance, undefined, undefined, 0, false);
    ctx.restore();
  }, [preset, selected]);

  return <canvas ref={ref} className="w-full h-full block" aria-hidden="true" />;
}

export function CharacterSelect({
  initialVerifiedStudent = null,
  onBack,
  onConfirm,
}: CharacterSelectProps) {
  const [collegeId, setCollegeId] = useState('');
  const [password, setPassword] = useState('');
  const [session, setSession] = useState<string>(ALLOWED_SESSIONS[0] || '2025-2027');
  const [semester, setSemester] = useState<Semester>(2);
  const [verifiedStudent, setVerifiedStudent] = useState<AuthorizedStudentRecord | null>(
    initialVerifiedStudent
  );
  const [verifying, setVerifying] = useState(false);
  const [avatarId, setAvatarId] = useState<string>(AVATAR_PRESETS[0].id);
  const [error, setError] = useState('');

  const selectedPreset = AVATAR_PRESETS.find((p) => p.id === avatarId) || AVATAR_PRESETS[0];

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanId = collegeId.trim();
    const cleanPwd = password.trim();
    if (!cleanId) {
      setError('অনুগ্রহ করে তোমার College Unique ID লেখো (যেমন: 12527001)।');
      return;
    }
    if (!cleanPwd) {
      setError('অনুগ্রহ করে তোমার পাসওয়ার্ড লেখো।');
      return;
    }
    setVerifying(true);
    try {
      const result = await verifyAuthorizedStudentLogin(cleanId, cleanPwd, session, semester);
      if (!result.ok) {
        if (result.reason === 'not_found') {
          setError('দুঃখিত! এই College Unique ID তালিকাভুক্ত নয়। শুধুমাত্র অনুমোদিত কলেজের শিক্ষার্থীরাই খেলতে পারবে।');
        } else if (result.reason === 'inactive') {
          setError('তোমার অ্যাকাউন্টটি বর্তমানে নিষ্ক্রিয় আছে। কলেজের অ্যাডমিনের সাথে যোগাযোগ করো।');
        } else if (result.reason === 'session_mismatch') {
          setError('নির্বাচিত Session-টি এই College Unique ID-এর সাথে মিলছে না। সঠিক Session বেছে নাও।');
        } else if (result.reason === 'semester_mismatch') {
          setError('নির্বাচিত Semester-টি এই College Unique ID-এর সাথে মিলছে না। সঠিক Semester বেছে নাও।');
        } else {
          setError('পাসওয়ার্ডটি সঠিক নয়। অনুগ্রহ করে আবার চেষ্টা করো।');
        }
        return;
      }
      setVerifiedStudent(result.student);
    } finally {
      setVerifying(false);
    }
  };

  const handleEnterCampus = () => {
    if (!verifiedStudent) return;
    onConfirm(
      verifiedStudent.name,
      verifiedStudent.id,
      selectedPreset.gender,
      selectedPreset.id,
      verifiedStudent.session,
      verifiedStudent.semester,
      verifiedStudent.section
    );
  };

  return (
    <div className="h-[100dvh] w-full overflow-y-auto bg-[#15202B] text-[#FAF7F0] flex flex-col">
      <div className="max-w-3xl w-full mx-auto px-4 py-6 sm:px-8 sm:py-10 flex-1 flex flex-col justify-center">
        <button
          type="button"
          onClick={verifiedStudent ? () => setVerifiedStudent(null) : onBack}
          className="self-start inline-flex items-center gap-2 min-h-[40px] px-2 text-sm text-[#CBD5E1] hover:text-[#FAF7F0] mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        {!verifiedStudent ? (
          <div className="rounded-2xl bg-[#1B2836] border border-[#D9A441]/40 p-5 sm:p-8 shadow-2xl">
            <div className="flex items-center gap-2.5 text-[#FDE68A] mb-2">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs font-mono-num uppercase tracking-wider font-bold">
                Authorized Student Login
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF7F0]">
              Student Verification
            </h2>
            <p className="mt-1.5 text-sm text-[#CBD5E1] leading-relaxed">
              শুধুমাত্র কলেজের অনুমোদিত তালিকায় থাকা শিক্ষার্থীরাই তাদের College Unique ID (যেমন: 12527001), Session, Semester ও পাসওয়ার্ড দিয়ে এই গেমটি খেলতে পারবে।
            </p>

            <form onSubmit={handleVerify} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs font-semibold text-[#FDE68A] mb-1.5">
                    College Unique ID
                  </span>
                  <input
                    type="text"
                    value={collegeId}
                    onChange={(e) => {
                      setCollegeId(e.target.value);
                      setError('');
                    }}
                    placeholder="e.g. 12527001"
                    autoComplete="username"
                    className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#0F1821] border border-[#FAF7F0]/20 text-sm font-mono-num text-[#FAF7F0] placeholder:text-[#64748B] focus:outline-none focus:border-[#D9A441]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold text-[#FDE68A] mb-1.5">
                    Password
                  </span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#0F1821] border border-[#FAF7F0]/20 text-sm text-[#FAF7F0] placeholder:text-[#64748B] focus:outline-none focus:border-[#D9A441]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold text-[#FDE68A] mb-1.5">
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
                    className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#0F1821] border border-[#FAF7F0]/20 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D9A441]"
                  >
                    {ALLOWED_SESSIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold text-[#FDE68A] mb-1.5">
                    Semester
                  </span>
                  <select
                    value={semester}
                    onChange={(e) => {
                      setSemester(Number(e.target.value) as Semester);
                      setError('');
                    }}
                    className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#0F1821] border border-[#FAF7F0]/20 text-sm text-[#FAF7F0] focus:outline-none focus:border-[#D9A441]"
                  >
                    <option value={1}>Semester 1</option>
                    <option value={2}>Semester 2</option>
                    <option value={3}>Semester 3</option>
                    <option value={4}>Semester 4</option>
                  </select>
                </label>
              </div>

              {error && (
                <div className="rounded-xl bg-[#7F1D1D]/45 border border-[#FCA5A5]/50 px-3.5 py-2.5 text-xs font-medium text-[#FEE2E2]">
                  {error}
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-3 flex-wrap">
                <div className="inline-flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                  <Lock className="w-3.5 h-3.5 text-[#D9A441]" />
                  <span>Verified college roster only</span>
                </div>
                <button
                  type="submit"
                  disabled={verifying}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3 rounded-xl bg-[#D9A441] text-[#141C24] text-sm sm:text-base font-bold hover:bg-[#E8B857] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60"
                >
                  {verifying ? 'Verifying...' : 'Verify & Continue'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-2xl bg-[#064E3B]/50 border border-[#6EE7B7]/45 px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <UserCheck className="w-5 h-5 text-[#6EE7B7] shrink-0" />
                <div>
                  <div className="text-sm font-bold text-[#ECFDF5]">{verifiedStudent.name}</div>
                  <div className="text-xs font-mono-num text-[#A7F3D0]">
                    ID: {verifiedStudent.id} · Session {verifiedStudent.session} · Sem {verifiedStudent.semester} · Sec {verifiedStudent.section}
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#059669] text-white">
                Verified
              </span>
            </div>

            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF7F0]">
                Choose Your Avatar
              </h2>
              <p className="mt-1 text-sm text-[#CBD5E1]">
                তোমার পছন্দের অ্যাভাটারটি বেছে নিয়ে ক্যাম্পাসে প্রবেশ করো।
              </p>
            </div>

            {/* 8 crisp articulated avatar options — NO names underneath! */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {AVATAR_PRESETS.map((preset) => {
                const selected = avatarId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-label={`Avatar option ${preset.id}`}
                    aria-pressed={selected}
                    onClick={() => setAvatarId(preset.id)}
                    className={`relative aspect-square rounded-2xl overflow-hidden border transition-all cursor-pointer flex items-center justify-center ${
                      selected
                        ? 'border-[#D9A441] bg-[#1E3145] ring-2 ring-[#D9A441]/55 scale-[1.02]'
                        : 'border-[#FAF7F0]/15 bg-[#1B2836] hover:border-[#FAF7F0]/40'
                    }`}
                  >
                    <AvatarCanvasPreview preset={preset} selected={selected} />
                    {selected && (
                      <span className="absolute top-2.5 right-2.5 h-6 w-6 rounded-full bg-[#D9A441] text-[#141C24] flex items-center justify-center shadow">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={handleEnterCampus}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3 rounded-xl bg-[#D9A441] text-[#141C24] text-sm sm:text-base font-bold hover:bg-[#E8B857] active:scale-[0.98] transition-all cursor-pointer"
              >
                Enter Campus
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
