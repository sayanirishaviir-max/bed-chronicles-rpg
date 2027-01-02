import { useEffect, useRef, useState } from 'react';
import { Award, RotateCcw, Trophy, X } from 'lucide-react';
import { sfx } from '../game/audio';
import { Language } from '../game/types';

interface SportsMiniGameModalProps {
  language: Language;
  bestScore?: number;
  onReward: (xp: number, staminaGain: number, labelBn: string, newScore: number) => void;
  onClose: () => void;
}

export function SportsMiniGameModal({
  language,
  bestScore = 0,
  onReward,
  onClose,
}: SportsMiniGameModalProps) {
  const bn = language === 'bn';
  const [game, setGame] = useState<'cricket' | 'penalty'>('cricket');

  // Cricket timing bar state
  const [pos, setPos] = useState(50);
  const dirRef = useRef(1);
  const [ballsLeft, setBallsLeft] = useState(5);
  const [runs, setRuns] = useState(0);
  const [lastShot, setLastShot] = useState<string>('');
  const [cricketDone, setCricketDone] = useState(false);

  // Penalty shoot state
  const [kicksLeft, setKicksLeft] = useState(5);
  const [goals, setGoals] = useState(0);
  const [lastKick, setLastKick] = useState<{ side: string; keeper: string; scored: boolean } | null>(null);
  const [penaltyDone, setPenaltyDone] = useState(false);

  useEffect(() => {
    if (game !== 'cricket' || cricketDone) return;
    const id = window.setInterval(() => {
      setPos((p) => {
        let next = p + dirRef.current * 4.6;
        if (next >= 96) {
          next = 96;
          dirRef.current = -1;
        } else if (next <= 4) {
          next = 4;
          dirRef.current = 1;
        }
        return next;
      });
    }, 30);
    return () => window.clearInterval(id);
  }, [game, cricketDone]);

  const handleSwing = () => {
    if (cricketDone || ballsLeft <= 0) return;
    const dist = Math.abs(pos - 50);
    let gained = 0;
    let msg = '';
    if (dist <= 9) {
      gained = 6;
      msg = bn ? 'ছক্কা!! +6 রান!' : 'SIX! +6 runs!';
      sfx.questComplete();
    } else if (dist <= 20) {
      gained = 4;
      msg = bn ? 'চার! বাউন্ডারি +4' : 'FOUR! +4 runs!';
      sfx.correct();
    } else if (dist <= 32) {
      gained = 2;
      msg = bn ? 'সুন্দর শট! +2 রান' : 'Nice shot! +2 runs';
      sfx.click();
    } else {
      gained = 0;
      msg = bn ? 'আউট / ডট বল!' : 'Dot ball!';
      sfx.wrong();
    }
    const nextRuns = runs + gained;
    const nextBalls = ballsLeft - 1;
    setRuns(nextRuns);
    setBallsLeft(nextBalls);
    setLastShot(msg);
    if (nextBalls === 0) {
      setCricketDone(true);
      const xp = Math.max(12, nextRuns * 2);
      onReward(xp, 18, `ক্রিকেটে ${nextRuns} রান`, nextRuns);
    }
  };

  const handlePenalty = (side: 'left' | 'center' | 'right') => {
    if (penaltyDone || kicksLeft <= 0) return;
    const options: Array<'left' | 'center' | 'right'> = ['left', 'center', 'right'];
    const keeper = options[Math.floor(Math.random() * options.length)];
    const scored = side !== keeper;
    if (scored) {
      sfx.correct();
    } else {
      sfx.wrong();
    }
    const nextGoals = goals + (scored ? 1 : 0);
    const nextKicks = kicksLeft - 1;
    setGoals(nextGoals);
    setKicksLeft(nextKicks);
    setLastKick({ side, keeper, scored });
    if (nextKicks === 0) {
      setPenaltyDone(true);
      const xp = Math.max(15, nextGoals * 12);
      onReward(xp, 16, `পেনাল্টিতে ${nextGoals} গোল`, nextGoals * 6);
    }
  };

  const resetCricket = () => {
    setBallsLeft(5);
    setRuns(0);
    setLastShot('');
    setCricketDone(false);
    setPos(50);
  };

  const resetPenalty = () => {
    setKicksLeft(5);
    setGoals(0);
    setLastKick(null);
    setPenaltyDone(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/82 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'খেলার মাঠের মিনি-গেম' : 'Sports Ground Mini-Games'}
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#FAF7F0] text-[#142030] border-2 border-[#15803D] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 bg-[#14532D] px-5 py-4 text-white border-b border-[#86EFAC]/30">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-[#FEF08A] flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              {bn ? 'খেলার মাঠ · মজার ম্যাচ' : 'Sports Ground Mini-Games'}
            </h2>
            <p className="text-xs text-[#DCFCE7] tabular-nums">
              {bn ? `সেরা রেকর্ড: ${bestScore}` : `Best Score: ${bestScore}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bn ? 'বন্ধ করো' : 'Close'}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Game Switcher */}
        <div className="grid grid-cols-2 gap-2 bg-[#EFE9DC] p-2 border-b border-[#1C242B]/10">
          <button
            type="button"
            onClick={() => {
              sfx.click();
              setGame('cricket');
            }}
            className={`min-h-[42px] rounded-xl text-xs font-bold cursor-pointer ${
              game === 'cricket' ? 'bg-[#14532D] text-[#FEF08A]' : 'bg-white text-[#1E3A5F]'
            }`}
          >
            🏏 {bn ? 'ছক্কা ক্রিকেট' : 'Cricket Smash'}
          </button>
          <button
            type="button"
            onClick={() => {
              sfx.click();
              setGame('penalty');
            }}
            className={`min-h-[42px] rounded-xl text-xs font-bold cursor-pointer ${
              game === 'penalty' ? 'bg-[#14532D] text-[#FEF08A]' : 'bg-white text-[#1E3A5F]'
            }`}
          >
            ⚽ {bn ? 'পেনাল্টি কিক' : 'Penalty Shoot'}
          </button>
        </div>

        <div className="p-5 space-y-4">
          {game === 'cricket' ? (
            <>
              <div className="grid grid-cols-2 gap-2.5 text-center">
                <div className="rounded-xl bg-white border border-[#1C242B]/10 py-2.5">
                  <div className="text-[11px] text-[#5C6672]">{bn ? 'মোট রান' : 'Runs'}</div>
                  <div className="text-2xl font-bold text-[#14532D] tabular-nums">{runs}</div>
                </div>
                <div className="rounded-xl bg-white border border-[#1C242B]/10 py-2.5">
                  <div className="text-[11px] text-[#5C6672]">{bn ? 'বাকি বল' : 'Balls Left'}</div>
                  <div className="text-2xl font-bold text-[#92400E] tabular-nums">{ballsLeft}</div>
                </div>
              </div>

              {/* Timing Bar */}
              <div className="space-y-2">
                <div className="relative h-12 rounded-xl bg-[#1E293B] overflow-hidden border-2 border-[#C5902E]">
                  {/* Sweet zones */}
                  <div className="absolute inset-y-0 left-[18%] right-[18%] bg-[#3B82F6]/35" />
                  <div className="absolute inset-y-0 left-[30%] right-[30%] bg-[#22C55E]/55" />
                  <div className="absolute inset-y-0 left-[41%] right-[41%] bg-[#FACC15]" />
                  {/* Moving Bat Needle */}
                  <div
                    className="absolute inset-y-0 w-2 bg-white shadow-[0_0_12px_rgba(255,255,255,0.95)] -translate-x-1/2"
                    style={{ left: `${pos}%` }}
                  />
                </div>
                <p className="text-center text-xs font-bold text-[#14532D] min-h-[18px]">
                  {lastShot || (bn ? 'হলুদ মাঝখানে এলেই ব্যাট চালাও!' : 'Hit Swing inside the golden center!')}
                </p>
              </div>

              {cricketDone ? (
                <div className="text-center space-y-3 pt-1">
                  <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#ECFDF5] border border-[#059669]/45 px-4 py-2 text-sm font-bold text-[#065F46]">
                    <Award className="h-4 w-4" />
                    {bn ? `দারুণ খেলা! মোট ${runs} রান` : `Great match! ${runs} runs!`}
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={resetCricket}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-xl bg-[#14532D] text-xs font-bold text-[#FEF08A] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      {bn ? 'আবার খেলো' : 'Play Again'}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleSwing}
                  className="w-full min-h-[52px] rounded-xl bg-[#14532D] hover:bg-[#166534] active:scale-[0.99] text-base font-bold text-[#FEF08A] shadow cursor-pointer"
                >
                  🏏 {bn ? 'শট খেলো!' : 'SWING BAT!'}
                </button>
              )}
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2.5 text-center">
                <div className="rounded-xl bg-white border border-[#1C242B]/10 py-2.5">
                  <div className="text-[11px] text-[#5C6672]">{bn ? 'গোল' : 'Goals'}</div>
                  <div className="text-2xl font-bold text-[#14532D] tabular-nums">{goals}</div>
                </div>
                <div className="rounded-xl bg-white border border-[#1C242B]/10 py-2.5">
                  <div className="text-[11px] text-[#5C6672]">{bn ? 'বাকি শট' : 'Kicks Left'}</div>
                  <div className="text-2xl font-bold text-[#92400E] tabular-nums">{kicksLeft}</div>
                </div>
              </div>

              {/* Goalpost Preview */}
              <div className="rounded-xl bg-[#15803D] border-4 border-white p-4 text-center text-white space-y-2 shadow-inner">
                <div className="grid grid-cols-3 gap-2">
                  {(['left', 'center', 'right'] as const).map((s) => (
                    <div
                      key={s}
                      className={`h-16 rounded-lg border-2 border-dashed border-white/60 flex items-center justify-center text-2xl ${
                        lastKick?.keeper === s ? 'bg-black/25' : ''
                      }`}
                    >
                      {lastKick?.keeper === s ? '🧤' : lastKick?.side === s && lastKick.scored ? '⚽' : ''}
                    </div>
                  ))}
                </div>
                <p className="text-xs font-bold min-h-[18px]">
                  {lastKick
                    ? lastKick.scored
                      ? bn
                        ? 'গোওওল!! দারুণ কিক!'
                        : 'GOAL!! Awesome kick!'
                      : bn
                        ? 'গোলরক্ষক আটকে দিল!'
                        : 'Saved by the keeper!'
                    : bn
                      ? 'কোন কোণে শট মারবে বেছে নাও!'
                      : 'Choose which corner to shoot!'}
                </p>
              </div>

              {penaltyDone ? (
                <div className="text-center space-y-3">
                  <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#ECFDF5] border border-[#059669]/45 px-4 py-2 text-sm font-bold text-[#065F46]">
                    <Award className="h-4 w-4" />
                    {bn ? `ম্যাচ শেষ! মোট ${goals}/5 গোল` : `Done! ${goals}/5 Goals`}
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={resetPenalty}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-xl bg-[#14532D] text-xs font-bold text-[#FEF08A] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      {bn ? 'আবার খেলো' : 'Play Again'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'left', label: bn ? 'বাম কোণ' : 'Left' },
                      { id: 'center', label: bn ? 'মাঝখান' : 'Center' },
                      { id: 'right', label: bn ? 'ডান কোণ' : 'Right' },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => handlePenalty(btn.id)}
                      className="min-h-[48px] rounded-xl bg-[#14532D] hover:bg-[#166534] text-xs font-bold text-[#FEF08A] cursor-pointer"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
