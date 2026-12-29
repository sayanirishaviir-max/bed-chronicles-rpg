import { useState } from 'react';
import {
  X,
  Volume2,
  Square,
  CheckCircle2,
  BookOpen,
  Users,
  ShoppingBag,
  Mic,
  MicOff,
  ClipboardCheck,
  Sparkles,
  Award,
} from 'lucide-react';
import { sfx, speakLecture, stopLectureSpeech, subscribeSpeechState } from '../game/audio';
import {
  GROUP_QUIZ_QUESTIONS,
  LIBRARY_BOOKS,
  OBSERVATION_DIARY_TASKS,
  REWARD_SHOP_ITEMS,
  VIVA_QUESTIONS,
} from '../game/featuresData';
import { PlayerSave } from '../game/types';
import { useEffect } from 'react';

function gradeFromScore(score: number, total: number): string {
  const pct = total > 0 ? (score / total) * 100 : 0;
  if (pct >= 90) return 'O';
  if (pct >= 75) return 'A+';
  if (pct >= 60) return 'A';
  return 'B';
}

// ==================== 1. EXTERNAL VIVA & OBSERVATION DIARY MODAL ====================
export function VivaModal({
  save,
  onCompleteViva,
  onCompleteDiaryTask,
  onClose,
}: {
  save: PlayerSave;
  onCompleteViva: (sem: number, score: number, total: number, grade: string) => void;
  onCompleteDiaryTask: (taskId: string, xpReward: number) => void;
  onClose: () => void;
}) {
  const lang = save.language;
  const sem = save.currentSemester || 1;
  const [tab, setTab] = useState<'viva' | 'diary'>('viva');
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [speakingTag, setSpeakingTag] = useState('');
  const [listening, setListening] = useState(false);
  const [heardText, setHeardText] = useState('');
  const [micNote, setMicNote] = useState('');

  useEffect(() => subscribeSpeechState(setSpeakingTag), []);
  useEffect(() => () => stopLectureSpeech(), []);

  const handleMicAnswer = () => {
    if (chosenOpt !== null || listening) return;
    stopLectureSpeech();
    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
      };
    };
    const Rec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Rec) {
      setMicNote(
        lang === 'bn'
          ? 'এই ব্রাউজারে মাইক্রোফোন ভয়েস সাপোর্ট নেই—নিচের অপশন ট্যাপ করে উত্তর দাও।'
          : 'Voice recognition is unavailable in this browser—please tap an answer below.'
      );
      return;
    }
    try {
      const rec = new Rec();
      rec.lang = lang === 'bn' ? 'bn-IN' : 'en-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      setMicNote('');
      setHeardText('');
      setListening(true);
      rec.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript || '';
        setHeardText(transcript);
        const lower = transcript.toLowerCase();
        // Match spoken words against option texts to select the closest response
        let bestIdx = 0;
        let bestHits = -1;
        currentQ.options.forEach((opt, i) => {
          const words = opt.text
            .toLowerCase()
            .split(/[^a-z0-9\u0980-\u09ff]+/)
            .filter((tok) => tok.length >= 3);
          const hits = words.reduce((acc, tok) => (lower.includes(tok) ? acc + 1 : acc), 0);
          if (hits > bestHits) {
            bestHits = hits;
            bestIdx = i;
          }
        });
        if (bestHits > 0) {
          handleChoose(bestIdx);
          setMicNote(
            lang === 'bn'
              ? 'তোমার কণ্ঠ শুনে সবচেয়ে কাছাকাছি উত্তর নির্বাচিত হয়েছে!'
              : 'Matched your spoken answer to the closest option!'
          );
        } else {
          setMicNote(
            lang === 'bn'
              ? 'কণ্ঠ শোনা গেছে—এবার নিশ্চিত করতে নিচের সঠিক অপশনটিতে ট্যাপ করো।'
              : 'Heard your voice! Tap the matching option below to submit.'
          );
        }
      };
      rec.onerror = () => {
        setListening(false);
        setMicNote(
          lang === 'bn'
            ? 'মাইক্রোফোন চালু করা যায়নি—অনুমতি চেক করো বা অপশন ট্যাপ করো।'
            : 'Could not start microphone—check permission or tap an option below.'
        );
      };
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
      setMicNote(
        lang === 'bn'
          ? 'মাইক্রোফোন চালু করা যায়নি—অপশন ট্যাপ করে উত্তর দাও।'
          : 'Microphone could not start—please tap an option below.'
      );
    }
  };

  const currentQ = VIVA_QUESTIONS[idx];
  const maxTotal = VIVA_QUESTIONS.length * 2;
  const diaryDone = save.observationDiaryDone || [];
  const prevViva = save.vivaScores?.[sem];
  const methods = save.methodSubjects || ['Bengali', 'History'];

  const handlePlayVoice = () => {
    const tag = `viva_${currentQ.id}`;
    if (speakingTag === tag) {
      stopLectureSpeech();
      return;
    }
    speakLecture(currentQ.examinerLine[lang], tag, lang, 'male');
  };

  const handleChoose = (optIdx: number) => {
    if (chosenOpt !== null) return;
    stopLectureSpeech();
    setChosenOpt(optIdx);
    const pts = currentQ.options[optIdx].score;
    setScore((s) => s + pts);
    if (pts === 2) sfx.correct();
    else if (pts === 1) sfx.click();
    else sfx.wrong();
  };

  const handleNext = () => {
    if (idx + 1 >= VIVA_QUESTIONS.length) {
      const grade = gradeFromScore(score, maxTotal);
      setFinished(true);
      sfx.questComplete();
      onCompleteViva(sem, score, maxTotal, grade);
    } else {
      setIdx((i) => i + 1);
      setChosenOpt(null);
      setHeardText('');
      setMicNote('');
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/78 p-2.5 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-2xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#172636] text-[#FAF7F0] shrink-0">
          <div className="flex items-center gap-2.5">
            <Mic className="w-5 h-5 text-[#FDE68A]" />
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold">External Viva & Internship Diary</h3>
              <p className="text-[11px] text-[#CBD5E1] font-mono-num">
                Sem {sem} · Methods: {methods[0]} & {methods[1]}
                {prevViva ? ` · Best: ${prevViva.grade} (${prevViva.score}/${prevViva.total})` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              stopLectureSpeech();
              onClose();
            }}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#EFE9DC] border-b border-[#DFD6C2] shrink-0">
          <button
            type="button"
            onClick={() => {
              sfx.click();
              setTab('viva');
            }}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-lg text-xs font-bold cursor-pointer ${
              tab === 'viva' ? 'bg-[#1E3A5F] text-white' : 'text-[#475569] hover:bg-[#E2D9C5]'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            External Viva
          </button>
          <button
            type="button"
            onClick={() => {
              stopLectureSpeech();
              sfx.click();
              setTab('diary');
            }}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-lg text-xs font-bold cursor-pointer ${
              tab === 'diary' ? 'bg-[#1E3A5F] text-white' : 'text-[#475569] hover:bg-[#E2D9C5]'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            Observation Diary ({diaryDone.length}/{OBSERVATION_DIARY_TASKS.length})
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-6">
          {tab === 'viva' ? (
            finished ? (
              <div className="text-center space-y-4 py-6">
                <Award className="w-14 h-14 text-[#D9A441] mx-auto" />
                <h4 className="font-display text-2xl font-bold text-[#1E3A5F]">
                  Viva Grade: {gradeFromScore(score, maxTotal)}
                </h4>
                <p className="text-sm font-mono-num text-[#475569]">
                  Score: {score} / {maxTotal} · Method Subjects: {methods[0]} & {methods[1]}
                </p>
                <p className="text-xs text-[#64748B] max-w-md mx-auto">
                  {lang === 'bn'
                    ? 'দারুণ অনুশীলন! আসল এক্সটার্নাল ভাইভাতে আত্মবিশ্বাসের সাথে চোখে চোখ রেখে উত্তর দিও।'
                    : 'Great practice! Speak calmly with confidence during your real external viva.'}
                </p>
                <div className="flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIdx(0);
                      setScore(0);
                      setChosenOpt(null);
                      setFinished(false);
                    }}
                    className="min-h-[40px] px-4 rounded-xl bg-[#EFE9DC] border border-[#D6CEBC] text-xs font-bold text-[#1E3A5F] cursor-pointer"
                  >
                    Retake Viva
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[40px] px-5 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#9A3412]">
                    Q{idx + 1}/{VIVA_QUESTIONS.length} · {currentQ.topic}
                  </span>
                  <button
                    type="button"
                    onClick={handlePlayVoice}
                    className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-lg bg-[#0F766E] text-white font-bold cursor-pointer"
                  >
                    {speakingTag === `viva_${currentQ.id}` ? (
                      <>
                        <Square className="w-3 h-3" /> Stop
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" /> Listen
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded-xl bg-white border-l-4 border-[#1E3A5F] p-4 text-sm sm:text-base font-semibold text-[#14202E] leading-relaxed shadow-sm">
                  {currentQ.examinerLine[lang]}
                </div>

                {/* Voice-to-Text Microphone Answer Practice */}
                <div className="rounded-xl bg-[#EFE9DC]/80 border border-[#D6CEBC] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] text-[#334155] min-w-0 flex-1">
                    {listening
                      ? lang === 'bn'
                        ? 'শুনছি... এখন স্পষ্টভাবে উত্তর বলো'
                        : 'Listening... speak your answer clearly'
                      : heardText
                        ? `“${heardText}”`
                        : micNote ||
                          (lang === 'bn'
                            ? 'ইচ্ছা হলে মাইকে মুখে উত্তর বলে অনুশীলন করো'
                            : 'Practice speaking aloud using your microphone')}
                  </div>
                  <button
                    type="button"
                    disabled={chosenOpt !== null}
                    onClick={handleMicAnswer}
                    className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-lg text-xs font-bold cursor-pointer shrink-0 disabled:opacity-40 ${
                      listening
                        ? 'bg-[#DC2626] text-white animate-pulse'
                        : 'bg-[#9A3412] text-[#FEF3C7] hover:bg-[#7C2D12]'
                    }`}
                  >
                    {listening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    {listening ? 'Listening…' : 'Speak Answer'}
                  </button>
                </div>

                <div className="space-y-2.5">
                  {currentQ.options.map((opt, optIdx) => {
                    const picked = chosenOpt === optIdx;
                    const reveal = chosenOpt !== null;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={reveal}
                        onClick={() => handleChoose(optIdx)}
                        className={`w-full rounded-xl border p-3.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                          reveal
                            ? opt.score === 2
                              ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                              : picked
                                ? 'bg-[#FEF2F2] border-[#EF4444] text-[#991B1B]'
                                : 'bg-white border-[#E2D9C5] opacity-65'
                            : 'bg-white border-[#D6CEBC] hover:border-[#1E3A5F] text-[#1C242B]'
                        }`}
                      >
                        <div className="font-semibold">{opt.text}</div>
                        {reveal && (picked || opt.score === 2) && (
                          <div className="text-[11px] mt-1.5 opacity-90">
                            {opt.feedback[lang]} (+{opt.score}/2)
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {chosenOpt !== null && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="min-h-[40px] px-5 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold cursor-pointer"
                    >
                      {idx + 1 >= VIVA_QUESTIONS.length ? 'View Grade' : 'Next Question'}
                    </button>
                  </div>
                )}
              </div>
            )
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-[#64748B]">
                {lang === 'bn'
                  ? 'স্কুল ইন্টার্নশিপের সময় প্রতিটি পর্যবেক্ষণ কাজ শেষ করে টিক দাও ও এক্সপি অর্জন করো:'
                  : 'Complete your school internship observation diary checklist to earn XP:'}
              </p>
              {OBSERVATION_DIARY_TASKS.map((t) => {
                const done = diaryDone.includes(t.id);
                return (
                  <div
                    key={t.id}
                    className={`rounded-xl border p-4 flex items-center justify-between gap-3 ${
                      done ? 'bg-[#ECFDF5] border-[#6EE7B7]' : 'bg-white border-[#D6CEBC]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#14202E]">{t.title}</div>
                      <div className="text-xs text-[#475569] mt-0.5">{t.detail[lang]}</div>
                    </div>
                    {done ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#059669] shrink-0">
                        <CheckCircle2 className="w-4 h-4" /> Logged
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          sfx.goalComplete();
                          onCompleteDiaryTask(t.id, t.xpReward);
                        }}
                        className="min-h-[38px] px-3.5 rounded-lg bg-[#D9A441] text-[#141C24] text-xs font-bold shrink-0 cursor-pointer"
                      >
                        Log +{t.xpReward} XP
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==================== 2. CENTRAL LIBRARY BOOKS & AUDIO SUMMARIES ====================
export function LibraryBooksModal({
  save,
  onReadBook,
  onClose,
}: {
  save: PlayerSave;
  onReadBook: (bookId: string, xpReward: number, title: string) => void;
  onClose: () => void;
}) {
  const lang = save.language;
  const readIds = save.booksReadIds || [];
  const [speakingTag, setSpeakingTag] = useState('');

  useEffect(() => subscribeSpeechState(setSpeakingTag), []);
  useEffect(() => () => stopLectureSpeech(), []);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/78 p-2.5 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#172636] text-[#FAF7F0] shrink-0">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#FDE68A]" />
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold">Library Issue Desk</h3>
              <p className="text-[11px] text-[#CBD5E1] font-mono-num">
                {readIds.length}/{LIBRARY_BOOKS.length} Classics Studied
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              stopLectureSpeech();
              onClose();
            }}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {LIBRARY_BOOKS.map((book) => {
            const read = readIds.includes(book.id);
            const tag = `book_${book.id}`;
            const isSpeaking = speakingTag === tag;
            return (
              <div
                key={book.id}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                  read ? 'bg-[#FFFBEB] border-[#D9A441]' : 'bg-white border-[#D6CEBC]'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono-num text-[#64748B]">
                    <span>{book.semester}</span>
                    {read && <span className="font-bold text-[#059669]">Read ✓</span>}
                  </div>
                  <h4 className="font-display text-sm sm:text-base font-bold text-[#1E3A5F] leading-snug">
                    {book.title}
                  </h4>
                  <div className="text-[11px] font-semibold text-[#9A3412]">{book.author}</div>
                  <p className="text-xs text-[#334155] leading-relaxed">{book.summary[lang]}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (isSpeaking) stopLectureSpeech();
                      else speakLecture(`${book.title}. ${book.summary[lang]}`, tag, lang, 'male');
                    }}
                    className="inline-flex items-center gap-1 min-h-[34px] px-3 rounded-lg bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
                  >
                    {isSpeaking ? <Square className="w-3 h-3" /> : <Volume2 className="w-3.5 h-3.5" />}
                    {isSpeaking ? 'Stop' : 'Listen'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfx.flip();
                      onReadBook(book.id, book.xpReward, book.title);
                    }}
                    className={`min-h-[34px] px-3.5 rounded-lg text-xs font-bold cursor-pointer ${
                      read
                        ? 'bg-[#EFE9DC] text-[#475569]'
                        : 'bg-[#1E3A5F] text-white hover:bg-[#274B7A]'
                    }`}
                  >
                    {read ? 'Reviewed' : `Issue +${book.xpReward} XP`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ==================== 3. CANTEEN PEER GROUP QUIZ ====================
export function GroupQuizModal({
  save,
  onComplete,
  onClose,
}: {
  save: PlayerSave;
  onComplete: (correct: number, total: number) => void;
  onClose: () => void;
}) {
  const lang = save.language;
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const cur = GROUP_QUIZ_QUESTIONS[idx];

  const choose = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === cur.correct) {
      sfx.correct();
      setCorrect((c) => c + 1);
    } else {
      sfx.wrong();
    }
  };

  const next = () => {
    if (idx + 1 >= GROUP_QUIZ_QUESTIONS.length) {
      setDone(true);
      sfx.questComplete();
      onComplete(correct, GROUP_QUIZ_QUESTIONS.length);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/78 p-3 backdrop-blur-[2px]">
      <div className="w-full max-w-xl rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#7C2D12] text-[#FAF7F0]">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#FDE68A]" />
            <h3 className="font-display font-bold">Canteen Group Study Quiz</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {done ? (
            <div className="text-center space-y-3 py-4">
              <Sparkles className="w-12 h-12 text-[#D9A441] mx-auto" />
              <h4 className="font-display text-xl font-bold text-[#1E3A5F]">
                Team Score: {correct}/{GROUP_QUIZ_QUESTIONS.length}
              </h4>
              <p className="text-xs text-[#64748B]">
                {lang === 'bn'
                  ? 'বন্ধুদের সাথে চায়ের আড্ডায় দারুণ গ্রুপ স্টাডি হলো! (+50 XP · +20 Cr · +6 Conf)'
                  : 'Awesome study session with Aritra, Tania, Ritam & Mousumi!'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] px-5 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <div className="text-xs font-mono-num text-[#9A3412] font-bold">
                Round {idx + 1}/{GROUP_QUIZ_QUESTIONS.length}
              </div>
              <div className="text-sm sm:text-base font-bold text-[#14202E]">{cur.q[lang]}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {cur.options.map((opt, i) => {
                  const reveal = picked !== null;
                  const isRight = i === cur.correct;
                  const isSel = i === picked;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={reveal}
                      onClick={() => choose(i)}
                      className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold cursor-pointer ${
                        reveal
                          ? isRight
                            ? 'bg-[#ECFDF5] border-[#10B981] text-[#065F46]'
                            : isSel
                              ? 'bg-[#FEF2F2] border-[#EF4444] text-[#991B1B]'
                              : 'bg-white border-[#E2D9C5] opacity-60'
                          : 'bg-white border-[#D6CEBC] hover:border-[#9A3412]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <div className="space-y-3">
                  <div className="rounded-lg bg-[#FFFBEB] border border-[#E5C97B] p-3 text-xs text-[#78350F]">
                    {cur.peerTip[lang]}
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={next}
                      className="min-h-[38px] px-5 rounded-xl bg-[#9A3412] text-white text-xs font-bold cursor-pointer"
                    >
                      {idx + 1 >= GROUP_QUIZ_QUESTIONS.length ? 'Finish Session' : 'Next Round'}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ==================== 4. AVATAR REWARDS & PERKS SHOP ====================
export function RewardsShopModal({
  save,
  onBuyOrEquip,
  onClose,
}: {
  save: PlayerSave;
  onBuyOrEquip: (itemId: string, category: 'Frame' | 'Title' | 'Perk', cost: number, alreadyOwned: boolean) => void;
  onClose: () => void;
}) {
  const unlocked = save.unlockedRewards || ['frame_classic'];
  const equipped = save.equippedFrame || 'frame_classic';

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/78 p-3 backdrop-blur-[2px]">
      <div className="w-full max-w-2xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#172636] text-[#FAF7F0] shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#FDE68A]" />
            <div>
              <h3 className="font-display font-bold">Campus Rewards Shop</h3>
              <p className="text-[11px] text-[#FDE68A] font-mono-num">Balance: {save.credits} Credits</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {REWARD_SHOP_ITEMS.map((item) => {
            const isFrame = item.category === 'Frame';
            const owned = isFrame && unlocked.includes(item.id);
            const active = isFrame && equipped === item.id;
            const canAfford = save.credits >= item.cost;

            return (
              <div
                key={item.id}
                className="rounded-xl bg-white border border-[#D6CEBC] p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="h-11 w-11 rounded-full border-4 shrink-0 bg-[#172636]"
                    style={{ borderColor: item.ringColor }}
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                      {item.category}
                    </div>
                    <div className="font-bold text-sm text-[#14202E]">{item.name}</div>
                    <p className="text-xs text-[#64748B] mt-0.5">{item.desc}</p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!owned && !canAfford}
                  onClick={() => {
                    sfx.click();
                    onBuyOrEquip(item.id, item.category, item.cost, owned);
                  }}
                  className={`min-h-[38px] w-full rounded-lg text-xs font-bold font-mono-num cursor-pointer disabled:opacity-40 ${
                    active
                      ? 'bg-[#059669] text-white'
                      : owned
                        ? 'bg-[#1E3A5F] text-white hover:bg-[#274B7A]'
                        : 'bg-[#D9A441] text-[#141C24] hover:bg-[#E8B857]'
                  }`}
                >
                  {active ? 'Equipped ✓' : owned ? 'Equip Frame' : `Unlock · ${item.cost} Cr`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
