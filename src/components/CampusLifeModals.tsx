import { useEffect, useState } from 'react';
import {
  X,
  Bell,
  CheckCircle2,
  XCircle,
  GraduationCap,
  School,
  HeartHandshake,
  ArrowRight,
  RefreshCw,
  Clock,
  CloudRain,
  Volume2,
  Square,
  MessageCircle,
} from 'lucide-react';
import { GAME_ASSETS } from '../game/assets';
import {
  getNpcVoiceGender,
  sfx,
  speakLecture,
  stopLectureSpeech,
  subscribeSpeechState,
} from '../game/audio';
import { CLASSMATE_PROFILES } from '../game/classmatesData';
import { getQuestionById } from '../game/questions';
import {
  ActivityScenarioDef,
  BED_COURSE_OVERVIEW,
  CLASS_FACULTY_POOL,
  CLASSES_PER_SEMESTER,
  getRemedialQuestions,
  GOVT_SCHOOL_ACTIVITIES,
  LATE_ENTRY_OPTIONS,
  LateEntryOption,
  MONSOON_VILLAGE_ACTIVITIES,
  OUTREACH_PROGRAMS,
} from '../game/scheduleData';
import { Language, QuestionDef, Semester } from '../game/types';

// ---------------- 1. SHARED CLASSROOM LECTURE & BELL SESSION ----------------
export function ClassSessionModal({
  language,
  semester,
  classNumber,
  teacherId,
  questionIds,
  onAnswerQuestion,
  onFinishClass,
  onClose,
}: {
  language: Language;
  semester: Semester;
  classNumber: number;
  teacherId: string;
  questionIds: string[];
  onAnswerQuestion: (q: QuestionDef, isCorrect: boolean) => void;
  onFinishClass: (correctCount: number, totalCount: number) => void;
  onClose: () => void;
}) {
  const teacher = CLASS_FACULTY_POOL.find((f) => f.id === teacherId) || CLASS_FACULTY_POOL[0];
  const questions = questionIds
    .map((id) => getQuestionById(id))
    .filter((q): q is QuestionDef => Boolean(q));

  const [step, setStep] = useState<'intro' | number>('intro');
  const [introTab, setIntroTab] = useState<'lecture' | 'overview'>('lecture');
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [readAllMode, setReadAllMode] = useState<boolean>(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [speakingTag, setSpeakingTag] = useState('');

  useEffect(() => {
    const unsub = subscribeSpeechState(setSpeakingTag);
    return () => {
      unsub();
      stopLectureSpeech();
    };
  }, []);

  const q = typeof step === 'number' ? questions[step] : undefined;

  const lectureTag = `class_lecture_${teacher.id}`;
  const lectureNarration = [
    `${teacher.name.bn} বলছেন। ${teacher.subject.bn}।`,
    teacher.lecture.unitSummary.bn,
    ...(teacher.lecture.learningObjectives?.length
      ? ['আজকের শিক্ষণের লক্ষ্য।', ...teacher.lecture.learningObjectives.map((o, i) => `${i + 1}। ${o.bn}`)]
      : []),
    'মূল ধারণাগুলো হলো।',
    ...teacher.lecture.keyPoints.map((pt, i) => `${i + 1}। ${pt.bn}`),
    ...(teacher.lecture.realExample ? [`বাস্তব উদাহরণ। ${teacher.lecture.realExample.bn}`] : []),
    ...(teacher.lecture.examFocus ? [`পরীক্ষা ও ভাইভা ফোকাস। ${teacher.lecture.examFocus.bn}`] : []),
    teacher.lecture.classroomTip.bn,
    ...(teacher.lecture.summaryTakeaway ? [teacher.lecture.summaryTakeaway.bn] : []),
  ].join(' ');

  const handleToggleLectureAudio = () => {
    if (speakingTag === lectureTag) {
      stopLectureSpeech();
    } else {
      speakLecture(lectureNarration, lectureTag, 'bn', teacher.gender);
    }
  };

  const handleSelect = (idx: number) => {
    if (!q || selected !== null) return;
    setSelected(idx);
    const right = idx === q.correctIndex;
    if (right) {
      sfx.correct();
      setCorrectCount((c) => c + 1);
    } else {
      sfx.wrong();
    }
    onAnswerQuestion(q, right);
  };

  const handleNext = () => {
    stopLectureSpeech();
    if (step === 'intro') {
      sfx.click();
      setStep(0);
      return;
    }
    if (step + 1 >= questions.length) {
      onFinishClass(correctCount, questions.length);
    } else {
      setSelected(null);
      setStep(step + 1);
    }
  };

  const handleClose = () => {
    stopLectureSpeech();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/75 p-2.5 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        <div className="relative flex items-end justify-between gap-2 px-4 py-3 sm:px-6 h-28 sm:h-32 text-[#FAF7F0] shrink-0 overflow-hidden bg-[#1E3A5F]">
          <img
            src={GAME_ASSETS.classroomScene}
            alt="Sunlit heritage B.Ed. classroom"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111C28]/92 via-[#111C28]/45 to-[#111C28]/25" />
          <div className="relative flex items-center gap-2.5 min-w-0">
            <Bell className="w-5 h-5 text-[#FDE68A] shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-mono-num text-[#FDE68A]">
                {language === 'bn'
                  ? `সেমিস্টার ${semester} · ক্লাস ${classNumber}/${CLASSES_PER_SEMESTER}`
                  : `SEM ${semester} · CLASS ${classNumber}/${CLASSES_PER_SEMESTER}`}
              </div>
              <h3 className="font-display text-sm sm:text-base font-bold truncate drop-shadow">
                {teacher.subject[language]}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close class"
            className="relative h-9 w-9 rounded-full bg-black/45 flex items-center justify-center hover:bg-black/65 cursor-pointer shrink-0 self-start"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-6 space-y-4">
          {step === 'intro' ? (
            <>
              <div className="flex items-center justify-between gap-3 rounded-xl bg-white border border-[#D6CEBC] p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  {teacher.portrait ? (
                    <img
                      src={teacher.portrait}
                      alt={teacher.name.en}
                      referrerPolicy="no-referrer"
                      className="h-12 w-12 rounded-full object-cover object-top border-2 border-[#D9A441] shrink-0"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-[#1E3A5F] text-[#FDE68A] flex items-center justify-center font-display font-bold text-lg border-2 border-[#D9A441] shrink-0">
                      {teacher.name.en.split(' ').slice(-1)[0][0]}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="font-bold text-sm sm:text-base text-[#14202E] truncate">{teacher.name[language]}</div>
                    <div className="text-xs text-[#64748B] truncate">{teacher.role[language]}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleToggleLectureAudio}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-lg text-xs font-bold shrink-0 cursor-pointer ${
                    speakingTag === lectureTag
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-[#1E3A5F] text-[#FEF3C7]'
                  }`}
                >
                  {speakingTag === lectureTag ? (
                    <>
                      <Square className="w-3 h-3 fill-current" />
                      {language === 'bn' ? 'অডিও বন্ধ' : 'Stop Audio'}
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      {language === 'bn' ? 'শোনো' : 'Listen'}
                    </>
                  )}
                </button>
              </div>

              {/* Clean Tab Switcher: Today's Lecture vs Complete B.Ed. Course Overview */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#EAE4D3]">
                <button
                  type="button"
                  onClick={() => setIntroTab('lecture')}
                  className={`flex-1 min-h-[38px] rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    introTab === 'lecture'
                      ? 'bg-[#1E3A5F] text-[#FEF3C7] shadow-sm'
                      : 'text-[#475569] hover:text-[#14202E]'
                  }`}
                >
                  {language === 'bn' ? 'আজকের বিস্তারিত লেকচার' : "Today's Lecture"}
                </button>
                <button
                  type="button"
                  onClick={() => setIntroTab('overview')}
                  className={`flex-1 min-h-[38px] rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    introTab === 'overview'
                      ? 'bg-[#1E3A5F] text-[#FEF3C7] shadow-sm'
                      : 'text-[#475569] hover:text-[#14202E]'
                  }`}
                >
                  {language === 'bn' ? 'সম্পূর্ণ বি.এড. কোর্স' : 'Full B.Ed. Course'}
                </button>
              </div>

              {introTab === 'lecture' ? (
                <div className="space-y-3">
                  {/* Friendly Mode Switcher: Easy Step Cards vs Full Notes */}
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <div className="font-mono-num font-bold text-[#92400E] truncate">
                      {teacher.lecture.courseCodes}
                    </div>
                    <button
                      type="button"
                      onClick={() => setReadAllMode((v) => !v)}
                      className="shrink-0 whitespace-nowrap rounded-lg border border-[#D6CEBC] bg-white px-2.5 py-1 font-bold text-[#1E3A5F] hover:bg-[#F5EFE6] cursor-pointer"
                    >
                      {readAllMode
                        ? language === 'bn'
                          ? 'ধাপে ধাপে পড়ো'
                          : 'Step Cards'
                        : language === 'bn'
                          ? 'সব একসাথে পড়ো'
                          : 'Read All'}
                    </button>
                  </div>

                  {!readAllMode ? (
                    <>
                      {/* Crisp 4-Step Story Progress Bar */}
                      <div className="flex items-center gap-1.5">
                        {[
                          language === 'bn' ? '১. পরিচিতি' : '1. Overview',
                          language === 'bn' ? '২. মূল কথা' : '2. Core Ideas',
                          language === 'bn' ? '৩. উদাহরণ' : '3. Example',
                          language === 'bn' ? '৪. পরীক্ষা টিপস' : '4. Exam Tips',
                        ].map((lbl, idx) => (
                          <button
                            key={lbl}
                            type="button"
                            onClick={() => setSlideIdx(idx)}
                            className={`flex-1 min-w-0 rounded-lg py-1.5 px-1 text-[10px] sm:text-[11px] font-bold truncate cursor-pointer transition-colors ${
                              slideIdx === idx
                                ? 'bg-[#1E3A5F] text-[#FEF3C7]'
                                : idx < slideIdx
                                  ? 'bg-[#DCFCE7] text-[#166534]'
                                  : 'bg-[#EAE4D3] text-[#475569]'
                            }`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>

                      {/* Bite-Sized Easy Card View */}
                      {slideIdx === 0 && (
                        <div className="space-y-3 rounded-xl bg-[#FFFBEB] border border-[#E5C97B] p-4 sm:p-5">
                          <div className="text-[11px] font-mono-num text-[#B45309]">
                            {teacher.lecture.creditsAndMarks}
                          </div>
                          <p className="text-sm sm:text-[15px] text-[#451A03] leading-relaxed font-medium">
                            {teacher.lecture.unitSummary[language]}
                          </p>
                          {teacher.lecture.learningObjectives && teacher.lecture.learningObjectives.length > 0 && (
                            <div className="pt-2 border-t border-[#E5C97B]/60 space-y-1.5">
                              <div className="text-xs font-bold text-[#166534]">
                                {language === 'bn' ? 'এই ছোট্ট পাঠ শেষে তুমি যা পারবে:' : 'After this quick lesson you will know:'}
                              </div>
                              <ul className="space-y-1.5">
                                {teacher.lecture.learningObjectives.map((obj, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#14532D] leading-relaxed">
                                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#15803D] shrink-0" />
                                    <span>{obj[language]}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}

                      {slideIdx === 1 && (
                        <div className="rounded-xl bg-white border border-[#D6CEBC] p-4 sm:p-5 space-y-3">
                          <div className="text-xs sm:text-sm font-bold text-[#1E3A5F]">
                            {language === 'bn' ? 'সহজ ভাষায় মূল ধারণাগুলো' : 'Key Ideas in Simple Points'}
                          </div>
                          <ul className="space-y-2.5">
                            {teacher.lecture.keyPoints.map((pt, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 rounded-lg bg-[#FAF7F0] px-3 py-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed"
                              >
                                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#1E3A5F] text-[10px] font-mono-num font-bold text-[#FEF3C7] shrink-0">
                                  {idx + 1}
                                </span>
                                <span>{pt[language]}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {slideIdx === 2 && (
                        <div className="space-y-3">
                          {teacher.lecture.realExample && (
                            <div className="rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] p-4 sm:p-5 space-y-1.5">
                              <div className="text-xs sm:text-sm font-bold text-[#5B21B6]">
                                {language === 'bn' ? 'স্কুলের আসল উদাহরণ (মনে রাখা একদম সহজ!)' : 'Real School Example (Easy to Remember!)'}
                              </div>
                              <p className="text-sm text-[#3B0764] leading-relaxed">
                                {teacher.lecture.realExample[language]}
                              </p>
                            </div>
                          )}
                          {teacher.lecture.keyTerms && teacher.lecture.keyTerms.length > 0 && (
                            <div className="rounded-xl bg-white border border-[#D6CEBC] p-4 space-y-2">
                              <div className="text-xs font-bold text-[#1E3A5F]">
                                {language === 'bn' ? 'মনে রাখার মতো সহজ শব্দার্থ' : 'Quick Key Terms'}
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {teacher.lecture.keyTerms.map((item) => (
                                  <div
                                    key={item.term}
                                    className="rounded-lg bg-[#FAF7F0] border border-[#E6DEC9] px-3 py-2 text-xs leading-relaxed"
                                  >
                                    <div className="font-mono-num font-bold text-[#1E3A5F]">{item.term}</div>
                                    <div className="text-[#475569]">{item.meaning[language]}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {slideIdx === 3 && (
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-3.5 text-xs sm:text-sm text-[#065F46] leading-relaxed">
                              <div className="font-bold mb-1">
                                {language === 'bn' ? 'ক্লাসরুমের সেরা টিপস' : 'Classroom Tip'}
                              </div>
                              {teacher.lecture.classroomTip[language]}
                            </div>
                            <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-3.5 text-xs sm:text-sm text-[#1E40AF] leading-relaxed">
                              <div className="font-bold mb-1">
                                {language === 'bn' ? 'প্র্যাকটিকামে কোথায় লাগবে' : 'Practicum Link'}
                              </div>
                              {teacher.lecture.practicumLink[language]}
                            </div>
                          </div>
                          {teacher.lecture.examFocus && (
                            <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3.5 space-y-1">
                              <div className="text-xs font-bold text-[#991B1B]">
                                {language === 'bn' ? 'পরীক্ষা ও ভাইভায় যা আসে' : 'Exam & Viva Focus'}
                              </div>
                              <p className="text-xs sm:text-sm text-[#7F1D1D] leading-relaxed">
                                {teacher.lecture.examFocus[language]}
                              </p>
                            </div>
                          )}
                          {teacher.lecture.summaryTakeaway && (
                            <div className="rounded-xl bg-[#1E3A5F] text-[#FEF3C7] px-4 py-3 text-sm font-medium italic leading-relaxed text-center">
                              “{teacher.lecture.summaryTakeaway[language]}”
                            </div>
                          )}
                        </div>
                      )}

                      {/* Simple Back / Next Slide Buttons */}
                      <div className="flex items-center gap-2.5 pt-1">
                        {slideIdx > 0 && (
                          <button
                            type="button"
                            onClick={() => setSlideIdx((s) => Math.max(0, s - 1))}
                            className="min-h-[46px] px-4 rounded-xl border border-[#D6CEBC] bg-white text-xs sm:text-sm font-bold text-[#334155] hover:bg-[#F5EFE6] cursor-pointer"
                          >
                            {language === 'bn' ? '← আগে' : '← Back'}
                          </button>
                        )}
                        {slideIdx < 3 ? (
                          <button
                            type="button"
                            onClick={() => {
                              sfx.click();
                              setSlideIdx((s) => Math.min(3, s + 1));
                            }}
                            className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] text-white text-sm font-bold hover:bg-[#274B7A] cursor-pointer"
                          >
                            {language === 'bn'
                              ? `পরের ধাপ (${slideIdx + 2}/4)`
                              : `Next Step (${slideIdx + 2}/4)`}
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleNext}
                            className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] text-white text-sm font-bold hover:bg-[#166534] cursor-pointer"
                          >
                            {language === 'bn'
                              ? `মজার কুইজ শুরু করো (${questions.length}টি)`
                              : `Start Quick Quiz (${questions.length} Qs)`}
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Full One-Page Notes Mode (for exam revision!) */}
                      <div className="rounded-xl bg-[#FFFBEB] border border-[#E5C97B] p-3.5 space-y-1.5">
                        <div className="text-[11px] font-mono-num text-[#B45309]">
                          {teacher.lecture.creditsAndMarks}
                        </div>
                        <p className="text-xs sm:text-sm text-[#451A03] leading-relaxed pt-1">
                          {teacher.lecture.unitSummary[language]}
                        </p>
                      </div>
                      {teacher.lecture.learningObjectives && teacher.lecture.learningObjectives.length > 0 && (
                        <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] p-3.5 space-y-1.5">
                          <div className="text-xs font-bold text-[#166534]">
                            {language === 'bn' ? 'আজকের শিক্ষণের লক্ষ্য' : 'Learning Objectives'}
                          </div>
                          <ul className="space-y-1">
                            {teacher.lecture.learningObjectives.map((obj, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-xs text-[#14532D] leading-relaxed">
                                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-[#15803D] shrink-0" />
                                <span>{obj[language]}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 space-y-2">
                        <div className="text-xs font-bold text-[#1E3A5F]">
                          {language === 'bn' ? 'মূল ধারণা ও বিস্তারিত ব্যাখ্যা' : 'Key Concepts & Detailed Notes'}
                        </div>
                        <ul className="space-y-2.5">
                          {teacher.lecture.keyPoints.map((pt, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#334155] leading-relaxed">
                              <span className="mt-0.5 text-[11px] font-mono-num font-bold text-[#1E3A5F] shrink-0">
                                {idx + 1}.
                              </span>
                              <span>{pt[language]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {teacher.lecture.realExample && (
                        <div className="rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] p-3.5 space-y-1">
                          <div className="text-xs font-bold text-[#5B21B6]">
                            {language === 'bn' ? 'বাস্তব শ্রেণিকক্ষের উদাহরণ' : 'Real Classroom Example'}
                          </div>
                          <p className="text-xs sm:text-sm text-[#3B0764] leading-relaxed">
                            {teacher.lecture.realExample[language]}
                          </p>
                        </div>
                      )}
                      {teacher.lecture.keyTerms && teacher.lecture.keyTerms.length > 0 && (
                        <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 space-y-2">
                          <div className="text-xs font-bold text-[#1E3A5F]">
                            {language === 'bn' ? 'গুরুত্বপূর্ণ পরিভাষা ও সংজ্ঞা' : 'Key Terms & Definitions'}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {teacher.lecture.keyTerms.map((item) => (
                              <div key={item.term} className="rounded-lg bg-[#FAF7F0] border border-[#E6DEC9] px-3 py-2 text-xs leading-relaxed">
                                <div className="font-mono-num font-bold text-[#1E3A5F]">{item.term}</div>
                                <div className="text-[#475569]">{item.meaning[language]}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-3 text-xs text-[#065F46] leading-relaxed">
                          <div className="font-bold mb-0.5">{language === 'bn' ? 'শ্রেণিকক্ষের টিপস' : 'Classroom Tip'}</div>
                          {teacher.lecture.classroomTip[language]}
                        </div>
                        <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-3 text-xs text-[#1E40AF] leading-relaxed">
                          <div className="font-bold mb-0.5">{language === 'bn' ? 'প্র্যাকটিকাম ও ইন্টার্নশিপ লিংক' : 'Practicum Link'}</div>
                          {teacher.lecture.practicumLink[language]}
                        </div>
                      </div>
                      {teacher.lecture.examFocus && (
                        <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3.5 space-y-1">
                          <div className="text-xs font-bold text-[#991B1B]">{language === 'bn' ? 'পরীক্ষা ও ভাইভা ফোকাস' : 'Exam & Viva Focus'}</div>
                          <p className="text-xs text-[#7F1D1D] leading-relaxed">{teacher.lecture.examFocus[language]}</p>
                        </div>
                      )}
                      {teacher.lecture.summaryTakeaway && (
                        <div className="rounded-xl bg-[#1E3A5F] text-[#FEF3C7] px-4 py-3 text-xs sm:text-sm font-medium italic leading-relaxed text-center">
                          “{teacher.lecture.summaryTakeaway[language]}”
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={handleNext}
                        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] text-white text-sm font-bold hover:bg-[#274B7A] cursor-pointer"
                      >
                        {language === 'bn'
                          ? `ক্লাস কুইজ শুরু করো (${questions.length}টি প্রশ্ন)`
                          : `Start Class Quiz (${questions.length} Questions)`}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="rounded-xl bg-[#1E3A5F] text-[#FEF3C7] p-3.5 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold">
                      {language === 'bn' ? 'WBUTTEPA ২-বছরের বি.এড. রোডম্যাপ' : 'WBUTTEPA 2-Year B.Ed. Roadmap'}
                    </span>
                    <span className="font-mono-num text-[#FDE68A]">
                      {language === 'bn' ? '২০০০ নম্বর · ৮০ ক্রেডিট · ৪ সেমিস্টার' : '2000 Marks · 80 Credits · 4 Semesters'}
                    </span>
                  </div>
                  {BED_COURSE_OVERVIEW.map((item) => (
                    <div key={item.sem} className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
                        <span className="font-bold text-[#1E3A5F]">{item.sem}</span>
                        <span className="text-[#92400E]">{item.marks}</span>
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-[#14202E]">
                        {item.title[language]}
                      </div>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {item.details[language]}
                      </p>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] text-white text-sm font-bold hover:bg-[#274B7A] cursor-pointer"
                  >
                    {language === 'bn'
                      ? `ক্লাস কুইজ শুরু করো (${questions.length}টি প্রশ্ন)`
                      : `Start Class Quiz (${questions.length} Questions)`}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          ) : q ? (
            <>
              <div className="flex items-center justify-between gap-2 text-xs font-mono-num text-[#64748B]">
                <span>{language === 'bn' ? `প্রশ্ন ${step + 1}/${questions.length}` : `Question ${step + 1}/${questions.length}`}</span>
                <button
                  type="button"
                  onClick={() => {
                    const qTag = `class_q_${q.id}`;
                    if (speakingTag === qTag) {
                      stopLectureSpeech();
                    } else {
                      speakLecture(
                        `${q.question.bn} ${q.options.map((o, i) => `${['ক', 'খ', 'গ', 'ঘ'][i] || i + 1}: ${o.bn}`).join('। ')}`,
                        qTag,
                        'bn',
                        teacher.gender
                      );
                    }
                  }}
                  className={`inline-flex items-center gap-1 min-h-[30px] px-2.5 rounded-lg text-[11px] font-bold cursor-pointer ${
                    speakingTag === `class_q_${q.id}`
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-[#1E3A5F] text-[#FEF3C7]'
                  }`}
                >
                  {speakingTag === `class_q_${q.id}` ? (
                    <>
                      <Square className="w-2.5 h-2.5 fill-current" />
                      {language === 'bn' ? 'বন্ধ' : 'Stop'}
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      {language === 'bn' ? 'প্রশ্ন শোনো' : 'Read Q'}
                    </>
                  )}
                </button>
                <span>{teacher.name[language]}</span>
              </div>

              <p className="text-base sm:text-lg font-bold text-[#14202E] leading-snug">
                {q.question[language]}
              </p>

              <div className="space-y-2.5">
                {q.options.map((opt, idx) => {
                  const isAnswered = selected !== null;
                  const isCorrect = idx === q.correctIndex;
                  const isPicked = idx === selected;
                  let style = 'bg-white border-[#D6CEBC] hover:border-[#1E3A5F] text-[#1C242B]';
                  if (isAnswered) {
                    if (isCorrect) style = 'bg-[#ECFDF5] border-[#059669] text-[#065F46]';
                    else if (isPicked) style = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
                    else style = 'bg-[#F5F2EB] border-[#E2D9C5] text-[#94A3B8]';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelect(idx)}
                      className={`w-full min-h-[46px] px-4 py-3 rounded-xl border text-left text-sm font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${style}`}
                    >
                      <span>{opt[language]}</span>
                      {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />}
                      {isAnswered && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <>
                  <div className="rounded-xl bg-[#F3EFE4] border border-[#D6CEBC] p-3.5 text-xs text-[#334155]">
                    {q.explanation[language]}
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#D9A441] text-[#141C24] text-sm font-bold cursor-pointer"
                  >
                    {step + 1 >= questions.length
                      ? language === 'bn'
                        ? 'ক্লাস শেষ · ছুটির ঘণ্টা বাজাও'
                        : 'Finish Period & Ring Recess Bell'
                      : language === 'bn'
                        ? 'পরবর্তী প্রশ্ন'
                        : 'Next Question'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

// ---------------- 2. PRINCIPAL DR. GOUTAM DAS'S REMEDIAL CLASS ----------------
export function RemedialClassModal({
  language,
  semester,
  attemptIndex,
  onAnswerQuestion,
  onCompleteRemedial,
  onClose,
}: {
  language: Language;
  semester: Semester;
  attemptIndex: number;
  onAnswerQuestion: (q: QuestionDef, isCorrect: boolean) => void;
  onCompleteRemedial: () => void;
  onClose: () => void;
}) {
  const qIds = getRemedialQuestions(semester, attemptIndex);
  const questions = qIds
    .map((id) => getQuestionById(id))
    .filter((q): q is QuestionDef => Boolean(q));

  const [step, setStep] = useState<'brief' | number>('brief');
  const [selected, setSelected] = useState<number | null>(null);

  const q = typeof step === 'number' ? questions[step] : undefined;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B121B]/78 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border-2 border-[#B45309] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#7C2D12] text-[#FAF7F0] shrink-0">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 text-[#FDE68A]" />
            <div>
              <div className="text-[11px] font-mono-num text-[#FDE68A]">
                SEM {semester} · REMEDIAL COACHING
              </div>
              <h3 className="font-display text-sm sm:text-base font-bold">
                {language === 'bn'
                  ? 'অধ্যক্ষ ড. গৌতম দাসের স্পেশাল রিমেডিয়াল ক্লাস'
                  : 'Principal Dr. Goutam Das · Remedial Class'}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-5 space-y-4">
          {step === 'brief' ? (
            <>
              <div className="flex items-center gap-3.5 rounded-xl bg-white border border-[#D6CEBC] p-4">
                <img
                  src={GAME_ASSETS.portraitPrincipal}
                  alt="Principal Dr. Goutam Das"
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 rounded-full object-cover object-top border-2 border-[#D9A441] shrink-0"
                />
                <div>
                  <div className="font-bold text-sm sm:text-base text-[#14202E]">
                    {language === 'bn' ? 'অধ্যক্ষ ড. গৌতম দাস' : 'Principal Dr. Goutam Das'}
                  </div>
                  <div className="text-xs text-[#64748B]">
                    {language === 'bn' ? 'বিশেষ রিমেডিয়াল গাইডেন্স' : 'Special Remedial Guidance'}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#FFF7ED] border border-[#FDBA74] p-4 text-sm leading-relaxed text-[#7C2D12]">
                {language === 'bn'
                  ? 'হতাশ হয়ো না! পরীক্ষায় ৪০% নম্বর না পাওয়ায় আমি নিজে তোমাকে বিশেষ রিমেডিয়াল ক্লাস করাচ্ছি। এই ৩টি মূল প্রশ্ন ভালো করে অনুশীলন করো—এরপর তোমার পুনরায় পরীক্ষার সব প্রশ্ন সম্পূর্ণ নতুনভাবে পরিবর্তিত হয়ে যাবে!'
                  : 'Do not lose heart! Since you scored below 40%, I am personally guiding this remedial session. Review these 3 core concepts—afterward, your retake examination will feature a completely fresh, changed set of questions!'}
              </div>

              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  setStep(0);
                }}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#9A3412] text-white text-sm font-bold cursor-pointer"
              >
                {language === 'bn' ? 'রিমেডিয়াল অনুশীলন শুরু করো' : 'Start Remedial Practice'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : q ? (
            <>
              <div className="flex items-center justify-between text-xs font-mono-num text-[#64748B]">
                <span>{step + 1}/{questions.length}</span>
                <span className="inline-flex items-center gap-1 text-[#B45309] font-semibold">
                  <RefreshCw className="w-3.5 h-3.5" />
                  {language === 'bn' ? 'নতুন প্রশ্ন প্রস্তুত হচ্ছে' : 'Fresh Exam Queued'}
                </span>
              </div>
              <p className="text-base font-bold text-[#14202E] leading-snug">{q.question[language]}</p>
              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  const answered = selected !== null;
                  const isCorrect = idx === q.correctIndex;
                  const isPicked = idx === selected;
                  let cls = 'bg-white border-[#D6CEBC] text-[#1C242B] hover:border-[#9A3412]';
                  if (answered) {
                    if (isCorrect) cls = 'bg-[#ECFDF5] border-[#059669] text-[#065F46]';
                    else if (isPicked) cls = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
                    else cls = 'bg-[#F5F2EB] border-[#E2D9C5] text-[#94A3B8]';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setSelected(idx);
                        if (idx === q.correctIndex) sfx.correct();
                        else sfx.wrong();
                        onAnswerQuestion(q, idx === q.correctIndex);
                      }}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-sm cursor-pointer ${cls}`}
                    >
                      {opt[language]}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <>
                  <div className="rounded-xl bg-[#F3EFE4] border border-[#D6CEBC] p-3 text-xs text-[#334155]">
                    {q.explanation[language]}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (step + 1 >= questions.length) {
                        onCompleteRemedial();
                      } else {
                        setSelected(null);
                        setStep(step + 1);
                      }
                    }}
                    className="w-full min-h-[46px] rounded-xl bg-[#0F766E] text-white text-sm font-bold cursor-pointer"
                  >
                    {step + 1 >= questions.length
                      ? language === 'bn'
                        ? 'রিমেডিয়াল সম্পন্ন · নতুন প্রশ্নে পরীক্ষা দাও'
                        : 'Finish Remedial & Unlock Fresh Exam'
                      : language === 'bn'
                        ? 'পরবর্তী অনুশীলন'
                        : 'Next Review'}
                  </button>
                </>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

// ---------------- SHARED INTERACTIVE ACTIVITY RUNNER ----------------
function ActivityHubModal({
  title,
  subtitle,
  headerBg,
  icon,
  items,
  doneIds,
  language,
  playerGender = 'male',
  speakVillageDialogues = false,
  preferredSpeakerNpcId,
  onCompleteItem,
  onClose,
}: {
  title: string;
  subtitle: string;
  headerBg: string;
  icon: React.ReactNode;
  items: ActivityScenarioDef[];
  doneIds: string[];
  language: Language;
  playerGender?: 'male' | 'female';
  speakVillageDialogues?: boolean;
  preferredSpeakerNpcId?: string;
  onCompleteItem: (item: ActivityScenarioDef) => void;
  onClose: () => void;
}) {
  const [active, setActive] = useState<ActivityScenarioDef | null>(() => {
    if (!speakVillageDialogues || !preferredSpeakerNpcId) return null;
    return items.find((i) => i.speakerNpcId === preferredSpeakerNpcId && !doneIds.includes(i.id)) ||
      items.find((i) => i.speakerNpcId === preferredSpeakerNpcId) ||
      null;
  });
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [speakingTag, setSpeakingTag] = useState('');

  const chosenOption = active && pickedIdx !== null ? active.options[pickedIdx] : null;

  useEffect(() => {
    const unsub = subscribeSpeechState(setSpeakingTag);
    return () => {
      unsub();
      stopLectureSpeech();
    };
  }, []);

  // Automatically speak the villager's problem in their matching male/female voice when selected
  useEffect(() => {
    if (!speakVillageDialogues || !active) return;
    const tag = `villager_problem_${active.id}`;
    const line = `${active.speakerName || 'গ্রামবাসী'} বলছেন। ${active.description.bn} ${active.prompt.bn}`;
    speakLecture(line, tag, 'bn', active.speakerGender || 'male');
  }, [active, speakVillageDialogues]);

  const handleCloseModal = () => {
    stopLectureSpeech();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/75 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-2xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        <div className={`flex items-center justify-between gap-2 px-5 py-3.5 text-[#FAF7F0] shrink-0 ${headerBg}`}>
          <div className="flex items-center gap-2.5 min-w-0">
            {icon}
            <div className="min-w-0">
              <h3 className="font-display text-sm sm:text-base font-bold truncate">{title}</h3>
              <p className="text-[11px] text-white/80 truncate">{subtitle}</p>
            </div>
          </div>
          <button type="button" onClick={handleCloseModal} className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-white/10 cursor-pointer shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-5 space-y-3">
          {!active ? (
            <>
              <div className="text-xs font-mono-num text-[#64748B]">
                {language === 'bn'
                  ? `সম্পন্ন: ${doneIds.filter((id) => items.some((i) => i.id === id)).length}/${items.length}`
                  : `Completed: ${doneIds.filter((id) => items.some((i) => i.id === id)).length}/${items.length}`}
              </div>
              {items.map((item) => {
                const done = doneIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      sfx.click();
                      setActive(item);
                      setPickedIdx(null);
                    }}
                    className={`w-full rounded-xl border p-4 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      done
                        ? 'bg-[#ECFDF5] border-[#6EE7B7]'
                        : 'bg-white border-[#D6CEBC] hover:border-[#1E3A5F]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-[#92400E]">
                        {item.speakerName ? `${item.speakerName} · ` : ''}
                        {item.location[language]}
                        {item.category === 'cocurricular'
                          ? language === 'bn'
                            ? ' · সহ-পাঠ্যক্রমিক'
                            : ' · Co-Curricular'
                          : item.category === 'teaching'
                            ? language === 'bn'
                              ? ' · স্কুল পাঠদান'
                              : ' · School Teaching'
                            : ''}
                      </div>
                      <div className="text-sm font-bold text-[#14202E] mt-0.5">{item.title[language]}</div>
                      <div className="text-xs text-[#64748B] mt-0.5 line-clamp-2">{item.description[language]}</div>
                    </div>
                    <div className="shrink-0 flex flex-col items-end gap-1">
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                      ) : (
                        <span className="text-xs font-mono-num font-bold text-[#1E3A5F]">+{item.xpReward} XP</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#F3EFE4] border border-[#D6CEBC] p-4 space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="text-[11px] font-semibold text-[#92400E]">
                    {active.speakerName ? `${active.speakerName} · ` : ''}
                    {active.location[language]}
                  </div>
                  {speakVillageDialogues && (
                    <button
                      type="button"
                      onClick={() => {
                        const tag = `villager_problem_${active.id}`;
                        if (speakingTag === tag) {
                          stopLectureSpeech();
                        } else {
                          const line = `${active.speakerName || 'গ্রামবাসী'} বলছেন। ${active.description.bn} ${active.prompt.bn}`;
                          speakLecture(line, tag, 'bn', active.speakerGender || 'male');
                        }
                      }}
                      className={`inline-flex items-center gap-1 min-h-[28px] px-2.5 rounded-lg text-[11px] font-bold cursor-pointer ${
                        speakingTag === `villager_problem_${active.id}`
                          ? 'bg-[#DC2626] text-white'
                          : 'bg-[#0C4A6E] text-[#E0F2FE]'
                      }`}
                    >
                      {speakingTag === `villager_problem_${active.id}` ? (
                        <>
                          <Square className="w-2.5 h-2.5 fill-current" />
                          Stop
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3 h-3" />
                          Listen Problem
                        </>
                      )}
                    </button>
                  )}
                </div>
                <h4 className="font-bold text-base text-[#14202E]">{active.title[language]}</h4>
                <p className="text-sm text-[#334155] leading-relaxed">{active.description[language]}</p>
              </div>

              <p className="text-sm sm:text-base font-bold text-[#14202E]">{active.prompt[language]}</p>

              <div className="space-y-2">
                {active.options.map((opt, idx) => {
                  const answered = pickedIdx !== null;
                  const picked = pickedIdx === idx;
                  let cls = 'bg-white border-[#D6CEBC] hover:border-[#1E3A5F] text-[#1C242B]';
                  if (answered) {
                    if (opt.isBest) cls = 'bg-[#ECFDF5] border-[#059669] text-[#065F46]';
                    else if (picked) cls = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
                    else cls = 'bg-[#F5F2EB] border-[#E2D9C5] text-[#94A3B8]';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setPickedIdx(idx);
                        if (opt.isBest) {
                          sfx.correct();
                        } else {
                          sfx.wrong();
                        }
                        if (speakVillageDialogues) {
                          // Player character speaks the chosen solution aloud in Bengali!
                          const solutionLine = `আমার সমাধান: ${opt.text.bn}`;
                          speakLecture(
                            solutionLine,
                            `player_solution_${active.id}`,
                            'bn',
                            playerGender,
                            () => {
                              // Then villager responds warmly in Bengali
                              speakLecture(
                                opt.feedback.bn,
                                `villager_reply_${active.id}`,
                                'bn',
                                active.speakerGender || 'male'
                              );
                            }
                          );
                        }
                      }}
                      className={`w-full min-h-[46px] px-4 py-3 rounded-xl border text-left text-sm cursor-pointer ${cls}`}
                    >
                      {opt.text[language]}
                    </button>
                  );
                })}
              </div>

              {chosenOption && (
                <>
                  <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 text-xs text-[#334155] space-y-1">
                    {speakVillageDialogues && (
                      <div className="text-[11px] font-bold text-[#0C4A6E]">
                        {active.speakerName || 'Villager'}
                      </div>
                    )}
                    <p>{chosenOption.feedback[language]}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        stopLectureSpeech();
                        setActive(null);
                        setPickedIdx(null);
                      }}
                      className="flex-1 min-h-[44px] rounded-xl border border-[#D6CEBC] text-xs font-bold text-[#475569] cursor-pointer"
                    >
                      {language === 'bn' ? 'তালিকায় ফেরো' : 'Back'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        stopLectureSpeech();
                        onCompleteItem(active);
                        setActive(null);
                        setPickedIdx(null);
                      }}
                      className="flex-1 min-h-[44px] rounded-xl bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
                    >
                      {language === 'bn' ? 'কার্যক্রম সম্পন্ন করো' : 'Complete Activity'}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- 3. SEMESTER 3 GOVERNMENT SCHOOL INTERNSHIP HUB ----------------
export function GovtSchoolModal({
  language,
  doneIds,
  onCompleteActivity,
  onClose,
}: {
  language: Language;
  doneIds: string[];
  onCompleteActivity: (item: ActivityScenarioDef) => void;
  onClose: () => void;
}) {
  return (
    <ActivityHubModal
      title={language === 'bn' ? 'সরকারি বিদ্যালয় · ইন্টার্নশিপ ও সহ-পাঠ্যক্রমিক' : 'Govt. School · Teaching & Co-Curricular'}
      subtitle={
        language === 'bn'
          ? 'সেমিস্টার ৩ স্কুল প্র্যাকটিস টিচিং ও সাংস্কৃতিক/খেলাধুলা কার্যক্রম'
          : 'Semester 3 external school teaching practice & student activities'
      }
      headerBg="bg-[#14532D]"
      icon={<School className="w-5 h-5 text-[#FDE68A] shrink-0" />}
      items={GOVT_SCHOOL_ACTIVITIES}
      doneIds={doneIds}
      language={language}
      onCompleteItem={onCompleteActivity}
      onClose={onClose}
    />
  );
}

// ---------------- 4. COLLEGE OUTREACH PROGRAMS HUB ----------------
export function OutreachModal({
  language,
  doneIds,
  onCompleteProgram,
  onClose,
}: {
  language: Language;
  doneIds: string[];
  onCompleteProgram: (item: ActivityScenarioDef) => void;
  onClose: () => void;
}) {
  return (
    <ActivityHubModal
      title="College Outreach Programs"
      subtitle="কলেজে থাকাকালীন সাক্ষরতা, স্বাস্থ্য, বৃক্ষরোপণ ও ডিজিটাল ক্যাম্পে অংশ নাও"
      headerBg="bg-[#0F766E]"
      icon={<HeartHandshake className="w-5 h-5 text-[#CCFBF1] shrink-0" />}
      items={OUTREACH_PROGRAMS}
      doneIds={doneIds}
      language={language}
      onCompleteItem={onCompleteProgram}
      onClose={onClose}
    />
  );
}

// ---------------- 5. LATE TO CLASS QUESTIONING MODAL ----------------
export function LateEntryModal({
  teacherId,
  lateSeconds,
  semester,
  onResolve,
}: {
  teacherId: string;
  lateSeconds: number;
  semester: Semester;
  onResolve: (opt: LateEntryOption) => void;
}) {
  const teacher = CLASS_FACULTY_POOL.find((f) => f.id === teacherId) || CLASS_FACULTY_POOL[0];
  const [picked, setPicked] = useState<LateEntryOption | null>(null);
  const lateMin = Math.floor(lateSeconds / 60);
  const lateRemSec = lateSeconds % 60;
  const lateLabelEn = lateMin > 0 ? `${lateMin}m ${lateRemSec}s` : `${lateRemSec}s`;
  const lateLabelBn = lateMin > 0 ? `${lateMin} মিনিট ${lateRemSec} সেকেন্ড` : `${lateRemSec} সেকেন্ড`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B121B]/80 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-lg rounded-2xl bg-[#FAF7F0] text-[#1C242B] border-2 border-[#D97706] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#92400E] text-[#FAF7F0]">
          <div className="flex items-center gap-2.5">
            <Clock className="w-5 h-5 text-[#FDE68A]" />
            <div>
              <div className="text-[11px] font-mono-num text-[#FDE68A]">
                SEM {semester} · LATE ENTRY ({lateLabelEn} after bell)
              </div>
              <h3 className="font-display text-sm sm:text-base font-bold">
                Why Are You Late?
              </h3>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3.5 rounded-xl bg-white border border-[#D6CEBC] p-3.5">
            {teacher.portrait ? (
              <img
                src={teacher.portrait}
                alt={teacher.name.en}
                referrerPolicy="no-referrer"
                className="h-12 w-12 rounded-full object-cover object-top border-2 border-[#D9A441] shrink-0"
              />
            ) : (
              <div className="h-12 w-12 rounded-full bg-[#1E3A5F] text-[#FDE68A] flex items-center justify-center font-display font-bold text-lg border-2 border-[#D9A441] shrink-0">
                {teacher.name.en.split(' ').slice(-1)[0][0]}
              </div>
            )}
            <div>
              <div className="font-bold text-sm text-[#14202E]">{teacher.name.bn}</div>
              <div className="text-xs text-[#64748B]">{teacher.role.bn}</div>
            </div>
          </div>

          <div className="rounded-xl bg-[#FFFBEB] border border-[#E5C97B] p-3.5 text-sm leading-relaxed text-[#451A03]">
            ক্লাসের ঘণ্টা বাজার {lateLabelBn} পর তুমি কক্ষে ঢুকেছ! {teacher.name.bn} জিজ্ঞাসা করছেন: <strong>ক্লাসে আসতে দেরি হলো কেন?</strong>
          </div>

          {!picked ? (
            <div className="space-y-2">
              {LATE_ENTRY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    if (opt.isHonestBest) sfx.correct();
                    else sfx.lateWarning();
                    setPicked(opt);
                    speakLecture(opt.teacherReply.bn, `late_reply_${teacher.id}`, 'bn', teacher.gender);
                  }}
                  className="w-full min-h-[46px] px-4 py-3 rounded-xl bg-white border border-[#D6CEBC] hover:border-[#92400E] text-left text-xs sm:text-sm font-medium text-[#1C242B] cursor-pointer"
                >
                  {opt.label.bn}
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <div
                className={`rounded-xl border p-3.5 text-sm ${
                  picked.isHonestBest
                    ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46]'
                    : 'bg-[#FFF7ED] border-[#EA580C] text-[#9A3412]'
                }`}
              >
                <div className="font-bold text-xs mb-1">
                  {teacher.name.bn} ({picked.confidenceDelta >= 0 ? `+${picked.confidenceDelta}` : picked.confidenceDelta} আত্মবিশ্বাস · +{picked.xpDelta} XP)
                </div>
                <p>{picked.teacherReply.bn}</p>
              </div>
              <button
                type="button"
                onClick={() => onResolve(picked)}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] text-white text-sm font-bold cursor-pointer"
              >
                Take Seat & Begin Class
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- 6. MONSOON VILLAGE DENGUE & MALARIA AWARENESS HUB ----------------
export function MonsoonVillageModal({
  language,
  playerGender = 'male',
  speakerNpcId,
  doneIds,
  onCompleteMission,
  onClose,
}: {
  language: Language;
  playerGender?: 'male' | 'female';
  speakerNpcId?: string;
  doneIds: string[];
  onCompleteMission: (item: ActivityScenarioDef) => void;
  onClose: () => void;
}) {
  return (
    <ActivityHubModal
      title="Monsoon Village · Health Outreach"
      subtitle="বর্ষাকালে পাশের গ্রামে গিয়ে জমে থাকা জল পরিষ্কার ও ডেঙ্গু-ম্যালেরিয়া সচেতনতা ছড়াও!"
      headerBg="bg-[#0C4A6E]"
      icon={<CloudRain className="w-5 h-5 text-[#7DD3FC] shrink-0" />}
      items={MONSOON_VILLAGE_ACTIVITIES}
      doneIds={doneIds}
      language={language}
      playerGender={playerGender}
      speakVillageDialogues
      preferredSpeakerNpcId={speakerNpcId}
      onCompleteItem={onCompleteMission}
      onClose={onClose}
    />
  );
}

// ---------------- 7. INTERACTIVE CLASSMATE CHAT MODAL ----------------
export function ClassmateChatModal({
  peerId,
  language,
  playerGender = 'male',
  muted = false,
  onSelectReply,
  onClose,
}: {
  peerId: string;
  language: Language;
  playerGender?: 'male' | 'female';
  muted?: boolean;
  onSelectReply: (peerName: string, xpGain: number, confidenceGain: number) => void;
  onClose: () => void;
}) {
  const peer = CLASSMATE_PROFILES[peerId] || CLASSMATE_PROFILES.peer_aritra;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [speechTag, setSpeechTag] = useState('');
  const chosen = peer.options.find((o) => o.id === selectedId);
  const peerGender = getNpcVoiceGender(peer.name);

  useEffect(() => {
    const unsub = subscribeSpeechState(setSpeechTag);
    if (!muted) {
      speakLecture(peer.greeting.bn, `peer_greet_${peer.id}`, 'bn', peerGender);
    }
    return () => {
      unsub();
      stopLectureSpeech();
    };
  }, [peer.id, peer.greeting, peerGender, muted]);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/72 p-3 backdrop-blur-[2px]">
      <div className="w-full max-w-md rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#1E3A5F] text-[#FAF7F0]">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-[#D9A441] text-[#141C24] font-display font-bold flex items-center justify-center">
              {peer.name[0]}
            </div>
            <div>
              <h3 className="font-display text-sm sm:text-base font-bold">{peer.name}</h3>
              <p className="text-[11px] text-[#CBD5E1]">{peer.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (speechTag.startsWith('peer_')) {
                  stopLectureSpeech();
                } else if (!muted) {
                  const text = chosen ? chosen.reply.bn : peer.greeting.bn;
                  speakLecture(text, `peer_replay_${peer.id}`, 'bn', peerGender);
                }
              }}
              className={`h-8 px-2.5 rounded-lg inline-flex items-center gap-1 text-[11px] font-bold cursor-pointer ${
                speechTag.startsWith('peer_')
                  ? 'bg-[#9A3412] text-white'
                  : 'bg-white/15 text-[#FAF7F0] hover:bg-white/25'
              }`}
            >
              {speechTag.startsWith('peer_') ? (
                <>
                  <Square className="w-3 h-3" /> Stop
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" /> Listen
                </>
              )}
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

        <div className="p-5 space-y-4">
          <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 text-sm leading-relaxed text-[#1E293B]">
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1E3A5F] mb-1">
              <MessageCircle className="w-3.5 h-3.5" />
              {peer.name}
            </div>
            <p>{peer.greeting[language]}</p>
          </div>

          {!chosen ? (
            <div className="space-y-2">
              {peer.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    sfx.talk();
                    setSelectedId(opt.id);
                    onSelectReply(peer.name, opt.xpGain, opt.confidenceGain);
                    if (!muted) {
                      speakLecture(opt.reply.bn, `peer_reply_${opt.id}`, 'bn', peerGender);
                    }
                  }}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-[#D6CEBC] hover:border-[#1E3A5F] hover:bg-[#EFF6FF] text-left text-xs sm:text-sm font-semibold text-[#1E3A5F] cursor-pointer flex items-center justify-between gap-2"
                >
                  <span>{opt.label}</span>
                  <span className="text-[11px] font-mono-num text-[#059669] shrink-0">+{opt.xpGain} XP</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-xl bg-[#ECFDF5] border border-[#6EE7B7] p-3.5 text-sm text-[#065F46] space-y-1">
                <div className="text-[11px] font-mono-num font-bold">
                  +{chosen.xpGain} XP · +{chosen.confidenceGain} Confidence
                </div>
                <p>{chosen.reply[language]}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  stopLectureSpeech();
                  onClose();
                }}
                className="w-full min-h-[44px] rounded-xl bg-[#1E3A5F] text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                Continue Walking
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
