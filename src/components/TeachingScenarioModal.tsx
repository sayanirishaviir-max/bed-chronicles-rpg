import { useState } from 'react';
import { ArrowRight, CheckCircle2, Heart, Lightbulb, Sparkles, X } from 'lucide-react';
import {
  getScenarioBackdrop,
  ScenarioChoice,
  TEACHING_SCENARIOS,
} from '../game/teachingScenarios';
import { sfx } from '../game/audio';
import { Language } from '../game/types';

interface TeachingScenarioModalProps {
  language: Language;
  initialIndex?: number;
  onReward: (xp: number, confidenceDelta: number, titleBn: string) => void;
  onClose: () => void;
}

function getMoodInfo(mood: number, bn: boolean): { face: string; label: string; color: string } {
  if (mood >= 78) return { face: '🤩', label: bn ? 'দারুণ খুশি ও আগ্রহী' : 'Inspired', color: '#059669' };
  if (mood >= 55) return { face: '😊', label: bn ? 'মনোযোগী ও হাসিখুশি' : 'Engaged', color: '#0D9488' };
  if (mood >= 35) return { face: '😐', label: bn ? 'ভাবছে / একটু দ্বিধা' : 'Unsure', color: '#D97706' };
  return { face: '😟', label: bn ? 'মনমরা / ভয় পাচ্ছে' : 'Discouraged', color: '#DC2626' };
}

