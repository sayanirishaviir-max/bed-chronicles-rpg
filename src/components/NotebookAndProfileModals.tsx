import { useEffect, useMemo, useState } from 'react';
import {
  X,
  Coffee,
  BookOpen,
  Award,
  CheckCircle2,
  FileSpreadsheet,
  PlayCircle,
  RotateCcw,
  Lightbulb,
  Printer,
  Sun,
  Sunset,
  Moon,
  Sparkles,
  Gamepad2,
  Download,
  PartyPopper,
  AlertCircle,
  Volume2,
  Square,
  Flame,
  ShoppingBag,
  Mic,
  Lock,
  Pencil,
  Save,
} from 'lucide-react';
import { AVATAR_PRESETS } from '../game/avatars';
import { GAME_ASSETS } from '../game/assets';
import { sfx, speakLecture, stopLectureSpeech, subscribeSpeechState } from '../game/audio';
import { downloadAchievementCardPng } from '../game/cardExporter';
import { FESTIVAL_THEMES, FestivalTheme } from '../game/classmatesData';
import { METHOD_SUBJECTS, REWARD_SHOP_ITEMS } from '../game/featuresData';
import { BADGES, DAILY_GOAL_DEFS, FLASHCARDS, STUDY_NOTES } from '../game/notesAndBadges';
import { getQuestionById } from '../game/questions';
import { calculateGrade } from '../game/storage';
import { computeOfficialMarks, OPTIONAL_COURSES_1411 } from '../game/syllabusData';
import {
  BadgeDef,
  Language,
  MiniGameType,
  PlayerSave,
  QuestDef,
  Semester,
  StudyNoteDef,
  TimeOfDay,
} from '../game/types';

