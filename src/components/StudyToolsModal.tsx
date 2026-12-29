import { useEffect, useMemo, useState } from 'react';
import {
  X,
  Layers,
  Mic2,
  Timer,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Volume2,
  Square,
  ArrowRight,
  Trophy,
} from 'lucide-react';
import { sfx, speakLecture, stopLectureSpeech, subscribeSpeechState } from '../game/audio';
import {
  LD_BUILDER_SUBJECTS,
  MICRO_TEACHING_CHALLENGES,
} from '../game/classmatesData';
import { getMergedQuestionBank } from '../game/questions';
import { PlayerSave, QuestionDef } from '../game/types';

type StudyLabTab = 'ld_builder' | 'micro_teaching' | 'mock_exam';

type SubjectFilterId = 'all' | 'child_dev' | 'pedagogy' | 'assessment' | 'inclusive' | 'ict_epc';

const SUBJECT_FILTERS: Array<{ id: SubjectFilterId; label: string; keywords: string[] }> = [
  { id: 'all', label: 'All Subjects', keywords: [] },
  { id: 'child_dev', label: 'Child Dev', keywords: ['child', 'growth', 'develop', 'adolescen', 'piaget', 'vygotsky', 'erikson', 'শিশু', 'বিকাশ'] },
  { id: 'pedagogy', label: 'Pedagogy', keywords: ['pedagog', 'teach', 'learning design', 'micro', 'curriculum', 'lesson', 'language', 'lac', 'শিক্ষণ', 'পাঠ'] },
  { id: 'assessment', label: 'Assessment', keywords: ['assess', 'evaluat', 'test', 'blueprint', 'rubric', 'statistic', 'reliability', 'validity', 'মূল্যায়ন', 'পরীক্ষা'] },
  { id: 'inclusive', label: 'Inclusive', keywords: ['inclus', 'gender', 'disabil', 'rpwd', 'udl', 'guidance', 'counsel', 'yoga', 'peace', 'অন্তর্ভুক্ত', 'লিঙ্গ'] },
  { id: 'ict_epc', label: 'ICT & EPC', keywords: ['ict', 'epc', 'digital', 'action research', 'art', 'drama', 'library', 'reading', 'tpack', 'কম্পিউটার', 'তথ্য'] },
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function StudyToolsModal({
  save,
  onRewardLdBuilder,
  onRewardMicroTeaching,
  onAnswerMockQuestion,
  onFinishMockExam,
  onClose,
}: {
  save: PlayerSave;
  onRewardLdBuilder: (xp: number, ldGain: number) => void;
  onRewardMicroTeaching: (skillId: string | undefined, xp: number) => void;
  onAnswerMockQuestion: (q: QuestionDef, isCorrect: boolean) => void;
  onFinishMockExam: (correct: number, total: number) => void;
  onClose: () => void;
}) {
  const lang = save.language;
  const [tab, setTab] = useState<StudyLabTab>('ld_builder');
  const [speakingTag, setSpeakingTag] = useState('');

  useEffect(() => {
    const unsub = subscribeSpeechState(setSpeakingTag);
    return () => {
      unsub();
      stopLectureSpeech();
    };
  }, []);

  // --- TAB 1: 5E LEARNING DESIGN BUILDER ---
  const [subjectIdx, setSubjectIdx] = useState(0);
  const currentLd = LD_BUILDER_SUBJECTS[subjectIdx];
  const [shuffledSteps, setShuffledSteps] = useState<Array<{ stage: string; hint: string }>>(() =>
    shuffleArray(LD_BUILDER_SUBJECTS[0].correctSequence)
  );
  const [pickedOrder, setPickedOrder] = useState<Array<{ stage: string; hint: string }>>([]);
  const [ldChecked, setLdChecked] = useState<null | { score: number; perfect: boolean }>(null);

  const selectLdSubject = (idx: number) => {
    sfx.click();
    setSubjectIdx(idx);
    setShuffledSteps(shuffleArray(LD_BUILDER_SUBJECTS[idx].correctSequence));
    setPickedOrder([]);
    setLdChecked(null);
  };

  const handlePickStep = (step: { stage: string; hint: string }) => {
    if (ldChecked || pickedOrder.some((p) => p.stage === step.stage)) return;
    sfx.click();
    const next = [...pickedOrder, step];
    setPickedOrder(next);
    if (next.length === currentLd.correctSequence.length) {
      let score = 0;
      next.forEach((p, idx) => {
        if (p.stage === currentLd.correctSequence[idx].stage) score += 1;
      });
      const perfect = score === currentLd.correctSequence.length;
      setLdChecked({ score, perfect });
      if (perfect) {
        sfx.questComplete();
        onRewardLdBuilder(100, 5);
      } else {
        sfx.wrong();
      }
    }
  };

  // --- TAB 2: MICRO-TEACHING CHALLENGE ---
  const [mtIdx, setMtIdx] = useState(0);
  const [mtPicked, setMtPicked] = useState<number | null>(null);
  const [mtBestCount, setMtBestCount] = useState(0);
  const [mtDone, setMtDone] = useState(false);
  const currentMt = MICRO_TEACHING_CHALLENGES[mtIdx];

  const handlePickMtOption = (optIdx: number) => {
    if (mtPicked !== null) return;
    setMtPicked(optIdx);
    const chosen = currentMt.options[optIdx];
    if (chosen.isBest) {
      sfx.correct();
      setMtBestCount((c) => c + 1);
      onRewardMicroTeaching(currentMt.microSkillId, 60);
    } else {
      sfx.wrong();
    }
  };

  const handleNextMt = () => {
    sfx.click();
    if (mtIdx + 1 >= MICRO_TEACHING_CHALLENGES.length) {
      setMtDone(true);
    } else {
      setMtIdx((i) => i + 1);
      setMtPicked(null);
    }
  };

  // --- TAB 3: TIMED MOCK EXAM WITH SUBJECT FILTER ---
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilterId>('all');
  const [mockLength, setMockLength] = useState<15 | 25>(15);
  const [mockRunning, setMockRunning] = useState(false);
  const [mockQuestions, setMockQuestions] = useState<QuestionDef[]>([]);
  const [mockStep, setMockStep] = useState(0);
  const [mockSelected, setMockSelected] = useState<number | null>(null);
  const [mockCorrect, setMockCorrect] = useState(0);
  const [mockSecondsLeft, setMockSecondsLeft] = useState(0);
  const [mockFinished, setMockFinished] = useState(false);

  const filteredPool = useMemo(() => {
    const all = getMergedQuestionBank(false);
    if (subjectFilter === 'all') return all;
    const def = SUBJECT_FILTERS.find((f) => f.id === subjectFilter);
    if (!def) return all;
    const hits = all.filter((q) => {
      const hay = `${q.subject.en} ${q.subject.bn} ${q.question.en} ${q.question.bn}`.toLowerCase();
      return def.keywords.some((kw) => hay.includes(kw));
    });
    return hits.length >= 6 ? hits : all;
  }, [subjectFilter]);

  useEffect(() => {
    if (!mockRunning || mockFinished) return;
    if (mockSecondsLeft <= 0) {
      setMockFinished(true);
      setMockRunning(false);
      stopLectureSpeech();
      onFinishMockExam(mockCorrect, mockQuestions.length);
      return;
    }
    const id = window.setInterval(() => {
      setMockSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [mockRunning, mockFinished, mockSecondsLeft, mockCorrect, mockQuestions.length, onFinishMockExam]);

  const startMockExam = () => {
    sfx.bell();
    const picked = shuffleArray(filteredPool).slice(0, Math.min(mockLength, filteredPool.length));
    setMockQuestions(picked);
    setMockStep(0);
    setMockSelected(null);
    setMockCorrect(0);
    setMockSecondsLeft(picked.length * 30); // 30s per question
    setMockFinished(false);
    setMockRunning(true);
  };

  const activeMockQ = mockRunning ? mockQuestions[mockStep] : undefined;

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleClose = () => {
    stopLectureSpeech();
    onClose();
  };

  const toggleSpeakMock = () => {
    if (!activeMockQ) return;
    const tag = `mock_${activeMockQ.id}`;
    if (speakingTag === tag) {
      stopLectureSpeech();
      return;
    }
    const text = `${activeMockQ.question.bn} ${activeMockQ.options.map((o, idx) => `${['ক', 'খ', 'গ', 'ঘ'][idx] || idx + 1}: ${o.bn}`).join('। ')}`;
    speakLecture(text, tag, 'bn', save.gender);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/78 p-2.5 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-3xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#172636] text-[#FAF7F0] shrink-0">
          <div>
            <div className="text-[10px] font-mono-num text-[#FDE68A] tracking-wider uppercase">
              Study Lab · Practice Studio
            </div>
            <h3 className="font-display text-base sm:text-lg font-bold">
              5E LD Builder · Micro-Teaching · Mock Exam
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#EFE9DC] border-b border-[#DFD6C2] overflow-x-auto shrink-0">
          {[
            { id: 'ld_builder' as const, label: '5E LD Builder', icon: Layers },
            { id: 'micro_teaching' as const, label: 'Micro-Teaching', icon: Mic2 },
            { id: 'mock_exam' as const, label: 'Timed Mock Exam', icon: Timer },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  sfx.click();
                  stopLectureSpeech();
                  setTab(t.id);
                }}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                  tab === t.id ? 'bg-[#1E3A5F] text-[#FEF3C7]' : 'text-[#475569] hover:bg-[#E2D9C5]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-6 space-y-4">
          {/* TAB 1: 5E LD BUILDER */}
          {tab === 'ld_builder' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#FFFBEB] border border-[#E5C97B] p-3 text-xs text-[#78350F]">
                সঠিক ক্রমে ৫টি ধাপ সাজাও: <strong>Engage → Explore → Explain → Elaborate → Evaluate</strong>। নিখুঁত হলে পাবে +100 XP ও +5 Learning Designs!
              </div>

              <div className="flex flex-wrap gap-1.5">
                {LD_BUILDER_SUBJECTS.map((subj, idx) => (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => selectLdSubject(idx)}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-bold cursor-pointer ${
                      subjectIdx === idx
                        ? 'bg-[#C5902E] text-[#141C24]'
                        : 'bg-white border border-[#D6CEBC] text-[#475569]'
                    }`}
                  >
                    {subj.name.split(' · ')[0]}
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5">
                <div className="text-[11px] font-mono-num text-[#64748B]">{currentLd.name}</div>
                <div className="text-sm font-bold text-[#1E3A5F]">{currentLd.topic}</div>
              </div>

              {/* Selected Sequence Slots */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-[#475569]">
                  Your Sequence ({pickedOrder.length}/5)
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {[0, 1, 2, 3, 4].map((slot) => {
                    const chosen = pickedOrder[slot];
                    const isRight =
                      ldChecked && chosen?.stage === currentLd.correctSequence[slot].stage;
                    return (
                      <div
                        key={slot}
                        className={`rounded-xl border px-3.5 py-2.5 text-xs flex items-center justify-between gap-2 ${
                          !chosen
                            ? 'bg-[#F5F2EB] border-dashed border-[#CBD5E1] text-[#94A3B8]'
                            : ldChecked
                              ? isRight
                                ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46]'
                                : 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
                              : 'bg-white border-[#1E3A5F] text-[#14202E]'
                        }`}
                      >
                        <span className="font-mono-num font-bold shrink-0">{slot + 1}.</span>
                        <span className="flex-1">
                          {chosen ? (
                            <>
                              <strong>{chosen.stage}:</strong> {chosen.hint}
                            </>
                          ) : (
                            'Tap a step card below...'
                          )}
                        </span>
                        {ldChecked && isRight && <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />}
                        {ldChecked && chosen && !isRight && <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Available Step Cards */}
              {!ldChecked && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {shuffledSteps.map((step) => {
                    const used = pickedOrder.some((p) => p.stage === step.stage);
                    return (
                      <button
                        key={step.stage}
                        type="button"
                        disabled={used}
                        onClick={() => handlePickStep(step)}
                        className="rounded-xl bg-white border border-[#D6CEBC] hover:border-[#1E3A5F] disabled:opacity-35 p-3 text-left text-xs transition-all cursor-pointer"
                      >
                        <div className="font-bold text-[#1E3A5F]">{step.stage}</div>
                        <div className="text-[#475569] mt-0.5 leading-snug">{step.hint}</div>
                      </button>
                    );
                  })}
                </div>
              )}

              {ldChecked && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-[#D6CEBC] p-4">
                  <div className="text-sm font-bold text-[#14202E]">
                    {ldChecked.perfect
                      ? 'Perfect 5/5! +100 XP & +5 Learning Designs earned!'
                      : `Score: ${ldChecked.score}/5 — Order: Engage → Explore → Explain → Elaborate → Evaluate`}
                  </div>
                  <button
                    type="button"
                    onClick={() => selectLdSubject(subjectIdx)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-lg bg-[#1E3A5F] text-white text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Try Again
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MICRO-TEACHING CHALLENGE */}
          {tab === 'micro_teaching' && (
            <div className="space-y-4">
              {!mtDone ? (
                <>
                  <div className="flex items-center justify-between text-xs font-mono-num text-[#64748B]">
                    <span>Skill {mtIdx + 1}/{MICRO_TEACHING_CHALLENGES.length}: <strong>{currentMt.skillName}</strong></span>
                    <span>Best: {mtBestCount}/{MICRO_TEACHING_CHALLENGES.length}</span>
                  </div>

                  <div className="rounded-xl bg-white border border-[#D6CEBC] p-4 space-y-2">
                    <div className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                      {currentMt.scenario.bn}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#14202E]">
                      {currentMt.prompt[lang]}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {currentMt.options.map((opt, idx) => {
                      const answered = mtPicked !== null;
                      const picked = mtPicked === idx;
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
                          onClick={() => handlePickMtOption(idx)}
                          className={`w-full min-h-[46px] px-4 py-3 rounded-xl border text-left text-xs sm:text-sm font-medium cursor-pointer ${cls}`}
                        >
                          {opt.text}
                        </button>
                      );
                    })}
                  </div>

                  {mtPicked !== null && (
                    <>
                      <div className="rounded-xl bg-[#F3EFE4] border border-[#D6CEBC] p-3 text-xs text-[#334155]">
                        {currentMt.options[mtPicked].feedback.bn}
                      </div>
                      <button
                        type="button"
                        onClick={handleNextMt}
                        className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] text-white text-sm font-bold cursor-pointer"
                      >
                        {mtIdx + 1 >= MICRO_TEACHING_CHALLENGES.length ? 'Finish Skills Review' : 'Next Micro-Skill'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </>
              ) : (
                <div className="rounded-2xl bg-white border border-[#D6CEBC] p-6 text-center space-y-3">
                  <Trophy className="w-10 h-10 text-[#D9A441] mx-auto" />
                  <h4 className="font-display text-lg font-bold text-[#14202E]">
                    Micro-Teaching Complete!
                  </h4>
                  <p className="text-sm text-[#475569] font-mono-num">
                    Mastered: {mtBestCount}/{MICRO_TEACHING_CHALLENGES.length} Skills
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMtIdx(0);
                      setMtPicked(null);
                      setMtBestCount(0);
                      setMtDone(false);
                    }}
                    className="min-h-[42px] px-5 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold cursor-pointer"
                  >
                    Practice Again
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: TIMED MOCK EXAM */}
          {tab === 'mock_exam' && (
            <div className="space-y-4">
              {!mockRunning && !mockFinished && (
                <>
                  <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-3 text-xs text-[#1E3A5F]">
                    মোট {getMergedQuestionBank(false).length}টি প্রশ্নের মধ্য থেকে বিষয় বেছে নিয়ে সময়-নির্ধারিত মক টেস্ট দাও। প্রতিটি প্রশ্নে অডিও পড়ে শোনার সুবিধা রয়েছে!
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#475569]">Filter by Subject</div>
                    <div className="flex flex-wrap gap-1.5">
                      {SUBJECT_FILTERS.map((sf) => (
                        <button
                          key={sf.id}
                          type="button"
                          onClick={() => setSubjectFilter(sf.id)}
                          className={`min-h-[34px] px-3 rounded-lg text-xs font-bold cursor-pointer ${
                            subjectFilter === sf.id
                              ? 'bg-[#1E3A5F] text-[#FEF3C7]'
                              : 'bg-white border border-[#D6CEBC] text-[#475569]'
                          }`}
                        >
                          {sf.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#475569]">Exam Length</div>
                    <div className="flex gap-2">
                      {([15, 25] as const).map((cnt) => (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => setMockLength(cnt)}
                          className={`min-h-[40px] px-4 rounded-xl text-xs font-bold font-mono-num cursor-pointer ${
                            mockLength === cnt
                              ? 'bg-[#C5902E] text-[#141C24]'
                              : 'bg-white border border-[#D6CEBC] text-[#475569]'
                          }`}
                        >
                          {cnt} Questions · {Math.round((cnt * 30) / 60)}m {(cnt * 30) % 60}s
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="text-xs text-[#64748B] font-mono-num">
                    Matching questions available: {filteredPool.length}
                  </div>

                  <button
                    type="button"
                    onClick={startMockExam}
                    className="w-full min-h-[48px] rounded-xl bg-[#0F766E] text-white text-sm font-bold hover:bg-[#0D625B] cursor-pointer"
                  >
                    Start Timed Mock Exam
                  </button>
                </>
              )}

              {mockRunning && activeMockQ && (
                <>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
                    <span className="font-bold text-[#1E3A5F]">
                      Q {mockStep + 1}/{mockQuestions.length}
                    </span>
                    <button
                      type="button"
                      onClick={toggleSpeakMock}
                      className={`inline-flex items-center gap-1 min-h-[32px] px-3 rounded-lg text-xs font-bold cursor-pointer ${
                        speakingTag === `mock_${activeMockQ.id}`
                          ? 'bg-[#DC2626] text-white'
                          : 'bg-[#1E3A5F] text-[#FEF3C7]'
                      }`}
                    >
                      {speakingTag === `mock_${activeMockQ.id}` ? (
                        <>
                          <Square className="w-3 h-3 fill-current" />
                          Stop Audio
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          Read Aloud
                        </>
                      )}
                    </button>
                    <span
                      className={`px-2.5 py-1 rounded-lg font-bold ${
                        mockSecondsLeft < 60 ? 'bg-[#FEF2F2] text-[#B91C1C]' : 'bg-[#FFFBEB] text-[#92400E]'
                      }`}
                    >
                      {formatClock(mockSecondsLeft)}
                    </span>
                  </div>

                  <div className="text-[11px] text-[#64748B]">{activeMockQ.subject[lang]}</div>
                  <p className="text-base font-bold text-[#14202E] leading-snug">
                    {activeMockQ.question[lang]}
                  </p>

                  <div className="space-y-2">
                    {activeMockQ.options.map((opt, idx) => {
                      const answered = mockSelected !== null;
                      const isCorrect = idx === activeMockQ.correctIndex;
                      const picked = idx === mockSelected;
                      let cls = 'bg-white border-[#D6CEBC] hover:border-[#1E3A5F] text-[#1C242B]';
                      if (answered) {
                        if (isCorrect) cls = 'bg-[#ECFDF5] border-[#059669] text-[#065F46]';
                        else if (picked) cls = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
                        else cls = 'bg-[#F5F2EB] border-[#E2D9C5] text-[#94A3B8]';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={answered}
                          onClick={() => {
                            setMockSelected(idx);
                            const right = idx === activeMockQ.correctIndex;
                            if (right) {
                              sfx.correct();
                              setMockCorrect((c) => c + 1);
                            } else {
                              sfx.wrong();
                            }
                            onAnswerMockQuestion(activeMockQ, right);
                          }}
                          className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-medium cursor-pointer ${cls}`}
                        >
                          {opt[lang]}
                        </button>
                      );
                    })}
                  </div>

                  {mockSelected !== null && (
                    <>
                      <div className="rounded-xl bg-[#F3EFE4] border border-[#D6CEBC] p-3 text-xs text-[#334155]">
                        {activeMockQ.explanation[lang]}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          stopLectureSpeech();
                          if (mockStep + 1 >= mockQuestions.length) {
                            setMockFinished(true);
                            setMockRunning(false);
                            onFinishMockExam(mockCorrect, mockQuestions.length);
                          } else {
                            setMockSelected(null);
                            setMockStep((s) => s + 1);
                          }
                        }}
                        className="w-full min-h-[46px] rounded-xl bg-[#D9A441] text-[#141C24] text-sm font-bold cursor-pointer"
                      >
                        {mockStep + 1 >= mockQuestions.length ? 'Submit & View Grade' : 'Next Question'}
                      </button>
                    </>
                  )}
                </>
              )}

              {mockFinished && (
                <div className="rounded-2xl bg-white border border-[#C5902E] p-6 text-center space-y-3">
                  <Trophy className="w-10 h-10 text-[#D9A441] mx-auto" />
                  <h4 className="font-display text-xl font-bold text-[#14202E]">
                    Mock Exam Result
                  </h4>
                  <div className="font-mono-num text-3xl font-bold text-[#1E3A5F]">
                    {mockCorrect} / {mockQuestions.length} (
                    {mockQuestions.length > 0 ? Math.round((mockCorrect / mockQuestions.length) * 100) : 0}%)
                  </div>
                  <div className="text-xs text-[#0F766E] font-bold">
                    {mockQuestions.length > 0 && mockCorrect / mockQuestions.length >= 0.8
                      ? 'Grade A+ · Outstanding Distinction!'
                      : mockQuestions.length > 0 && mockCorrect / mockQuestions.length >= 0.6
                        ? 'Grade A · Strong Semester Readiness!'
                        : mockQuestions.length > 0 && mockCorrect / mockQuestions.length >= 0.4
                          ? 'Grade B · Pass — Keep Revising Weak Units!'
                          : 'Needs More Practice — Listen to Room 101 Lectures!'}
                  </div>
                  <button
                    type="button"
                    onClick={() => setMockFinished(false)}
                    className="min-h-[42px] px-5 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold cursor-pointer"
                  >
                    New Mock Exam
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
