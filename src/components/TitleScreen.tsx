import { Play, RotateCcw, Globe, ShieldCheck } from 'lucide-react';
import { GAME_ASSETS } from '../game/assets';
import { Language, PlayerSave } from '../game/types';

interface TitleScreenProps {
  language: Language;
  onToggleLanguage: () => void;
  existingSave: PlayerSave | null;
  onContinue: () => void;
  onNewGame: () => void;
  onOpenAdmin?: () => void;
  collegeName?: string;
  collegeLogoUrl?: string;
}

export function TitleScreen({
  language,
  onToggleLanguage,
  existingSave,
  onContinue,
  onNewGame,
  onOpenAdmin,
  collegeName,
  collegeLogoUrl,
}: TitleScreenProps) {
  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#141C24] text-[#FAF7F0]">
      {/* Heritage Courtyard Key Art */}
      <img
        src={GAME_ASSETS.titleHero}
        alt="Heritage B.Ed. teacher training college courtyard"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center scale-[1.02]"
      />

      {/* Measured contrast scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D141C]/95 via-[#0D141C]/55 to-[#0D141C]/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D141C]/80 via-[#0D141C]/25 to-transparent" />

      {/* Top bar: Brand + Portal Switch & Language */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-4 sm:px-8 sm:pt-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={collegeLogoUrl || GAME_ASSETS.badgeSeal}
            alt="College seal"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-full object-cover border border-[#D9A441]/60 bg-white shrink-0"
          />
          <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-[#FEF3C7] truncate">
            {collegeName || 'B.Ed. Chronicles'}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg bg-[#14202E]/85 border border-[#D9A441]/50 text-xs sm:text-sm font-semibold text-[#FDE68A] hover:bg-[#1E3145] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#D9A441]" />
              <span className="hidden sm:inline">
                {language === 'bn' ? 'অ্যাডমিন পোর্টাল' : 'Admin Portal'}
              </span>
              <span className="sm:hidden">Admin</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg bg-[#14202E]/85 border border-[#FAF7F0]/20 text-xs sm:text-sm font-semibold text-[#FEF3C7] hover:bg-[#1E3145] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-4 h-4 text-[#D9A441]" />
            {language === 'bn' ? 'EN' : 'বাং'}
          </button>
        </div>
      </div>

      {/* Main focal title block anchored lower-left for cinematic depth */}
      <div className="relative z-10 flex h-[calc(100dvh-76px)] flex-col justify-end px-5 pb-8 sm:px-10 sm:pb-14 lg:px-16 max-w-4xl">
        <p className="text-xs sm:text-sm font-medium text-[#FDE68A] tracking-wide mb-2">
          {language === 'bn'
            ? 'বি.এড. কোর্স · সেমিস্টার ১ থেকে ৪ · স্টোরি মোড'
            : 'Four Semesters · Story Mode Campus RPG'}
        </p>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-bold leading-[1.08] tracking-tight text-[#FAF7F0] text-balance">
          {language === 'bn' ? 'B.Ed. Chronicles' : 'B.Ed. Chronicles'}
        </h1>

        <p className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#E2E8F0]">
          {language === 'bn'
            ? 'একটি বাস্তবসম্মত শিক্ষক প্রশিক্ষণ কলেজে হেঁটে প্রতিটি কক্ষে যাও, অধ্যাপকদের সাথে কথা বলো, মাইক্রো-টিচিং ও কুইজ খেলে সম্পূর্ণ বি.এড. কোর্স শেষ করো।'
            : 'Step into a sunlit heritage teacher-training college. Walk across eleven rooms, learn from faculty, master mini-games, and complete all four B.Ed. semesters.'}
        </p>

        <p className="mt-3 text-xs text-[#CBD5E1]/90 tabular-nums">
          {language === 'bn'
            ? '১১টি রুম · ১৬টি অধ্যায় · ৫২টি প্রশ্ন · মোবাইল কন্ট্রোল · Google Sheets রেজাল্ট'
            : '11 Campus Rooms · 16 Story Chapters · 52 Questions · Mobile Touch · Google Sheets Export'}
        </p>

        <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
          {existingSave ? (
            <>
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-xl bg-[#D9A441] text-[#141C24] text-sm sm:text-base font-bold hover:bg-[#E8B857] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                {language === 'bn'
                  ? `চালিয়ে যাও (${existingSave.rollNumber})`
                  : `Continue (${existingSave.rollNumber})`}
              </button>
              <button
                type="button"
                onClick={onNewGame}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#182635]/85 border border-[#FAF7F0]/25 text-[#FAF7F0] text-sm font-semibold hover:bg-[#233548] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                {language === 'bn' ? 'নতুন যাত্রা' : 'New Journey'}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onNewGame}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3 rounded-xl bg-[#D9A441] text-[#141C24] text-sm sm:text-base font-bold hover:bg-[#E8B857] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" />
              {language === 'bn' ? 'খেলা শুরু করো' : 'Start Story'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