export function TeachingScenarioModal({
  language,
  initialIndex = 0,
  onReward,
  onClose,
}: TeachingScenarioModalProps) {
  const bn = language === 'bn';
  const [idx, setIdx] = useState(initialIndex % TEACHING_SCENARIOS.length);
  const [mood, setMood] = useState(50);
  const [selected, setSelected] = useState<ScenarioChoice | null>(null);
  const [totalXp, setTotalXp] = useState(0);
  const [bestCount, setBestCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const scenario = TEACHING_SCENARIOS[idx];
  const backdrop = getScenarioBackdrop(scenario.scene);
  const moodInfo = getMoodInfo(mood, bn);

  const handleChoose = (choice: ScenarioChoice) => {
    if (selected) return;
    setSelected(choice);
    const nextMood = Math.max(10, Math.min(100, mood + choice.moodDelta));
    setMood(nextMood);

    const xp = choice.quality === 'best' ? 40 : choice.quality === 'okay' ? 18 : 8;
    setTotalXp((t) => t + xp);
    if (choice.quality === 'best') {
      setBestCount((c) => c + 1);
      sfx.correct();
    } else if (choice.quality === 'okay') {
      sfx.click();
    } else {
      sfx.wrong();
    }
    onReward(xp, choice.confidenceDelta, scenario.title.bn);
  };

  const handleNext = () => {
    if (idx < TEACHING_SCENARIOS.length - 1) {
      setIdx((i) => i + 1);
      setSelected(null);
      setMood(50);
    } else {
      sfx.questComplete();
      setFinished(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/80 p-3 sm:p-5 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#18222F] border border-[#C5902E]/60 shadow-2xl overflow-hidden">
        {/* Illustrated Story Scene Header */}
        <div className="relative h-44 sm:h-52 w-full shrink-0 overflow-hidden bg-[#18222F]">
          <img
            src={backdrop}
            alt={scenario.title[language]}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101A26]/92 via-[#101A26]/35 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label={bn ? 'বন্ধ করো' : 'Close'}
            className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/65 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-3 inset-x-4 flex items-end justify-between gap-3 text-white">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#FDE68A]">
                {scenario.timeLabel[language]} · {idx + 1}/{TEACHING_SCENARIOS.length}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold leading-tight truncate">
                {finished
                  ? bn
                    ? 'দারুণ শিক্ষকতার অনুশীলন!'
                    : 'Great Teaching Practice!'
                  : scenario.title[language]}
              </h3>
            </div>
            {!finished && (
              <div className="shrink-0 flex items-center gap-2 rounded-xl bg-black/50 backdrop-blur-sm px-2.5 py-1.5 border border-white/15">
                <span className="text-lg leading-none" aria-hidden="true">{moodInfo.face}</span>
                <div className="text-right">
                  <div className="text-[10px] font-medium text-white/75">
                    {bn ? 'ক্লাসের মেজাজ' : 'Class Mood'}
                  </div>
                  <div className="text-[11px] font-bold text-white leading-tight">{moodInfo.label}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {finished ? (
            <div className="text-center py-4 space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#059669]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-xl font-bold text-[#142030]">
                  {bn ? 'আজকের ক্লাসরুম চ্যালেঞ্জ শেষ!' : 'Classroom Scenarios Complete!'}
                </h4>
                <p className="text-sm text-[#475569]">
                  {bn
                    ? `তুমি ${TEACHING_SCENARIOS.length}টার মধ্যে ${bestCount}টি পরিস্থিতিতে সেরা শিক্ষকতার সিদ্ধান্ত নিয়েছ — মোট +${totalXp} XP!`
                    : `You chose the best pedagogical response in ${bestCount} of ${TEACHING_SCENARIOS.length} moments — earned +${totalXp} XP!`}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[46px] px-6 rounded-xl bg-[#142030] hover:bg-[#1E3A5F] text-sm font-bold text-[#FDE68A] cursor-pointer"
              >
                {bn ? 'ক্যাম্পাসে ফিরে যাও' : 'Return to Campus'}
              </button>
            </div>
          ) : (
            <>
              {/* Live Student Mood Bar */}
              <div className="h-2 w-full rounded-full bg-[#E6DEC9] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${mood}%`, backgroundColor: moodInfo.color }}
                />
              </div>

              {/* Situation & Student Quote */}
              <p className="text-sm leading-relaxed text-[#334155]">
                {scenario.situation[language]}
              </p>
              <div className="rounded-xl bg-white border border-[#1C242B]/10 px-4 py-3 flex items-start gap-3">
                <Heart className="h-4 w-4 text-[#C2410C] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-[#7C2D12]">{scenario.studentName[language]}</div>
                  <p className="text-sm font-medium text-[#18222F] mt-0.5">
                    {scenario.studentLine[language]}
                  </p>
                </div>
              </div>

              {/* 3 Realistic Teacher Choices */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#5C6672]">
                  {bn ? 'শিক্ষক হিসেবে তুমি কী করবে?' : 'As a teacher, what would you do?'}
                </p>
                {scenario.choices.map((c) => {
                  const picked = selected?.id === c.id;
                  const dimmed = Boolean(selected) && !picked;
                  const ring =
                    picked && c.quality === 'best'
                      ? 'bg-[#ECFDF5] border-[#059669] text-[#064E3B]'
                      : picked && c.quality === 'okay'
                        ? 'bg-[#FFFBEB] border-[#D97706] text-[#78350F]'
                        : picked
                          ? 'bg-[#FEF2F2] border-[#DC2626] text-[#7F1D1D]'
                          : 'bg-white border-[#1C242B]/12 hover:border-[#C5902E] hover:bg-[#FFFDF7] text-[#18222F]';
                  return (
                    <button
                      key={c.id}
                      type="button"
                      disabled={Boolean(selected)}
                      onClick={() => handleChoose(c)}
                      className={`w-full min-h-[48px] rounded-xl border px-4 py-3 text-left text-[13px] font-semibold transition-all cursor-pointer disabled:cursor-default ${ring} ${
                        dimmed ? 'opacity-50' : ''
                      }`}
                    >
                      {c.label[language]}
                    </button>
                  );
                })}
              </div>

              {/* Instant Emotional Feedback & B.Ed. Pedagogy Takeaway */}
              {selected && (
                <div className="rounded-xl bg-[#F4EFE4] border border-[#C5902E]/45 p-4 space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="h-4 w-4 text-[#B45309] shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-[#18222F]">
                      {selected.reaction[language]}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 pt-2 border-t border-[#1C242B]/10">
                    <Lightbulb className="h-4 w-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                    <p className="text-xs leading-relaxed text-[#1E3A5F]">
                      <span className="font-bold">{bn ? 'B.Ed. মূল কথা: ' : 'B.Ed. Insight: '}</span>
                      {selected.pedagogyInsight[language]}
                    </p>
                  </div>
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-5 rounded-xl bg-[#142030] hover:bg-[#1E3A5F] text-xs font-bold text-[#FDE68A] cursor-pointer"
                    >
                      {idx < TEACHING_SCENARIOS.length - 1
                        ? bn
                          ? 'পরের পরিস্থিতি'
                          : 'Next Scenario'
                        : bn
                          ? 'ফলাফল দেখো'
                          : 'See Summary'}
                      <ArrowRight className="h-3.5 w-3.5" />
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
