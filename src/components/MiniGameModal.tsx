import { useEffect, useState } from 'react';
import { X, ArrowUp, ArrowDown, CheckCircle2, Clock, RotateCcw } from 'lucide-react';
import { sfx } from '../game/audio';
import {
  CONCEPT_MATCH_PAIRS,
  INCLUSIVE_ACCOMMODATIONS,
  INCLUSIVE_PROFILES,
  LESSON_5E_STEPS,
  MICRO_TEACHING_SCENARIOS,
} from '../game/notesAndBadges';
import { Language, MiniGameType } from '../game/types';

interface MiniGameModalProps {
  gameType: MiniGameType;
  language: Language;
  onComplete: (score: number, total: number) => void;
  onClose: () => void;
}

export function MiniGameModal({ gameType, language, onComplete, onClose }: MiniGameModalProps) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/72 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/60 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 bg-[#172636] text-[#FAF7F0]">
          <h3 className="font-display text-base sm:text-lg font-bold truncate">
            {gameType === 'lesson_sequence'
              ? language === 'bn'
                ? '5E পাঠ-পরিকল্পনা চ্যালেঞ্জ'
                : '5E Lesson Plan Builder'
              : gameType === 'micro_teaching'
                ? language === 'bn'
                  ? 'মাইক্রো-টিচিং স্টুডিও চ্যালেঞ্জ'
                  : 'Micro-Teaching Studio Challenge'
                : gameType === 'concept_match'
                  ? language === 'bn'
                    ? 'শিক্ষাবিদ ও তত্ত্ব মিলিয়ে নাও'
                    : 'Theorist & Concept Match'
                  : language === 'bn'
                    ? 'অন্তর্ভুক্তিমূলক শ্রেণিকক্ষ সাজাও'
                    : 'Inclusive Classroom Match'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-6">
          {gameType === 'lesson_sequence' && (
            <Lesson5EGame language={language} onComplete={onComplete} />
          )}
          {gameType === 'micro_teaching' && (
            <MicroTeachingGame language={language} onComplete={onComplete} />
          )}
          {gameType === 'inclusive_seating' && (
            <InclusiveMatchGame language={language} onComplete={onComplete} />
          )}
          {gameType === 'concept_match' && (
            <ConceptMatchGame language={language} onComplete={onComplete} />
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Mini-Game 1: 5E Sequencer ----------
function Lesson5EGame({
  language,
  onComplete,
}: {
  language: Language;
  onComplete: (score: number, total: number) => void;
}) {
  const [items, setItems] = useState(() =>
    [...LESSON_5E_STEPS].sort((a, b) => {
      const order = ['explain', 'evaluate', 'engage', 'elaborate', 'explore'];
      return order.indexOf(a.id) - order.indexOf(b.id);
    })
  );
  const [checked, setChecked] = useState(false);

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    sfx.click();
    const copy = [...items];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setItems(copy);
    setChecked(false);
  };

  const correctCount = items.filter((item, idx) => item.order === idx).length;

  const handleCheck = () => {
    setChecked(true);
    if (correctCount === items.length) {
      sfx.questComplete();
    } else {
      sfx.wrong();
    }
  };

  const handleReset = () => {
    setItems([...LESSON_5E_STEPS].sort(() => Math.random() - 0.5));
    setChecked(false);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[#475569] leading-relaxed">
        {language === 'bn'
          ? 'নির্মিতিবাদী 5E মডেলের ধাপগুলোকে উপর-নিচ করে সঠিক ক্রমে সাজাও (১ম থেকে ৫ম ধাপ):'
          : 'Use the arrows to arrange the 5 constructivist phases from Step 1 to Step 5:'}
      </p>

      <div className="space-y-2.5">
        {items.map((item, idx) => {
          const isSlotCorrect = checked && item.order === idx;
          const isSlotWrong = checked && item.order !== idx;
          return (
            <div
              key={item.id}
              className={`flex items-center gap-3 rounded-xl border p-3 sm:p-3.5 transition-colors ${
                isSlotCorrect
                  ? 'bg-[#ECFDF5] border-[#059669]'
                  : isSlotWrong
                    ? 'bg-[#FEF2F2] border-[#DC2626]'
                    : 'bg-white border-[#D6CEBC]'
              }`}
            >
              <span className="h-7 w-7 rounded-lg bg-[#172636] text-[#FEF3C7] text-xs font-mono-num font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm text-[#14202E]">{item.title[language]}</div>
                <div className="text-xs text-[#475569] mt-0.5 leading-snug">{item.desc[language]}</div>
              </div>
              <div className="flex flex-col gap-1 shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => move(idx, -1)}
                  aria-label="Move up"
                  className="h-8 w-8 rounded-lg bg-[#EFE9DC] hover:bg-[#E2D9C5] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === items.length - 1}
                  onClick={() => move(idx, 1)}
                  aria-label="Move down"
                  className="h-8 w-8 rounded-lg bg-[#EFE9DC] hover:bg-[#E2D9C5] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {checked && (
        <div
          className={`rounded-xl p-3 text-sm font-medium ${
            correctCount === 5
              ? 'bg-[#ECFDF5] text-[#065F46]'
              : 'bg-[#FFF7ED] text-[#9A3412]'
          }`}
        >
          {correctCount === 5
            ? language === 'bn'
              ? 'চমৎকার! ৫টি ধাপই একেবারে সঠিক: Engage → Explore → Explain → Elaborate → Evaluate!'
              : 'Perfect! All 5 phases are in exact constructivist order!'
            : language === 'bn'
              ? `${correctCount}/5 টি ধাপ ঠিক জায়গায় আছে। ভুলগুলো সরিয়ে আবার যাচাই করো!`
              : `${correctCount}/5 phases placed correctly. Adjust the red items and check again!`}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-[#D6CEBC] bg-white text-xs font-semibold text-[#475569] hover:bg-[#F3EFE4] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {language === 'bn' ? 'এলোমেলো করো' : 'Shuffle'}
        </button>

        {checked && correctCount === 5 ? (
          <button
            type="button"
            onClick={() => onComplete(5, 5)}
            className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-xl bg-[#059669] text-white text-sm font-bold hover:bg-[#047857] cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            {language === 'bn' ? 'সম্পন্ন করো' : 'Claim Reward'}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleCheck}
            className="min-h-[44px] px-6 rounded-xl bg-[#1E3A5F] text-white text-sm font-bold hover:bg-[#274B7A] cursor-pointer"
          >
            {language === 'bn' ? 'ক্রম যাচাই করো' : 'Check Order'}
          </button>
        )}
      </div>
    </div>
  );
}

// ---------- Mini-Game 2: Micro-Teaching Studio Timer ----------
function MicroTeachingGame({
  language,
  onComplete,
}: {
  language: Language;
  onComplete: (score: number, total: number) => void;
}) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(25);

  const scenario = MICRO_TEACHING_SCENARIOS[step];

  useEffect(() => {
    setSecondsLeft(25);
  }, [step]);

  useEffect(() => {
    if (picked !== null) return;
    if (secondsLeft <= 0) {
      setPicked(-1);
      sfx.wrong();
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft, picked]);

  const handlePick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === scenario.correctIndex) {
      setScore((s) => s + 1);
      sfx.correct();
    } else {
      sfx.wrong();
    }
  };

  const handleNext = () => {
    if (step + 1 < MICRO_TEACHING_SCENARIOS.length) {
      setStep((s) => s + 1);
      setPicked(null);
    } else {
      onComplete(score, MICRO_TEACHING_SCENARIOS.length);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-[#475569]">
        <span>
          {scenario.skill[language]} · <span className="font-mono-num">{step + 1}/{MICRO_TEACHING_SCENARIOS.length}</span>
        </span>
        <span
          className={`inline-flex items-center gap-1 font-mono-num font-bold ${
            secondsLeft <= 8 ? 'text-[#DC2626]' : 'text-[#1E3A5F]'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          {secondsLeft}s
        </span>
      </div>

      <p className="text-base font-semibold leading-relaxed text-[#14202E]">
        {scenario.situation[language]}
      </p>

      <div className="space-y-2.5">
        {scenario.options.map((opt, idx) => {
          const isChosen = picked === idx;
          const isRight = idx === scenario.correctIndex;
          let cls = 'bg-white border-[#D6CEBC] hover:border-[#1E3A5F]';
          if (picked !== null) {
            if (isRight) cls = 'bg-[#ECFDF5] border-[#059669] text-[#065F46] font-semibold';
            else if (isChosen) cls = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]';
            else cls = 'bg-white/60 border-[#E5DEC9] text-[#64748B]';
          }
          return (
            <button
              key={idx}
              type="button"
              disabled={picked !== null}
              onClick={() => handlePick(idx)}
              className={`w-full min-h-[50px] px-4 py-3 rounded-xl border text-left text-sm leading-snug transition-all cursor-pointer disabled:cursor-default ${cls}`}
            >
              {opt[language]}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="rounded-xl p-3.5 bg-[#FFF7ED] border border-[#D97706]/40 text-sm text-[#78350F]">
          {scenario.feedback[language]}
        </div>
      )}

      <div className="flex justify-end pt-1">
        <button
          type="button"
          disabled={picked === null}
          onClick={handleNext}
          className="min-h-[44px] px-6 rounded-xl bg-[#1E3A5F] text-white text-sm font-bold disabled:opacity-40 cursor-pointer"
        >
          {step + 1 < MICRO_TEACHING_SCENARIOS.length
            ? language === 'bn'
              ? 'পরবর্তী পরিস্থিতি'
              : 'Next Scenario'
            : language === 'bn'
              ? 'ফলাফল দেখো'
              : 'Finish Studio'}
        </button>
      </div>
    </div>
  );
}

// ---------- Mini-Game 3: Inclusive Classroom Match ----------
function InclusiveMatchGame({
  language,
  onComplete,
}: {
  language: Language;
  onComplete: (score: number, total: number) => void;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const allPicked = INCLUSIVE_PROFILES.every((p) => Boolean(answers[p.id]));
  const score = INCLUSIVE_PROFILES.filter((p) => answers[p.id] === p.correctSeatId).length;

  const handleVerify = () => {
    setChecked(true);
    if (score === INCLUSIVE_PROFILES.length) sfx.questComplete();
    else sfx.wrong();
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[#475569] leading-relaxed">
        {language === 'bn'
          ? 'প্রতিটি শিক্ষার্থীর প্রয়োজনের ভিত্তিতে সঠিক শ্রেণিকক্ষ সহায়তা ও আসন বেছে নাও:'
          : 'Assign each learner the optimal classroom accommodation and seating support:'}
      </p>

      <div className="space-y-3">
        {INCLUSIVE_PROFILES.map((profile) => {
          const picked = answers[profile.id] || '';
          const ok = checked && picked === profile.correctSeatId;
          const bad = checked && picked !== profile.correctSeatId;
          return (
            <div
              key={profile.id}
              className={`rounded-xl border p-3.5 space-y-2 ${
                ok
                  ? 'bg-[#ECFDF5] border-[#059669]'
                  : bad
                    ? 'bg-[#FEF2F2] border-[#DC2626]'
                    : 'bg-white border-[#D6CEBC]'
              }`}
            >
              <div>
                <div className="font-bold text-sm text-[#14202E]">{profile.student[language]}</div>
                <div className="text-xs text-[#64748B]">{profile.need[language]}</div>
              </div>
              <select
                value={picked}
                onChange={(e) => {
                  setAnswers((prev) => ({ ...prev, [profile.id]: e.target.value }));
                  setChecked(false);
                }}
                className="w-full min-h-[44px] px-3 rounded-lg bg-[#FAF7F0] border border-[#CBD5E1] text-sm text-[#14202E] focus:outline-none focus:border-[#1E3A5F]"
              >
                <option value="">
                  {language === 'bn' ? '— সহায়তা বেছে নাও —' : '— Select accommodation —'}
                </option>
                {INCLUSIVE_ACCOMMODATIONS.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.label[language]}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      {checked && (
        <div
          className={`rounded-xl p-3 text-sm font-medium ${
            score === INCLUSIVE_PROFILES.length
              ? 'bg-[#ECFDF5] text-[#065F46]'
              : 'bg-[#FFF7ED] text-[#9A3412]'
          }`}
        >
          {score === INCLUSIVE_PROFILES.length
            ? language === 'bn'
              ? 'অসাধারণ! প্রতিটি শিক্ষার্থীর জন্য ন্যায়সঙ্গত ও সহায়ক আসন নিশ্চিত হয়েছে।'
              : 'Bravo! Every learner now has equitable, accessible classroom support.'
            : language === 'bn'
              ? `${score}/${INCLUSIVE_PROFILES.length} টি মিল সঠিক হয়েছে। বাকিগুলো সংশোধন করে আবার চেষ্টা করো।`
              : `${score}/${INCLUSIVE_PROFILES.length} matches correct. Adjust the highlighted choices and retry.`}
        </div>
      )}

      <div className="flex justify-end gap-2 pt-1">
        {checked && score === INCLUSIVE_PROFILES.length ? (
          <button
            type="button"
            onClick={() => onComplete(score, INCLUSIVE_PROFILES.length)}
            className="min-h-[44px] px-6 rounded-xl bg-[#059669] text-white text-sm font-bold cursor-pointer"
          >
            {language === 'bn' ? 'সম্পন্ন করো' : 'Claim Reward'}
          </button>
        ) : (
          <button
            type="button"
            disabled={!allPicked}
            onClick={handleVerify}
            className="min-h-[44px] px-6 rounded-xl bg-[#1E3A5F] text-white text-sm font-bold disabled:opacity-40 cursor-pointer"
          >
            {language === 'bn' ? 'মিলিয়ে দেখো' : 'Verify Matches'}
          </button>
        )}
      </div>
    </div>
  );
}

// ---------- Mini-Game 4: Theorist & Concept Match ----------
function ConceptMatchGame({
  language,
  onComplete,
}: {
  language: Language;
  onComplete: (score: number, total: number) => void;
}) {
  const [shuffledConcepts] = useState(() =>
    [...CONCEPT_MATCH_PAIRS].sort(() => Math.random() - 0.5)
  );
  const [selectedTheorist, setSelectedTheorist] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const allDone = matchedIds.length === CONCEPT_MATCH_PAIRS.length;

  const handlePickConcept = (conceptId: string) => {
    if (!selectedTheorist || matchedIds.includes(conceptId)) return;
    if (conceptId === selectedTheorist) {
      sfx.correct();
      setMatchedIds((prev) => [...prev, conceptId]);
      setSelectedTheorist(null);
      if (matchedIds.length + 1 === CONCEPT_MATCH_PAIRS.length) {
        sfx.questComplete();
      }
    } else {
      sfx.wrong();
      setMistakes((m) => m + 1);
      setWrongFlash(conceptId);
      window.setTimeout(() => setWrongFlash(null), 450);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-medium text-[#475569]">
        <span>
          {language === 'bn'
            ? 'বাম দিক থেকে একজন শিক্ষাবিদ বেছে ডান দিকের সঠিক তত্ত্বে ট্যাপ করো:'
            : 'Select a theorist on the left, then tap their matching concept on the right:'}
        </span>
        <span className="font-mono-num font-bold text-[#1E3A5F] shrink-0 ml-2">
          {matchedIds.length}/{CONCEPT_MATCH_PAIRS.length}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-2">
          <div className="text-[11px] font-bold text-[#64748B]">
            {language === 'bn' ? 'শিক্ষাবিদ / মনোবিজ্ঞানী' : 'Theorist'}
          </div>
          {CONCEPT_MATCH_PAIRS.map((pair) => {
            const done = matchedIds.includes(pair.id);
            const active = selectedTheorist === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                disabled={done}
                onClick={() => {
                  sfx.click();
                  setSelectedTheorist(pair.id);
                }}
                className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer disabled:cursor-default ${
                  done
                    ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46] opacity-75'
                    : active
                      ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                      : 'bg-white border-[#D6CEBC] text-[#14202E] hover:border-[#1E3A5F]'
                }`}
              >
                {pair.theorist[language]}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <div className="text-[11px] font-bold text-[#64748B]">
            {language === 'bn' ? 'মূল তত্ত্ব / অবদান' : 'Signature Concept'}
          </div>
          {shuffledConcepts.map((pair) => {
            const done = matchedIds.includes(pair.id);
            const wrong = wrongFlash === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                disabled={done || !selectedTheorist}
                onClick={() => handlePickConcept(pair.id)}
                className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer disabled:cursor-default ${
                  done
                    ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46] opacity-75 font-medium'
                    : wrong
                      ? 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
                      : selectedTheorist
                        ? 'bg-[#FFFBEB] border-[#D9A441] text-[#14202E] hover:bg-[#FEF3C7]'
                        : 'bg-white/75 border-[#E2D9C5] text-[#64748B]'
                }`}
              >
                {pair.concept[language]}
              </button>
            );
          })}
        </div>
      </div>

      {allDone && (
        <div className="flex items-center justify-between gap-3 rounded-xl bg-[#ECFDF5] border border-[#059669] p-3.5">
          <div className="text-sm font-bold text-[#065F46]">
            {language === 'bn'
              ? `দুর্দান্ত! সব ৬টি জুটি মিলেছে (ভুল: ${mistakes})`
              : `Brilliant! All 6 matched (mistakes: ${mistakes})`}
          </div>
          <button
            type="button"
            onClick={() =>
              onComplete(Math.max(2, CONCEPT_MATCH_PAIRS.length - Math.min(4, mistakes)), CONCEPT_MATCH_PAIRS.length)
            }
            className="min-h-[42px] px-5 rounded-xl bg-[#059669] text-white text-sm font-bold cursor-pointer shrink-0"
          >
            {language === 'bn' ? 'পুরস্কার নাও' : 'Claim Reward'}
          </button>
        </div>
      )}
    </div>
  );
}

