import { Bell, CalendarDays, CheckCircle2, ClipboardList, Gift, Megaphone, X } from 'lucide-react';
import { formatGameClock, getDayPhaseLabel } from '../game/dayCycle';
import { sfx } from '../game/audio';
import { Language, PlayerSave } from '../game/types';

interface NoticeBoardModalProps {
  save: PlayerSave;
  language: Language;
  clockMin: number;
  dailyClaimed: boolean;
  onClaimDailyNotice: () => void;
  onOpenTeacherGames: () => void;
  onOpenConvocation: () => void;
  onClose: () => void;
}

export function NoticeBoardModal({
  save,
  language,
  clockMin,
  dailyClaimed,
  onClaimDailyNotice,
  onOpenTeacherGames,
  onOpenConvocation,
  onClose,
}: NoticeBoardModalProps) {
  const bn = language === 'bn';
  const phase = getDayPhaseLabel(clockMin);
  const curSem = save.currentSemester || 1;
  const passedCount = save.semExamsPassed?.length || 0;

  const schedule = [
    { time: '06:30 AM', textBn: 'হস্টেলের সকালের ঘণ্টা ও ঘুম থেকে ওঠা', textEn: 'Hostel wake-up bell & routine' },
    { time: '10:00 AM', textBn: 'কলেজ গেট খোলা · ড্রেস ও আইডি চেক', textEn: 'Gate open · Dress & ID check' },
    { time: '10:40 AM', textBn: 'অ্যাসেম্বলি হলে সকালের প্রার্থনা', textEn: 'Morning prayer at Assembly Hall' },
    { time: '11:00 AM', textBn: 'নিয়মিত ক্লাস ও প্র্যাকটিকাম শুরু', textEn: 'Classes & campus activities begin' },
    { time: '04:30 PM', textBn: 'ছুটির ঘণ্টা · সবাই বাড়ি ও হস্টেলে ফিরবে', textEn: 'Dismissal bell · Return to hostel' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/80 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'কলেজ নোটিশ বোর্ড' : 'College Notice Board'}
    >
      <div className="w-full max-w-xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#142030] border-[5px] border-[#78350F] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 bg-[#142030] px-5 py-4 text-white border-b-2 border-[#D9A441]">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-[#FDE68A] flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-[#FDE68A]" />
              {bn ? 'কলেজ নোটিশ বোর্ড' : 'Official Notice Board'}
            </h2>
            <p className="text-xs text-[#CBD5E1] truncate tabular-nums">
              {formatGameClock(clockMin)} · {bn ? phase.bn : phase.en}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bn ? 'বন্ধ করো' : 'Close'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Corkboard Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#E6D5B8]">
          {/* Daily Attendance Bonus Notice */}
          <div className="rounded-xl bg-[#FFFDF7] border border-[#C5902E]/60 p-4 shadow-sm space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#92400E]">
                <Gift className="h-4 w-4" />
                {bn ? 'আজকের বিশেষ ঘোষণা ও বোনাস' : 'Today’s Attendance Bonus'}
              </span>
              <span className="text-[11px] font-bold text-[#0F766E]">
                {bn ? `সেম ${curSem}` : `Sem ${curSem}`}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#334155]">
              {bn
                ? 'নোটিশ বোর্ড প্রতিদিন পড়ে নিয়ম জেনে নিলে +25 XP ও বাড়তি আত্মবিশ্বাস পাবে!'
                : 'Read the campus notice board daily for +25 XP & bonus confidence!'}
            </p>
            <button
              type="button"
              disabled={dailyClaimed}
              onClick={() => {
                sfx.correct();
                onClaimDailyNotice();
              }}
              className={`w-full min-h-[42px] rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-default ${
                dailyClaimed
                  ? 'bg-[#ECFDF5] border border-[#059669]/40 text-[#065F46]'
                  : 'bg-[#142030] hover:bg-[#1E3A5F] text-[#FDE68A]'
              }`}
            >
              {dailyClaimed ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  {bn ? 'আজকের বোনাস নেওয়া হয়েছে ✓' : 'Claimed Today ✓'}
                </>
              ) : bn ? (
                'আজকের নোটিশ বোনাস নাও (+25 XP)'
              ) : (
                'Claim Daily Bonus (+25 XP)'
              )}
            </button>
          </div>

          {/* Official Daily Bell Schedule */}
          <div className="rounded-xl bg-[#FFFDF7] border border-[#1C242B]/12 p-4 shadow-sm space-y-2.5">
            <h3 className="text-xs font-bold text-[#1E3A5F] flex items-center gap-1.5">
              <Bell className="h-3.5 w-3.5 text-[#B45309]" />
              {bn ? 'প্রতিদিনের কলেজ সময়সূচি' : 'Daily Bell Timetable'}
            </h3>
            <div className="divide-y divide-[#1C242B]/8 text-xs">
              {schedule.map((row) => (
                <div key={row.time} className="flex items-center justify-between gap-3 py-2">
                  <span className="font-mono font-bold text-[#92400E] shrink-0 tabular-nums">
                    {row.time}
                  </span>
                  <span className="text-[#1E293B] text-right">
                    {bn ? row.textBn : row.textEn}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Campus Announcements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenTeacherGames();
              }}
              className="rounded-xl bg-[#FFFDF7] hover:bg-white border border-[#0F766E]/40 p-3.5 text-left space-y-1 shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                <ClipboardList className="h-4 w-4" />
                {bn ? 'প্রশিক্ষণ চ্যালেঞ্জ' : 'Practice Challenge'}
              </div>
              <p className="text-[11px] text-[#475569]">
                {bn ? 'খাতা দেখা ও 5E সাজিয়ে XP বাড়াও' : 'Grade sheets & order 5E steps'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenConvocation();
              }}
              className="rounded-xl bg-[#FFFDF7] hover:bg-white border border-[#D9A441]/60 p-3.5 text-left space-y-1 shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#92400E]">
                <CalendarDays className="h-4 w-4" />
                {bn ? 'সমাবর্তন মঞ্চ (Convocation)' : 'Convocation Stage'}
              </div>
              <p className="text-[11px] text-[#475569] tabular-nums">
                {bn
                  ? `সেমিস্টার উত্তীর্ণ: ${passedCount}/4 · মঞ্চ দেখো!`
                  : `Semesters passed: ${passedCount}/4 · Preview stage!`}
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