// ---------------- UPGRADED STUDY NOTEBOOK (Notes + Flashcards + Mini-Games) ----------------
export function NotebookModal({
  save,
  onStartPractice,
  onStartWeakPractice,
  onStartMiniGame,
  onFlipFlashcard,
  onClose,
}: {
  save: PlayerSave;
  onStartPractice: (sem?: Semester) => void;
  onStartWeakPractice?: (questionIds: string[]) => void;
  onStartMiniGame: (gameType: MiniGameType) => void;
  onFlipFlashcard: (cardId: string) => void;
  onClose: () => void;
}) {
  const lang = save.language;
  const [tab, setTab] = useState<'notes' | 'flashcards' | 'weak' | 'drills'>('notes');
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [semFilter, setSemFilter] = useState<0 | Semester>(0);

  const weakIds = save.weakQuestionIds || [];
  const weakQuestions = weakIds.map((id) => getQuestionById(id)).filter((q): q is NonNullable<typeof q> => Boolean(q));
  const unlocked = STUDY_NOTES.filter((n) => save.unlockedNoteIds.includes(n.id));
  const filteredCards =
    semFilter === 0 ? FLASHCARDS : FLASHCARDS.filter((c) => c.semester === semFilter);
  const mastered = save.masteredFlashcards || [];

  const handleToggleCard = (cardId: string) => {
    sfx.flip();
    const isNowOpen = !flippedIds.includes(cardId);
    setFlippedIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
    if (isNowOpen) onFlipFlashcard(cardId);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/72 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/60 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3.5 sm:px-6 bg-[#172636] text-[#FAF7F0]">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#D9A441]" />
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold">
                {lang === 'bn' ? 'স্টাডি নোটবুক ও রিভিশন হাব' : 'Study Notebook & Revision Hub'}
              </h3>
              <p className="text-xs text-[#CBD5E1] tabular-nums">
                {unlocked.length}/{STUDY_NOTES.length} {lang === 'bn' ? 'নোট' : 'notes'} · {mastered.length}/{FLASHCARDS.length} {lang === 'bn' ? 'কার্ড রিভিশন' : 'cards reviewed'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Tab Switch */}
        <div className="flex items-center gap-1 px-4 py-2.5 bg-[#EFE9DC] border-b border-[#DFD6C2] overflow-x-auto">
          {(
            [
              { id: 'notes', label: lang === 'bn' ? 'নোটসমূহ' : 'Notes' },
              { id: 'flashcards', label: lang === 'bn' ? 'ফ্ল্যাশকার্ড' : 'Flashcards' },
              { id: 'weak', label: `Weak Qs (${weakQuestions.length})` },
              { id: 'drills', label: lang === 'bn' ? 'কুইজ ও গেম' : 'Drills & Games' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                sfx.click();
                setTab(t.id);
              }}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                tab === t.id
                  ? 'bg-[#1E3A5F] text-[#FAF7F0]'
                  : 'text-[#475569] hover:bg-[#E2D9C5]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-6 space-y-5">
          {tab === 'notes' && (
            <>
              {unlocked.length === 0 ? (
                <p className="text-sm text-[#64748B] text-center py-8">
                  {lang === 'bn'
                    ? 'অধ্যাপকদের সাথে প্রথম অধ্যায় শেষ করলেই এখানে মূল নোট যুক্ত হবে!'
                    : 'Complete your first story chapter to unlock key B.Ed. study notes here.'}
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {unlocked.map((note) => (
                    <div key={note.id} className="rounded-xl bg-white border border-[#D6CEBC] p-4 space-y-2">
                      <div className="text-[11px] font-medium text-[#64748B]">
                        Sem {note.semester} · {note.subject[lang]} · {note.keyTerm}
                      </div>
                      <h4 className="font-display font-bold text-sm sm:text-base text-[#1E3A5F]">
                        {note.title[lang]}
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#334155] leading-relaxed">
                        {note.bullets.map((b, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-[#C5902E] font-bold">·</span>
                            <span>{b[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'flashcards' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {([0, 1, 2, 3, 4] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSemFilter(s)}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                      semFilter === s
                        ? 'bg-[#C5902E] text-[#141C24]'
                        : 'bg-white border border-[#D6CEBC] text-[#475569]'
                    }`}
                  >
                    {s === 0 ? (lang === 'bn' ? 'সব' : 'All') : `Sem ${s}`}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredCards.map((card) => {
                  const isFlipped = flippedIds.includes(card.id);
                  const isMastered = mastered.includes(card.id);
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleToggleCard(card.id)}
                      className={`min-h-[118px] rounded-xl border p-4 text-left flex flex-col justify-between transition-all cursor-pointer ${
                        isFlipped
                          ? 'bg-[#172636] border-[#D9A441] text-[#FAF7F0]'
                          : 'bg-white border-[#D6CEBC] text-[#14202E] hover:border-[#1E3A5F]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono-num opacity-75">
                        <span>SEM {card.semester}</span>
                        <span>
                          {isMastered
                            ? lang === 'bn'
                              ? 'দেখা হয়েছে ✓'
                              : 'Reviewed ✓'
                            : lang === 'bn'
                              ? 'উল্টাতে ট্যাপ করো'
                              : 'Tap to flip'}
                        </span>
                      </div>
                      <div className="mt-2 text-sm leading-relaxed font-semibold">
                        {isFlipped ? card.back[lang] : card.front[lang]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'weak' && (
            <div className="space-y-4">
              {weakQuestions.length === 0 ? (
                <div className="rounded-xl bg-[#ECFDF5] border border-[#6EE7B7] p-6 text-center space-y-1.5">
                  <CheckCircle2 className="w-8 h-8 text-[#059669] mx-auto" />
                  <p className="text-sm font-bold text-[#065F46]">No Weak Questions Right Now!</p>
                  <p className="text-xs text-[#047857]">
                    {lang === 'bn'
                      ? 'কুইজ বা পরীক্ষায় ভুল উত্তর দিলে প্রশ্নগুলো স্বয়ংক্রিয়ভাবে এখানে রিভিশনের জন্য জমা হবে। সঠিক উত্তর দিলেই সরে যাবে!'
                      : 'Wrong quiz answers automatically appear here until you answer them right.'}
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FEF2F2] border border-[#FCA5A5] p-3.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#991B1B]">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        {weakQuestions.length} question(s) need revision — answer them correctly to clear!
                      </span>
                    </div>
                    {onStartWeakPractice && (
                      <button
                        type="button"
                        onClick={() => onStartWeakPractice(weakQuestions.slice(0, 8).map((q) => q.id))}
                        className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-lg bg-[#991B1B] text-white text-xs font-bold cursor-pointer"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        Practice Weak Qs
                      </button>
                    )}
                  </div>
                  <div className="space-y-2.5">
                    {weakQuestions.map((q) => (
                      <div key={q.id} className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-[11px] font-mono-num text-[#64748B]">
                            Sem {q.semester} · {q.subject[lang]}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              speakLecture(
                                `${q.question.bn}। ${q.explanation.bn}`,
                                `weak_${q.id}`,
                                'bn',
                                save.gender
                              )
                            }
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#EFE9DC] text-[11px] font-bold text-[#1E3A5F] cursor-pointer shrink-0"
                          >
                            <Volume2 className="w-3 h-3" /> Read Q
                          </button>
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-[#14202E]">{q.question[lang]}</div>
                        <div className="text-xs text-[#065F46] font-semibold">
                          ✓ {q.options[q.correctIndex][lang]}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {tab === 'drills' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#EFE9DC] p-4 border border-[#D6CEBC]">
                <div className="text-sm font-bold text-[#14202E] mb-2.5">
                  {lang === 'bn' ? 'অতিরিক্ত কুইজ অনুশীলন (XP ও স্ট্রিক বাড়াও)' : 'Quick Practice Quiz (Earn XP & Streaks)'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {([1, 2, 3, 4] as Semester[]).map((sem) => (
                    <button
                      key={sem}
                      type="button"
                      onClick={() => onStartPractice(sem)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#274B7A] cursor-pointer"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      {lang === 'bn' ? `সেম ${sem}` : `Sem ${sem}`}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => onStartPractice(undefined)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg bg-[#9A3412] text-white text-xs font-semibold hover:bg-[#7C2D12] cursor-pointer"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    {lang === 'bn' ? 'মিশ্র কুইজ' : 'Mixed Drill'}
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#14202E]">
                  <Gamepad2 className="w-4 h-4 text-[#C5902E]" />
                  {lang === 'bn' ? 'ইন্টারঅ্যাক্টিভ মিনি-গেম সমূহ' : 'Interactive Mini-Games'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(
                    [
                      {
                        id: 'concept_match' as MiniGameType,
                        title: { bn: 'শিক্ষাবিদ ও তত্ত্ব মিল', en: 'Theorist & Concept Match' },
                        desc: { bn: 'পিয়াজেঁ, ভাইগটস্কি, ব্লুমদের তত্ত্ব মেলাও', en: 'Pair 6 classic theorists with concepts' },
                      },
                      {
                        id: 'lesson_sequence' as MiniGameType,
                        title: { bn: '5E পাঠ-পরিকল্পনা', en: '5E Lesson Builder' },
                        desc: { bn: 'নির্মিতিবাদী ৫টি ধাপ সাজাও', en: 'Order Engage → Evaluate phases' },
                      },
                      {
                        id: 'micro_teaching' as MiniGameType,
                        title: { bn: 'মাইক্রো-টিচিং টাইমার', en: 'Micro-Teaching Timer' },
                        desc: { bn: 'শ্রেণিকক্ষের ৫টি বাস্তব পরিস্থিতি', en: 'Solve 5 live classroom prompts' },
                      },
                      {
                        id: 'inclusive_seating' as MiniGameType,
                        title: { bn: 'অন্তর্ভুক্তিমূলক আসন', en: 'Inclusive Seating Match' },
                        desc: { bn: 'সবার জন্য সহায়ক শ্রেণিকক্ষ', en: 'Match diverse learners to supports' },
                      },
                    ]
                  ).map((mg) => (
                    <button
                      key={mg.id}
                      type="button"
                      onClick={() => onStartMiniGame(mg.id)}
                      className="rounded-xl bg-white border border-[#D6CEBC] hover:border-[#C5902E] p-3.5 text-left transition-all cursor-pointer"
                    >
                      <div className="font-bold text-sm text-[#1E3A5F]">{mg.title[lang]}</div>
                      <div className="text-xs text-[#64748B] mt-0.5">{mg.desc[lang]}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- UPGRADED PROFILE, DAILY GOALS, TIME-OF-DAY & BADGES ----------------
export function ProfileModal({
  save,
  quests,
  onOpenSheets,
  onOpenCertificate,
  onOpenShop,
  onOpenViva,
  onSelectMethodSubjects,
  onUpdateProfile,
  onSetTimeOfDay,
  onSetFestivalTheme,
  collegeName,
  onClaimGoal,
  onResetGame,
  onClose,
}: {
  save: PlayerSave;
  quests: QuestDef[];
  onOpenSheets: () => void;
  onOpenCertificate: () => void;
  onOpenShop?: () => void;
  onOpenViva?: () => void;
  onSelectMethodSubjects?: (methods: [string, string]) => void;
  onUpdateProfile?: (patch: { playerName: string; gender: 'male' | 'female'; avatarId: string; bio: string; hobby: string }) => void;
  onSetTimeOfDay: (mode: TimeOfDay) => void;
  onSetFestivalTheme?: (theme: FestivalTheme) => void;
  collegeName?: string;
  onClaimGoal: (goalId: string, xp: number, credits: number, hints: number) => void;
  onResetGame: () => void;
  onClose: () => void;
}) {
  const lang = save.language;
  const methods: [string, string] = save.methodSubjects || ['Bengali', 'History'];
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(save.playerName);
  const [draftGender, setDraftGender] = useState<'male' | 'female'>(save.gender);
  const [draftAvatarId, setDraftAvatarId] = useState(save.avatarId || (save.gender === 'male' ? 'av_m1' : 'av_f1'));
  const [draftBio, setDraftBio] = useState(save.bio || '');
  const [draftHobby, setDraftHobby] = useState(save.hobby || '');
  const equippedFrame =
    REWARD_SHOP_ITEMS.find((i) => i.id === (save.equippedFrame || 'frame_classic')) ||
    REWARD_SHOP_ITEMS[0];
  const entries = Object.values(save.answeredQuestions);
  const attempted = entries.length;
  const correct = entries.filter((e) => e.correct).length;
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
  const grade = calculateGrade(accuracy, save.semExamsPassed.length);

  const dg = save.dailyGoals || {
    roomsVisited: [save.currentRoomId],
    questionsRight: 0,
    chaiHad: 0,
    flashcardsFlipped: 0,
    claimedIds: [],
  };

  const progressForGoal = (id: string) => {
    if (id === 'goal_explore') return dg.roomsVisited.length;
    if (id === 'goal_quiz') return dg.questionsRight;
    if (id === 'goal_chai') return dg.chaiHad;
    if (id === 'goal_cards') return dg.flashcardsFlipped;
    return 0;
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/72 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-2xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/60 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3.5 sm:px-6 bg-[#172636] text-[#FAF7F0]">
          <div className="flex items-center gap-3">
            <img
              src={
                save.customPhotoDataUrl ||
                (save.gender === 'male' ? GAME_ASSETS.portraitAnirban : GAME_ASSETS.portraitRiya)
              }
              alt={save.playerName}
              referrerPolicy="no-referrer"
              className="h-12 w-12 rounded-full object-cover object-top border-[3px]"
              style={{ borderColor: equippedFrame.ringColor }}
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-base font-bold">{save.playerName}</h3>
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#D9A441]/25 text-[10px] font-mono-num font-bold text-[#FDE68A]">
                  <Flame className="w-3 h-3 text-[#F59E0B]" />
                  {save.loginStreak || 1}d
                </span>
              </div>
              <p className="text-xs text-[#FDE68A] font-mono-num">
                ID: {save.rollNumber} · {save.session || '2025-2027'} · Sem {save.currentSemester || 1} · Lv.{save.level}
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-6 space-y-5">
          {/* Numeric summary strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            {[
              { label: lang === 'bn' ? 'মোট XP' : 'Total XP', val: save.xp },
              { label: lang === 'bn' ? 'সঠিকতা' : 'Accuracy', val: `${accuracy}%` },
              { label: lang === 'bn' ? 'অধ্যায়' : 'Chapters', val: `${save.completedQuestIds.length}/${quests.length}` },
              { label: lang === 'bn' ? '50/50 হিন্ট' : 'Hints', val: save.hintTokens ?? 3 },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-white border border-[#D6CEBC] py-3 px-2">
                <div className="font-mono-num text-lg sm:text-xl font-bold text-[#1E3A5F]">{s.val}</div>
                <div className="text-[11px] text-[#64748B] mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* EDITABLE STUDENT PROFILE (ID & PASSWORD STRICTLY LOCKED!) */}
          <div className="rounded-xl bg-white border border-[#D6CEBC] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-[#1E3A5F]">
                My Profile (নিজের প্রোফাইল এডিট করো)
              </div>
              {onUpdateProfile && (
                <button
                  type="button"
                  onClick={() => {
                    sfx.click();
                    if (!editingProfile) {
                      setDraftName(save.playerName);
                      setDraftGender(save.gender);
                      setDraftAvatarId(save.avatarId || (save.gender === 'male' ? 'av_m1' : 'av_f1'));
                      setDraftBio(save.bio || '');
                      setDraftHobby(save.hobby || '');
                    }
                    setEditingProfile((v) => !v);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[11px] font-bold text-[#1E3A5F] cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                  {editingProfile ? 'Cancel' : 'Edit Profile'}
                </button>
              )}
            </div>

            {/* Locked Credentials Row (ALWAYS Read-Only) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-[#F1F5F9] border border-[#CBD5E1] px-3 py-2 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-semibold text-[#64748B]">College Unique ID (Locked)</div>
                  <div className="text-xs font-mono-num font-bold text-[#334155]">{save.rollNumber}</div>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
              </div>
              <div className="rounded-lg bg-[#F1F5F9] border border-[#CBD5E1] px-3 py-2 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-semibold text-[#64748B]">Password (Locked)</div>
                  <div className="text-xs font-mono-num font-bold text-[#334155]">••••••••</div>
                </div>
                <Lock className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
              </div>
            </div>
            <p className="text-[10.5px] text-[#64748B]">
              আইডি ও পাসওয়ার্ড সুরক্ষিত—এগুলো এখান থেকে পরিবর্তন করা যাবে না।
            </p>

            {!editingProfile ? (
              <div className="space-y-1 text-xs text-[#334155]">
                <div><strong>Name:</strong> {save.playerName}</div>
                {save.bio && <div><strong>Bio:</strong> {save.bio}</div>}
                {save.hobby && <div><strong>Favorite / Hobby:</strong> {save.hobby}</div>}
              </div>
            ) : (
              <div className="space-y-3 pt-2 border-t border-[#E2D8C3]">
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-[#475569]">Display Name</span>
                  <input
                    type="text"
                    value={draftName}
                    maxLength={40}
                    onChange={(e) => setDraftName(e.target.value)}
                    className="w-full min-h-[38px] px-3 rounded-lg bg-[#FAF7F0] border border-[#D6CEBC] text-xs font-bold text-[#14202E]"
                  />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-[#475569]">Gender</span>
                    <select
                      value={draftGender}
                      onChange={(e) => {
                        const g = e.target.value === 'female' ? 'female' : 'male';
                        setDraftGender(g);
                        const matching = AVATAR_PRESETS.find((a) => a.gender === g);
                        if (matching) setDraftAvatarId(matching.id);
                      }}
                      className="w-full min-h-[38px] px-3 rounded-lg bg-[#FAF7F0] border border-[#D6CEBC] text-xs font-bold text-[#14202E]"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-[#475569]">Character Look</span>
                    <select
                      value={draftAvatarId}
                      onChange={(e) => setDraftAvatarId(e.target.value)}
                      className="w-full min-h-[38px] px-3 rounded-lg bg-[#FAF7F0] border border-[#D6CEBC] text-xs font-bold text-[#14202E]"
                    >
                      {AVATAR_PRESETS.filter((a) => a.gender === draftGender).map((a, idx) => (
                        <option key={a.id} value={a.id}>
                          Style {idx + 1} ({a.appearance.outfit.replace('_', ' ')})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-[#475569]">Short Bio / Teaching Motto</span>
                  <input
                    type="text"
                    value={draftBio}
                    maxLength={100}
                    placeholder="যেমন: ভালোবাসা ও গল্পের মাধ্যমে শিশুদের শেখানো আমার স্বপ্ন"
                    onChange={(e) => setDraftBio(e.target.value)}
                    className="w-full min-h-[38px] px-3 rounded-lg bg-[#FAF7F0] border border-[#D6CEBC] text-xs text-[#14202E]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] font-semibold text-[#475569]">Favorite Subject / Hobby</span>
                  <input
                    type="text"
                    value={draftHobby}
                    maxLength={60}
                    placeholder="যেমন: গান, ছবি আঁকা, বিজ্ঞান পরীক্ষা"
                    onChange={(e) => setDraftHobby(e.target.value)}
                    className="w-full min-h-[38px] px-3 rounded-lg bg-[#FAF7F0] border border-[#D6CEBC] text-xs text-[#14202E]"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const cleanName = draftName.trim() || save.playerName;
                    sfx.correct();
                    onUpdateProfile?.({
                      playerName: cleanName,
                      gender: draftGender,
                      avatarId: draftAvatarId,
                      bio: draftBio.trim(),
                      hobby: draftHobby.trim(),
                    });
                    setEditingProfile(false);
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" /> Save Changes
                </button>
              </div>
            )}
          </div>

          {/* 2-Minute Session Class Punctuality */}
          <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5">
            <div className="text-xs font-bold text-[#475569] mb-2">
              {lang === 'bn'
                ? 'সেশন ক্লাস সময়ানুবর্তিতা (প্রতি ২ মিনিটের ক্লাস)'
                : 'Session Class Punctuality (2-min schedule)'}
            </div>
            <div className="grid grid-cols-3 gap-2 text-center font-mono-num">
              <div className="rounded-lg bg-[#ECFDF5] py-2">
                <div className="text-base font-bold text-[#065F46]">{save.onTimeCount || 0}</div>
                <div className="text-[11px] text-[#047857]">On Time</div>
              </div>
              <div className="rounded-lg bg-[#FFFBEB] py-2">
                <div className="text-base font-bold text-[#92400E]">{save.lateCount || 0}</div>
                <div className="text-[11px] text-[#B45309]">Late</div>
              </div>
              <div className="rounded-lg bg-[#FEF2F2] py-2">
                <div className="text-base font-bold text-[#991B1B]">{save.missedClassesCount || 0}</div>
                <div className="text-[11px] text-[#B91C1C]">Missed</div>
              </div>
            </div>
          </div>

          {/* Campus Time-of-Day Lighting Control */}
          <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 space-y-2">
            <div className="text-xs font-bold text-[#475569]">
              {lang === 'bn' ? 'ক্যাম্পাসের আলো ও সময়' : 'Campus Time & Atmosphere'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'auto', label: lang === 'bn' ? 'অটো' : 'Auto', icon: Sparkles },
                  { id: 'morning', label: lang === 'bn' ? 'সকাল' : 'Morning', icon: Sun },
                  { id: 'noon', label: lang === 'bn' ? 'দুপুর' : 'Noon', icon: Sun },
                  { id: 'sunset', label: lang === 'bn' ? 'বিকাল' : 'Sunset', icon: Sunset },
                  { id: 'dusk', label: lang === 'bn' ? 'সন্ধ্যা' : 'Dusk', icon: Moon },
                ] as const
              ).map((m) => {
                const Icon = m.icon;
                const active = (save.timeOfDay || 'auto') === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      sfx.click();
                      onSetTimeOfDay(m.id);
                    }}
                    className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                      active
                        ? 'bg-[#172636] text-[#FDE68A]'
                        : 'bg-[#F3EFE4] text-[#475569] hover:bg-[#E5DEC9]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Campus Festival / Event Theme Selector */}
          {onSetFestivalTheme && (
            <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#475569]">
                <PartyPopper className="w-3.5 h-3.5 text-[#C5902E]" />
                <span>Campus Festival / Event Mode</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {FESTIVAL_THEMES.map((f) => {
                  const active = (save.festivalTheme || 'normal') === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        sfx.click();
                        onSetFestivalTheme(f.id);
                      }}
                      className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                        active
                          ? 'bg-[#C5902E] text-[#141C24]'
                          : 'bg-[#F3EFE4] text-[#475569] hover:bg-[#E5DEC9]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Method Subject (Pedagogy Paper) Picker — Pick 2 */}
          {onSelectMethodSubjects && (
            <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#475569]">Method Subjects (Choose 2)</span>
                <span className="font-mono-num text-[#1E3A5F] font-bold">
                  {methods[0]} & {methods[1]}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="text-[11px] font-semibold text-[#64748B] space-y-1">
                  <span>Method Paper I</span>
                  <select
                    value={methods[0]}
                    onChange={(e) => {
                      const next1 = e.target.value;
                      const next2 = methods[1] === next1 ? METHOD_SUBJECTS.find((m) => m !== next1) || 'English' : methods[1];
                      onSelectMethodSubjects([next1, next2]);
                    }}
                    className="w-full min-h-[36px] px-2 rounded-lg bg-[#FAF7F0] border border-[#D6CEBC] text-xs font-bold text-[#14202E]"
                  >
                    {METHOD_SUBJECTS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-[11px] font-semibold text-[#64748B] space-y-1">
                  <span>Method Paper II</span>
                  <select
                    value={methods[1]}
                    onChange={(e) => {
                      const next2 = e.target.value;
                      const next1 = methods[0] === next2 ? METHOD_SUBJECTS.find((m) => m !== next2) || 'Bengali' : methods[0];
                      onSelectMethodSubjects([next1, next2]);
                    }}
                    className="w-full min-h-[36px] px-2 rounded-lg bg-[#FAF7F0] border border-[#D6CEBC] text-xs font-bold text-[#14202E]"
                  >
                    {METHOD_SUBJECTS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          )}

          {/* Quick Campus Features Row */}
          {(onOpenShop || onOpenViva) && (
            <div className="grid grid-cols-2 gap-2.5">
              {onOpenShop && (
                <button
                  type="button"
                  onClick={onOpenShop}
                  className="inline-flex items-center justify-center gap-2 min-h-[40px] rounded-xl bg-[#EFE9DC] hover:bg-[#E2D9C5] border border-[#C5902E]/60 text-xs font-bold text-[#1E3A5F] cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#B45309]" />
                  Rewards Shop
                </button>
              )}
              {onOpenViva && (
                <button
                  type="button"
                  onClick={onOpenViva}
                  className="inline-flex items-center justify-center gap-2 min-h-[40px] rounded-xl bg-[#EFE9DC] hover:bg-[#E2D9C5] border border-[#C5902E]/60 text-xs font-bold text-[#1E3A5F] cursor-pointer"
                >
                  <Mic className="w-4 h-4 text-[#0F766E]" />
                  External Viva
                </button>
              )}
            </div>
          )}

          {/* Daily Campus Goals Checklist */}
          <div className="rounded-xl bg-white border border-[#D6CEBC] p-4 space-y-2.5">
            <div className="text-xs font-bold text-[#475569]">
              {lang === 'bn' ? 'আজকের ক্যাম্পাস লক্ষ্য (পুরস্কারসহ)' : 'Campus Goals & Bonus Rewards'}
            </div>
            {DAILY_GOAL_DEFS.map((g) => {
              const cur = Math.min(g.target, progressForGoal(g.id));
              const done = cur >= g.target;
              const claimed = dg.claimedIds.includes(g.id);
              return (
                <div
                  key={g.id}
                  className="flex items-center justify-between gap-3 py-2 border-b last:border-b-0 border-[#EFE9DC]"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-semibold text-[#14202E]">
                      {g.title[lang]}
                    </div>
                    <div className="text-[11px] text-[#64748B] font-mono-num">
                      {cur}/{g.target} · +{g.xpReward} XP · +{g.creditReward} Cr · +{g.hintReward} Hint
                    </div>
                  </div>
                  {claimed ? (
                    <span className="text-xs font-bold text-[#059669] shrink-0">
                      {lang === 'bn' ? 'সংগৃহীত' : 'Claimed'}
                    </span>
                  ) : done ? (
                    <button
                      type="button"
                      onClick={() => onClaimGoal(g.id, g.xpReward, g.creditReward, g.hintReward)}
                      className="min-h-[36px] px-3 rounded-lg bg-[#D9A441] text-[#141C24] text-xs font-bold cursor-pointer shrink-0"
                    >
                      {lang === 'bn' ? 'নাও' : 'Claim'}
                    </button>
                  ) : (
                    <span className="text-[11px] font-mono-num text-[#94A3B8] shrink-0">
                      {Math.round((cur / g.target) * 100)}%
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Semester Progress */}
          <div className="rounded-xl bg-white border border-[#D6CEBC] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#475569]">
              <span>{lang === 'bn' ? 'সেমিস্টারভিত্তিক অগ্রগতি' : 'Semester Progress'}</span>
              <span className="text-[#0F766E]">{grade}</span>
            </div>
            {([1, 2, 3, 4] as Semester[]).map((sem) => {
              const sq = quests.filter((q) => q.semester === sem);
              const done = sq.filter((q) => save.completedQuestIds.includes(q.id)).length;
              const pct = Math.round((done / sq.length) * 100);
              const passed = save.semExamsPassed.includes(sem);
              return (
                <div key={sem} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>
                      {lang === 'bn' ? `সেমিস্টার ${sem}` : `Semester ${sem}`}
                      {passed ? (lang === 'bn' ? ' · উত্তীর্ণ' : ' · Passed') : ''}
                    </span>
                    <span className="font-mono-num text-[#64748B]">
                      {done}/{sq.length}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#EAE3D2] overflow-hidden">
                    <div
                      className={`h-full transition-all ${passed ? 'bg-[#059669]' : 'bg-[#C5902E]'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Class Bell, Govt. School & Outreach Summary */}
          <div className="rounded-xl bg-white border border-[#D6CEBC] p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
            <div>
              <div className="font-mono-num text-base font-bold text-[#1E3A5F]">
                S{save.currentSemester || 1} · {save.classesDoneInSem || 0}/5
              </div>
              <div className="text-[11px] text-[#64748B]">
                {lang === 'bn' ? 'ক্লাস চক্র' : 'Class Cycle'}
              </div>
            </div>
            <div>
              <div className="font-mono-num text-base font-bold text-[#9A3412]">
                {Object.values(save.remedialCountBySem || {}).reduce((a, b) => a + b, 0)}
              </div>
              <div className="text-[11px] text-[#64748B]">
                {lang === 'bn' ? 'রিমেডিয়াল ক্লাস' : 'Remedials'}
              </div>
            </div>
            <div>
              <div className="font-mono-num text-base font-bold text-[#15803D]">
                {(save.govtSchoolDoneIds || []).length}/5
              </div>
              <div className="text-[11px] text-[#64748B]">
                {lang === 'bn' ? 'সরকারি স্কুল' : 'Govt. School'}
              </div>
            </div>
            <div>
              <div className="font-mono-num text-base font-bold text-[#0F766E]">
                {(save.outreachDoneIds || []).length}/4
              </div>
              <div className="text-[11px] text-[#64748B]">
                {lang === 'bn' ? 'আউটরিচ কাজ' : 'Outreach'}
              </div>
            </div>
          </div>

          {/* WBUTTEPA Learning Designs & Micro-Teaching Summary */}
          <div className="rounded-xl bg-[#EFE9DC]/70 border border-[#DFD6C2] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num text-[#1E3A5F]">
            <span>
              {lang === 'bn' ? 'লার্নিং ডিজাইন:' : 'Learning Designs:'}{' '}
              <strong>{Math.min(60, save.learningDesignsCount ?? (save.govtSchoolDoneIds || []).length * 12)}/60</strong>
            </span>
            <span>
              {lang === 'bn' ? 'মাইক্রো-টিচিং:' : 'Micro-Teaching:'}{' '}
              <strong>{(save.microSkillsDone || []).length}/5</strong>
            </span>
            <span>
              {lang === 'bn' ? 'ঐচ্ছিক:' : '1.4.11:'}{' '}
              <strong className="font-sans">
                {(OPTIONAL_COURSES_1411.find((o) => o.id === (save.optionalCourseId || 'opt_guidance')) || OPTIONAL_COURSES_1411[2]).name[lang]}
              </strong>
            </span>
          </div>

          {/* Badges */}
          <div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-[#14202E] mb-2.5">
              <Award className="w-4 h-4 text-[#C5902E]" />
              {lang === 'bn' ? 'পদক ও অর্জনসমূহ' : 'Earned Badges'} ({save.unlockedBadgeIds.length}/{BADGES.length})
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BADGES.map((b) => {
                const earned = save.unlockedBadgeIds.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`rounded-xl border p-3 text-left ${
                      earned
                        ? 'bg-[#FFFBEB] border-[#D9A441]'
                        : 'bg-[#F3EFE4]/60 border-[#DFD6C2] opacity-55'
                    }`}
                  >
                    <div className="text-xs font-bold text-[#14202E] flex items-center justify-between">
                      <span>{b.title[lang]}</span>
                      {earned && <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />}
                    </div>
                    <div className="text-[11px] text-[#64748B] mt-0.5">{b.description[lang]}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#DFD6C2]">
            <button
              type="button"
              onClick={onResetGame}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-3 rounded-xl border border-[#FCA5A5] text-[#991B1B] text-xs font-semibold hover:bg-[#FEF2F2] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {lang === 'bn' ? 'রিসেট' : 'Reset'}
            </button>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  sfx.correct();
                  downloadAchievementCardPng(save, collegeName);
                }}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl bg-[#D9A441] text-[#141C24] text-xs font-bold hover:bg-[#E8B857] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Save Card PNG
              </button>
              <button
                type="button"
                onClick={onOpenCertificate}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold hover:bg-[#274B7A] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Transcript
              </button>
              <button
                type="button"
                onClick={onOpenSheets}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#0F766E] text-white text-xs font-bold hover:bg-[#0D625B] cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                Sheets
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- UPGRADED CANTEEN (Stamina + 50/50 Hint Token Boosters) ----------------
export function CanteenModal({
  save,
  onBuyItem,
  onClose,
}: {
  save: PlayerSave;
  onBuyItem: (cost: number, staminaGain: number, confGain: number, hintGain: number) => void;
  onClose: () => void;
}) {
  const lang = save.language;
  const [speakingTag, setSpeakingTag] = useState('');
  const menuTag = 'bandana_didi_menu';

  const sections = useMemo(
    () => [
      {
        title: { bn: 'গরম চা ও ঠাণ্ডা পানীয়', en: 'Chai & Beverages' },
        items: [
          {
            id: 'ginger_chai',
            name: { bn: 'গরম আদা চা', en: 'Hot Ginger Chai' },
            desc: { bn: '+৩০ এনার্জি · +৫ আত্মবিশ্বাস', en: '+30 Stamina · +5 Confidence' },
            cost: 10,
            stamina: 30,
            conf: 5,
            hints: 0,
          },
          {
            id: 'masala_tea',
            name: { bn: 'মশলা দার্জিলিং চা', en: 'Masala Darjeeling Tea' },
            desc: { bn: '+৪০ এনার্জি · +৮ আত্মবিশ্বাস', en: '+40 Stamina · +8 Confidence' },
            cost: 15,
            stamina: 40,
            conf: 8,
            hints: 0,
          },
          {
            id: 'cold_coffee',
            name: { bn: 'কোল্ড কফি ও লেবু শরবত', en: 'Iced Coffee / Nimbu Pani' },
            desc: { bn: '+৪৫ এনার্জি · +১০ আত্মবিশ্বাস', en: '+45 Stamina · +10 Confidence' },
            cost: 20,
            stamina: 45,
            conf: 10,
            hints: 0,
          },
        ],
      },
      {
        title: { bn: 'ক্যাম্পাস জলখাবার ও স্ন্যাকস', en: 'Snacks & Tiffin' },
        items: [
          {
            id: 'singara',
            name: { bn: 'মুচমুচে আলু সিঙ্গারা (২টি)', en: 'Crispy Veg Singara (2 pcs)' },
            desc: { bn: '+৪০ এনার্জি · +৬ আত্মবিশ্বাস', en: '+40 Stamina · +6 Confidence' },
            cost: 15,
            stamina: 40,
            conf: 6,
            hints: 0,
          },
          {
            id: 'aloo_chop',
            name: { bn: 'আলুর চপ ও ঝাল মুড়ি', en: 'Aloo Chop & Jhal Muri' },
            desc: { bn: '+৪৮ এনার্জি · +৭ আত্মবিশ্বাস', en: '+48 Stamina · +7 Confidence' },
            cost: 18,
            stamina: 48,
            conf: 7,
            hints: 0,
          },
          {
            id: 'egg_roll',
            name: { bn: 'কলকাতা এগ রোল', en: 'Kolkata Egg Roll' },
            desc: { bn: '+৬৫ এনার্জি · +১০ আত্মবিশ্বাস', en: '+65 Stamina · +10 Confidence' },
            cost: 28,
            stamina: 65,
            conf: 10,
            hints: 0,
          },
          {
            id: 'luchi_aloor_dom',
            name: { bn: 'লুচি ও আলুর দম', en: 'Luchi & Aloor Dom' },
            desc: { bn: '+৭৫ এনার্জি · +১২ আত্মবিশ্বাস', en: '+75 Stamina · +12 Confidence' },
            cost: 32,
            stamina: 75,
            conf: 12,
            hints: 0,
          },
        ],
      },
      {
        title: { bn: 'স্টাডি কম্বো ও হিন্ট বুস্টার', en: 'Study Combos & Boosters' },
        items: [
          {
            id: 'biscuit_hint',
            name: { bn: 'বাদাম বিস্কুট ও হিন্ট প্যাক', en: 'Almond Biscuit & Hint Pack' },
            desc: { bn: '+২৫ এনার্জি · +২টি 50/50 হিন্ট', en: '+25 Stamina · +2 50/50 Hints' },
            cost: 35,
            stamina: 25,
            conf: 5,
            hints: 2,
          },
          {
            id: 'chai_singara_combo',
            name: { bn: 'চা ও সিঙ্গারা কম্বো', en: 'Chai & Singara Combo' },
            desc: { bn: '+৬০ এনার্জি · +১০ আত্মবিশ্বাস · +১ হিন্ট', en: '+60 Stamina · +10 Confidence · +1 Hint' },
            cost: 40,
            stamina: 60,
            conf: 10,
            hints: 1,
          },
          {
            id: 'full_tiffin',
            name: { bn: 'স্পেশাল ক্যাম্পাস টিফিন প্ল্যাটার', en: 'Special Campus Tiffin Platter' },
            desc: { bn: '১০০% এনার্জি · +১৫ আত্মবিশ্বাস · +২ হিন্ট', en: 'Full Stamina · +15 Confidence · +2 Hints' },
            cost: 55,
            stamina: 100,
            conf: 15,
            hints: 2,
          },
        ],
      },
    ],
    []
  );

  const menuSpeechText = useMemo(() => {
    const names = sections.flatMap((s) => s.items.map((it) => it.name.bn));
    return `নমস্কার, আমি বন্দনা দিদি। আজ আমাদের ক্যান্টিনের মেনুতে রয়েছে, ${names.join(', ')}। কী নেবে বলো?`;
  }, [sections]);

  useEffect(() => {
    const unsub = subscribeSpeechState(setSpeakingTag);
    if (!save.muted) {
      speakLecture(menuSpeechText, menuTag, 'bn', 'female');
    }
    return () => {
      unsub();
      stopLectureSpeech();
    };
  }, [menuSpeechText, save.muted]);

  const isMenuSpeaking = speakingTag === menuTag;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/70 p-3 backdrop-blur-[2px]">
      <div className="w-full max-w-lg max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/60 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#7C2D12] text-[#FAF7F0] shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Coffee className="w-5 h-5 text-[#FDE68A] shrink-0" />
            <div className="min-w-0">
              <h3 className="font-display font-bold truncate">
                Bandana Didi · Canteen Menu
              </h3>
              <p className="text-[11px] text-[#FDE68A]/90 truncate">
                {lang === 'bn' ? 'বন্দনা দিদির কণ্ঠে আজকের সব খাবার শোনো' : 'Listen to Bandana Didi reading today’s full menu'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (isMenuSpeaking) {
                  stopLectureSpeech();
                } else {
                  speakLecture(menuSpeechText, menuTag, 'bn', 'female');
                }
              }}
              className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg bg-[#D9A441] text-[#141C24] text-[11px] font-bold cursor-pointer"
            >
              {isMenuSpeaking ? <Square className="w-3 h-3 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
              {isMenuSpeaking ? 'Stop' : 'Menu'}
            </button>
            <button
              type="button"
              onClick={() => {
                stopLectureSpeech();
                onClose();
              }}
              className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="px-5 py-2.5 bg-[#F5EDE0] border-b border-[#DFD6C2] flex justify-between text-xs font-semibold text-[#64748B] tabular-nums shrink-0">
          <span>{lang === 'bn' ? `এনার্জি: ${save.stamina}%` : `Stamina: ${save.stamina}%`}</span>
          <span className="inline-flex items-center gap-1">
            <Lightbulb className="w-3.5 h-3.5 text-[#D97706]" />
            {save.hintTokens ?? 3}
          </span>
          <span className="font-bold text-[#7C2D12]">{save.credits} Cr</span>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-5 space-y-5">
          {sections.map((section) => (
            <div key={section.title.en} className="space-y-2">
              <h4 className="text-xs font-bold tracking-wide text-[#7C2D12] px-0.5">
                {section.title[lang]}
              </h4>
              <div className="space-y-2">
                {section.items.map((it) => {
                  const canAfford = save.credits >= it.cost;
                  return (
                    <div
                      key={it.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-white border border-[#D6CEBC] px-3.5 py-3"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-[#14202E]">{it.name[lang]}</div>
                        <div className="text-xs text-[#64748B] mt-0.5">{it.desc[lang]}</div>
                      </div>
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => onBuyItem(it.cost, it.stamina, it.conf, it.hints)}
                        className="min-h-[40px] px-4 rounded-lg bg-[#9A3412] text-white text-xs font-bold font-mono-num disabled:opacity-40 hover:bg-[#7C2D12] cursor-pointer shrink-0"
                      >
                        {it.cost} Cr
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------- PRINTABLE OFFICIAL TRANSCRIPT & CERTIFICATE ----------------
export function CertificateModal({
  save,
  quests,
  collegeLogoUrl,
  onOpenSheets,
  onClose,
}: {
  save: PlayerSave;
  quests: QuestDef[];
  collegeLogoUrl?: string;
  onOpenSheets: () => void;
  onClose: () => void;
}) {
  const lang = save.language;
  const entries = Object.values(save.answeredQuestions);
  const attempted = entries.length;
  const correct = entries.filter((e) => e.correct).length;
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
  const grade = calculateGrade(accuracy, save.semExamsPassed.length);
  const graduated = save.semExamsPassed.length === 4;
  const marks = computeOfficialMarks(save);
  const selectedOpt =
    OPTIONAL_COURSES_1411.find((o) => o.id === (save.optionalCourseId || 'opt_guidance')) ||
    OPTIONAL_COURSES_1411[2];
  const ldCount = Math.min(60, save.learningDesignsCount ?? (save.govtSchoolDoneIds || []).length * 12);
  const microCount = (save.microSkillsDone || []).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B121B]/78 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-2xl bg-[#FAF7F0] text-[#1C242B] border-[3px] border-[#C5902E] shadow-2xl p-5 sm:p-8 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={collegeLogoUrl || GAME_ASSETS.badgeSeal}
              alt="College Seal"
              referrerPolicy="no-referrer"
              className="h-14 w-14 rounded-full object-cover border-2 border-[#C5902E] bg-white"
            />
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#9A3412]">
                WBUTTEPA · TWO-YEAR B.ED. · 2000 MARKS · 80 CREDITS
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#14202E]">
                {graduated
                  ? lang === 'bn'
                    ? 'বি.এড. স্নাতক সম্মান সনদ'
                    : 'B.Ed. Graduation Honors Certificate'
                  : lang === 'bn'
                    ? 'প্রগতিশীল রেজাল্ট কার্ড ও মার্কশিট'
                    : 'B.Ed. Progress Transcript & Marksheet'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-[#64748B] hover:bg-[#EFE9DC] cursor-pointer print:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-xl bg-white border border-[#D6CEBC] p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="text-[11px] text-[#64748B]">{lang === 'bn' ? 'শিক্ষার্থীর নাম' : 'Student Name'}</div>
            <div className="font-bold text-[#14202E] mt-0.5">{save.playerName}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#64748B]">College Unique ID</div>
            <div className="font-mono-num font-bold text-[#1E3A5F] mt-0.5">{save.rollNumber}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#64748B]">{lang === 'bn' ? 'মোট নম্বর' : 'Total Marks'}</div>
            <div className="font-mono-num font-bold text-[#1E3A5F] mt-0.5">
              {marks.grandTotal}/2000
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#64748B]">{lang === 'bn' ? 'সামগ্রিক গ্রেড' : 'Overall Grade'}</div>
            <div className="font-bold text-[#0F766E] mt-0.5">{grade}</div>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-[#D6CEBC] overflow-x-auto">
          <table className="w-full min-w-[460px] text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-[#F5EFE6] border-b border-[#D6CEBC] text-left text-[#64748B]">
                <th className="py-2 px-3 font-semibold">{lang === 'bn' ? 'সেমিস্টার' : 'Semester'}</th>
                <th className="py-2 px-2.5 font-semibold text-right">{lang === 'bn' ? 'তত্ত্ব' : 'Theory'}</th>
                <th className="py-2 px-2.5 font-semibold text-right">{lang === 'bn' ? 'প্র্যাকটিকাম' : 'Practicum'}</th>
                <th className="py-2 px-2.5 font-semibold text-right">{lang === 'bn' ? 'মোট / ৫০০' : 'Marks /500'}</th>
                <th className="py-2 px-2.5 font-semibold text-right">{lang === 'bn' ? 'ক্রেডিট' : 'Cr /20'}</th>
                <th className="py-2 px-3 font-semibold text-right">{lang === 'bn' ? 'অবস্থা' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE9DC] tabular-nums">
              {marks.rows.map((r) => (
                <tr key={r.semester}>
                  <td className="py-2.5 px-3 font-semibold text-[#14202E]">
                    {lang === 'bn' ? `সেমিস্টার ${r.semester}` : `Semester ${r.semester}`}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono-num">
                    {r.theoryEarned}/{r.theoryMax}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono-num">
                    {r.practicumEarned}/{r.practicumMax}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono-num font-bold text-[#1E3A5F]">
                    {r.totalEarned}/500
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono-num">
                    {r.creditsEarned}/20
                  </td>
                  <td className={`py-2.5 px-3 text-right font-bold text-xs ${r.passed ? 'text-[#059669]' : 'text-[#92400E]'}`}>
                    {r.passed
                      ? lang === 'bn'
                        ? 'উত্তীর্ণ'
                        : 'PASSED'
                      : lang === 'bn'
                        ? 'চলমান'
                        : 'ACTIVE'}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#EFE9DC]/75 font-bold text-[#14202E]">
                <td className="py-2.5 px-3" colSpan={3}>
                  {lang === 'bn' ? 'সর্বমোট (WBUTTEPA)' : 'GRAND TOTAL'}
                </td>
                <td className="py-2.5 px-2.5 text-right font-mono-num text-[#1E3A5F]">
                  {marks.grandTotal}/2000
                </td>
                <td className="py-2.5 px-2.5 text-right font-mono-num">{marks.totalCredits}/80</td>
                <td className="py-2.5 px-3 text-right text-xs text-[#0F766E]">{accuracy}%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-xl bg-[#EFE9DC]/70 border border-[#DFD6C2] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#334155]">
          <span>
            <strong>{lang === 'bn' ? 'কোর্স 1.4.11 ঐচ্ছিক:' : 'Course 1.4.11 Optional:'}</strong>{' '}
            {selectedOpt.name[lang]}
          </span>
          <span className="font-mono-num">
            {lang === 'bn' ? 'লার্নিং ডিজাইন:' : 'Learning Designs:'} {ldCount}/60 ·{' '}
            {lang === 'bn' ? 'মাইক্রো-টিচিং:' : 'Micro-Skills:'} {microCount}/5
          </span>
        </div>

        {/* Attendance & Punctuality Streak Badge */}
        {(() => {
          const onTime = save.onTimeCount || 0;
          const late = save.lateCount || 0;
          const missed = save.missedClassesCount || 0;
          const streak = save.loginStreak || 1;
          const tier =
            onTime >= 5 || streak >= 7
              ? {
                  label: 'Gold Punctuality Badge',
                  sub: lang === 'bn' ? 'নিয়মিত ও সময়নিষ্ঠ শিক্ষক-প্রশিক্ষার্থী' : 'Exemplary Punctual Trainee',
                  cls: 'bg-[#FFFBEB] border-[#D9A441] text-[#92400E]',
                }
              : onTime >= 2 || streak >= 3
                ? {
                    label: 'Silver Regular Badge',
                    sub: lang === 'bn' ? 'ধারাবাহিক উপস্থিতি বজায় রেখেছ' : 'Consistent Class Attendance',
                    cls: 'bg-[#F1F5F9] border-[#94A3B8] text-[#334155]',
                  }
                : {
                    label: 'Rising Trainee Badge',
                    sub: lang === 'bn' ? 'সময়মতো ক্লাসে যোগ দিয়ে গোল্ড ব্যাজ অর্জন করো' : 'Join classes on time to earn Gold!',
                    cls: 'bg-[#F0FDFA] border-[#0F766E]/60 text-[#115E59]',
                  };
          return (
            <div className={`rounded-xl border-2 px-4 py-3 flex flex-wrap items-center justify-between gap-2 ${tier.cls}`}>
              <div className="flex items-center gap-2.5">
                <Award className="w-6 h-6 shrink-0" />
                <div>
                  <div className="text-xs sm:text-sm font-bold">{tier.label}</div>
                  <div className="text-[11px] opacity-85">{tier.sub}</div>
                </div>
              </div>
              <div className="text-[11px] font-mono-num font-bold">
                Streak {streak}d · On-Time {onTime} · Late {late} · Missed {missed}
              </div>
            </div>
          );
        })()}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#DFD6C2] text-xs text-[#64748B]">
          <span className="font-mono-num">
            Lv.{save.level} · {save.xp} XP · {quests.filter((q) => save.completedQuestIds.includes(q.id)).length}/{quests.length} Ch · School {(save.govtSchoolDoneIds || []).length}/5 · Outreach {(save.outreachDoneIds || []).length}/4
          </span>
          <div className="flex items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              {lang === 'bn' ? 'প্রিন্ট / PDF' : 'Print / PDF'}
            </button>
            <button
              type="button"
              onClick={onOpenSheets}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Sheets
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- QUEST COMPLETE MODAL ----------------
export function QuestCompleteModal({
  language,
  questTitle,
  xp,
  credits,
  score,
  total,
  badge,
  note,
  isExam,
  examPassed,
  needsRemedial,
  collegeLogoUrl,
  onClose,
}: {
  language: Language;
  questTitle: { bn: string; en: string };
  xp: number;
  credits: number;
  score?: number;
  total?: number;
  badge?: BadgeDef;
  note?: StudyNoteDef;
  isExam?: boolean;
  examPassed?: boolean;
  needsRemedial?: boolean;
  collegeLogoUrl?: string;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B121B]/75 p-4 backdrop-blur-[2px]">
      <div className="w-full max-w-md rounded-2xl bg-[#FAF7F0] text-[#1C242B] border-2 border-[#D9A441] shadow-2xl p-6 text-center space-y-4">
        <img
          src={collegeLogoUrl || GAME_ASSETS.badgeSeal}
          alt="Academic seal"
          referrerPolicy="no-referrer"
          className="h-16 w-16 mx-auto rounded-full object-cover border-2 border-[#D9A441] bg-white"
        />

        <div>
          <p className="text-xs font-bold text-[#9A3412]">
            {isExam && examPassed === false
              ? language === 'bn'
                ? '৪০%-এর কম নম্বর · রিমেডিয়াল ক্লাস আবশ্যক'
                : 'Below 40% · Remedial Class Required'
              : language === 'bn'
                ? 'অধ্যায় সম্পন্ন!'
                : 'Complete!'}
          </p>
          <h3 className="font-display text-xl font-bold text-[#14202E] mt-1">
            {questTitle[language]}
          </h3>
        </div>

        <div className="text-sm text-[#475569] tabular-nums space-y-1">
          {typeof score === 'number' && typeof total === 'number' && (
            <p className="font-semibold text-[#1E3A5F]">
              {language === 'bn'
                ? `স্কোর: ${score}/${total} (${Math.round((score / Math.max(1, total)) * 100)}%)`
                : `Score: ${score}/${total} (${Math.round((score / Math.max(1, total)) * 100)}%)`}
            </p>
          )}
          <p className="font-mono-num text-xs">
            +{xp} XP · +{credits} Credits
          </p>
        </div>

        {needsRemedial && (
          <div className="rounded-xl bg-[#FFF7ED] border border-[#F97316] p-3 text-left text-xs text-[#9A3412]">
            {language === 'bn'
              ? 'অধ্যক্ষ ড. গৌতম দাসের বিশেষ রিমেডিয়াল ক্লাস সম্পন্ন করো। এরপর পুনরায় পরীক্ষায় সব প্রশ্ন সম্পূর্ণ নতুনভাবে পরিবর্তিত হয়ে যাবে!'
              : 'Complete Principal Dr. Goutam Das’s Special Remedial Class in his chamber (or tap the banner). Your next exam will feature a completely fresh set of questions!'}
          </div>
        )}

        {badge && (
          <div className="rounded-xl bg-[#FFFBEB] border border-[#D9A441] p-3 text-left text-xs">
            <div className="font-bold text-[#92400E]">
              {language === 'bn' ? 'নতুন পদক অর্জন:' : 'Badge Unlocked:'} {badge.title[language]}
            </div>
            <div className="text-[#78350F] mt-0.5">{badge.description[language]}</div>
          </div>
        )}

        {note && (
          <div className="rounded-xl bg-[#EFF6FF] border border-[#93C5FD] p-3 text-left text-xs">
            <div className="font-bold text-[#1E3A8A]">
              {language === 'bn' ? 'নোটবুকে যুক্ত হয়েছে:' : 'Added to Notebook:'} {note.title[language]}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[46px] rounded-xl bg-[#1E3A5F] text-white text-sm font-bold hover:bg-[#274B7A] cursor-pointer"
        >
          {needsRemedial
            ? language === 'bn'
              ? 'রিমেডিয়াল ক্লাসে যাও'
              : 'Go to Remedial Class'
            : language === 'bn'
              ? 'ক্যাম্পাসে ফিরে যাও'
              : 'Return to Campus'}
        </button>
      </div>
    </div>
  );
}
