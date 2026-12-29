import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, X, Flame, ArrowRight, Lightbulb } from 'lucide-react';
import { sfx } from '../game/audio';
import { getQuestionById } from '../game/questions';
import { BilingualText, Language, QuestionDef } from '../game/types';

interface QuizModalProps {
  title: BilingualText;
  questionIds: string[];
  language: Language;
  streak: number;
  hintTokens: number;
  isExam?: boolean;
  onUseHint: () => void;
  onAnswerQuestion: (q: QuestionDef, isCorrect: boolean) => void;
  onComplete: (correctCount: number, totalCount: number) => void;
  onCancel: () => void;
}

export function QuizModal({
  title,
  questionIds,
  language,
  streak,
  hintTokens,
  isExam,
  onUseHint,
  onAnswerQuestion,
  onComplete,
  onCancel,
}: QuizModalProps) {
  const questions = questionIds
    .map((id) => getQuestionById(id))
    .filter((q): q is QuestionDef => Boolean(q));

  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [eliminated, setEliminated] = useState<number[]>([]);

  const q = questions[step];

  useEffect(() => {
    setEliminated([]);
  }, [step]);

  if (!q) return null;

  const isAnswered = selected !== null;
  const isRight = selected === q.correctIndex;
  const multiplier = streak >= 5 ? '2.5×' : streak >= 3 ? '2×' : streak >= 2 ? '1.5×' : null;
  const canUseHint = !isAnswered && hintTokens > 0 && eliminated.length === 0;

  const handleHint = () => {
    if (!canUseHint) return;
    const wrongIndices = [0, 1, 2, 3].filter((idx) => idx !== q.correctIndex);
    const shuffled = wrongIndices.sort(() => Math.random() - 0.5).slice(0, 2);
    setEliminated(shuffled);
    sfx.hint();
    onUseHint();
  };

  const handleChoose = (idx: number) => {
    if (isAnswered || eliminated.includes(idx)) return;
    setSelected(idx);
    const ok = idx === q.correctIndex;
    if (ok) {
      setCorrectCount((c) => c + 1);
      if (streak + 1 === 3 || streak + 1 === 5) sfx.combo();
      else sfx.correct();
    } else {
      sfx.wrong();
    }
    onAnswerQuestion(q, ok);
  };

  const handleNext = () => {
    if (step + 1 < questions.length) {
      setStep((s) => s + 1);
      setSelected(null);
    } else {
      onComplete(correctCount, questions.length);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/72 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/60 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 bg-[#172636] text-[#FAF7F0]">
          <div className="min-w-0">
            <h3 className="font-display text-base sm:text-lg font-bold truncate">
              {title[language]}
            </h3>
            <p className="text-xs text-[#CBD5E1] tabular-nums">
              {q.subject[language]} · {language === 'bn' ? 'প্রশ্ন' : 'Q'} {step + 1}/{questions.length}
              {isExam ? (language === 'bn' ? ' · পরীক্ষা মোড' : ' · Exam Mode') : ''}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {streak >= 2 && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FDE68A] font-mono-num">
                <Flame className="w-3.5 h-3.5 text-[#F59E0B]" />
                {streak} ({multiplier})
              </span>
            )}
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close quiz"
              className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Thin progress track */}
        <div className="h-1.5 w-full bg-[#E5DEC9]">
          <div
            className="h-full bg-[#C5902E] transition-all duration-200"
            style={{ width: `${((step + (isAnswered ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto scroll-parchment px-4 py-4 sm:px-6 sm:py-5 space-y-4">
          <p className="text-base sm:text-lg font-semibold leading-relaxed text-[#14202E]">
            {q.question[language]}
          </p>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const isChosen = selected === idx;
              const isCorrectOpt = idx === q.correctIndex;
              const isCut = eliminated.includes(idx);
              let style =
                'bg-white border-[#D6CEBC] text-[#1C242B] hover:border-[#1E3A5F] hover:bg-[#F3EFE4]';
              if (isCut && !isAnswered) {
                style = 'bg-[#F1ECE1]/50 border-[#E5DEC9] text-[#94A3B8] line-through opacity-55';
              } else if (isAnswered) {
                if (isCorrectOpt) {
                  style = 'bg-[#ECFDF5] border-[#059669] text-[#065F46] font-semibold';
                } else if (isChosen && !isCorrectOpt) {
                  style = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
                } else {
                  style = 'bg-white/60 border-[#E5DEC9] text-[#64748B]';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered || isCut}
                  onClick={() => handleChoose(idx)}
                  className={`w-full min-h-[50px] px-4 py-3 rounded-xl border text-left text-sm sm:text-[15px] flex items-center justify-between gap-3 transition-all cursor-pointer disabled:cursor-default ${style}`}
                >
                  <span className="flex items-start gap-2.5">
                    <span className="font-mono-num text-xs font-bold mt-0.5 opacity-70">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt[language]}</span>
                  </span>
                  {isAnswered && isCorrectOpt && (
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                  )}
                  {isAnswered && isChosen && !isCorrectOpt && (
                    <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              className={`rounded-xl p-3.5 sm:p-4 border text-sm leading-relaxed ${
                isRight
                  ? 'bg-[#ECFDF5] border-[#10B981]/50 text-[#064E3B]'
                  : 'bg-[#FFF7ED] border-[#EA580C]/40 text-[#7C2D12]'
              }`}
            >
              <div className="font-bold mb-1">
                {isRight
                  ? language === 'bn'
                    ? 'সঠিক উত্তর! দারুণ!'
                    : 'Correct Answer!'
                  : language === 'bn'
                    ? 'সঠিক উত্তরটি জেনে নাও:'
                    : 'Learning Note:'}
              </div>
              <p>{q.explanation[language]}</p>
            </div>
          )}
        </div>

        {/* Bottom action */}
        <div className="px-4 py-3 sm:px-6 bg-[#F2ECE0] border-t border-[#DFD6C2] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              disabled={!canUseHint}
              onClick={handleHint}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg bg-[#FFFBEB] border border-[#D9A441] text-[#92400E] text-xs font-bold font-mono-num disabled:opacity-40 hover:bg-[#FEF3C7] cursor-pointer disabled:cursor-not-allowed"
            >
              <Lightbulb className="w-3.5 h-3.5 text-[#D97706]" />
              50/50 ({hintTokens})
            </button>
            <span className="hidden sm:inline text-xs font-medium text-[#64748B] tabular-nums">
              {language === 'bn' ? 'সঠিক:' : 'Score:'} {correctCount}/{step + (isAnswered ? 1 : 0)}
            </span>
          </div>

          <button
            type="button"
            disabled={!isAnswered}
            onClick={handleNext}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#1E3A5F] text-[#FAF7F0] text-sm font-bold disabled:opacity-40 hover:bg-[#274B7A] active:scale-[0.98] transition-all cursor-pointer disabled:cursor-not-allowed"
          >
            {step + 1 < questions.length
              ? language === 'bn'
                ? 'পরের প্রশ্ন'
                : 'Next'
              : language === 'bn'
                ? 'ফলাফল'
                : 'Finish'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
