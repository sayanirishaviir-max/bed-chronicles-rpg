import { ArrowRight, BookHeart, BookOpen, CheckCircle2, ClipboardCheck, Coffee, Compass, GraduationCap, Heart, X } from 'lucide-react';
import { GAME_ASSETS } from '../game/assets';
import { Language, PlayerSave } from '../game/types';

interface DayJourneyModalProps {
  save: PlayerSave;
  language: Language;
  classesPerSem: number;
  scenariosDoneCount: number;
  onWalkCourtyard: () => void;
  onStartScenario: () => void;
  onStartClass: () => void;
  onVisitCanteen: () => void;
  onOpenNcteMap: () => void;
  onOpenTeacherGames?: () => void;
  onOpenBonds?: () => void;
  onOpenMemoryAlbum?: () => void;
  onClose: () => void;
}

export function DayJourneyModal({
  save,
  language,
  classesPerSem,
  scenariosDoneCount,
  onWalkCourtyard,
  onStartScenario,
  onStartClass,
  onVisitCanteen,
  onOpenNcteMap,
  onOpenTeacherGames,
  onOpenBonds,
  onOpenMemoryAlbum,
  onClose,
}: DayJourneyModalProps) {
  const bn = language === 'bn';
  const roomsVisited = save.dailyGoals?.roomsVisited?.length || 1;
  const classesDone = save.classesDoneInSem || 0;
  const chaiHad = save.dailyGoals?.chaiHad || 0;

  const steps = [
    {
      time: bn ? 'সকাল ১০:০০' : '10:00 AM',
      title: bn ? 'ক্যাম্পাসে প্রবেশ ও শুভেচ্ছা' : 'Morning Courtyard Arrival',
      desc: bn
        ? 'প্রাঙ্গণে হাঁটো, সরস্বতী মূর্তি দেখো ও শিক্ষকদের সাথে কথা বলো।'
        : 'Walk the sunlit courtyard, see the statue & greet faculty.',
      done: roomsVisited >= 2,
      actionLabel: bn ? 'প্রাঙ্গণে যাও' : 'Go',
      onClick: onWalkCourtyard,
      icon: Compass,
    },
    {
      time: bn ? 'সকাল ১১:০০' : '11:00 AM',
      title: bn ? 'সিদ্ধান্ত-ভিত্তিক ক্লাসরুম চ্যালেঞ্জ' : 'Live Classroom Dilemmas',
      desc: bn
        ? 'বাস্তব ছাত্রদের সমস্যা সমাধান করো — তোমার উত্তরে ক্লাসের মেজাজ বদলাবে!'
        : 'Handle real student moments and watch class mood react!',
      done: scenariosDoneCount > 0,
      actionLabel: bn ? 'খেলা শুরু করো' : 'Play',
      onClick: onStartScenario,
      icon: Heart,
    },
    {
      time: bn ? 'দুপুর ১২:৩০' : '12:30 PM',
      title: bn ? `গল্পের ক্লাস ও কুইজ (${classesDone}/${classesPerSem})` : `Story Class & Quiz (${classesDone}/${classesPerSem})`,
      desc: bn
        ? '৪টি সহজ গল্পের কার্ডে B.Ed. বিষয় শিখে ছোট কুইজ দাও।'
        : 'Learn B.Ed. in 4 easy story cards followed by a quick quiz.',
      done: classesDone > 0,
      actionLabel: bn ? 'ক্লাসে ঢোকো' : 'Join Class',
      onClick: onStartClass,
      icon: BookOpen,
    },
    {
      time: bn ? 'দুপুর ২:০০' : '2:00 PM',
      title: bn ? 'ক্যান্টিনে চা ও বন্ধুদের আড্ডা' : 'Canteen Chai & Friends',
      desc: bn
        ? 'বন্দনা দিদির কাছে গরম চা খেয়ে শক্তি বাড়াও ও গ্রুপ কুইজ খেলো।'
        : 'Grab warm chai to recharge energy & play a group quiz.',
      done: chaiHad > 0,
      actionLabel: bn ? 'ক্যান্টিনে যাও' : 'Visit',
      onClick: onVisitCanteen,
      icon: Coffee,
    },
    {
      time: bn ? 'বিকেল ৪:০০' : '4:00 PM',
      title: bn ? 'NCTE কলেজ ভ্রমণ ও প্র্যাকটিকাম' : 'NCTE Campus & Practicum',
      desc: bn
        ? 'NCTE নিয়ম অনুযায়ী কোন রুম কোথায় ও কী কাজে লাগে ঘুরে দেখো।'
        : 'Explore every mandatory NCTE room and jump anywhere.',
      done: roomsVisited >= 4,
      actionLabel: bn ? 'ম্যাপ দেখো' : 'Open Map',
      onClick: onOpenNcteMap,
      icon: GraduationCap,
    },
  ];

  const completed = steps.filter((s) => s.done).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/78 p-3 sm:p-5 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#18222F] border border-[#C5902E]/60 shadow-2xl overflow-hidden">
        {/* Hero Illustrated Banner */}
        <div className="relative h-40 sm:h-48 w-full shrink-0 overflow-hidden bg-[#18222F]">
          <img
            src={GAME_ASSETS.courtyardScene}
            alt="Purba Medinipur B.Ed. College Courtyard"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111C28]/92 via-[#111C28]/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label={bn ? 'বন্ধ করো' : 'Close'}
            className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/65 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-3.5 inset-x-5 text-white">
            <p className="text-[11px] font-medium text-[#FDE68A]">
              {bn
                ? `আজকের অগ্রগতি: ${completed}/${steps.length} ধাপ সম্পন্ন`
                : `Today’s Progress: ${completed}/${steps.length} steps`}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold leading-tight">
              {bn ? 'এক দিনের B.Ed. কলেজ জীবন' : 'One Day at B.Ed. College'}
            </h2>
          </div>
        </div>

        {/* Clean 5-Step Daily Story List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-2.5">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={i}
                className={`flex items-center gap-3.5 rounded-xl border p-3.5 transition-colors ${
                  step.done
                    ? 'bg-[#F0FDF4] border-[#86EFAC]/70'
                    : 'bg-white border-[#1C242B]/10'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    step.done ? 'bg-[#DCFCE7] text-[#059669]' : 'bg-[#F4EFE4] text-[#1E3A5F]'
                  }`}
                >
                  {step.done ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold text-[#7A5B1F] tabular-nums">
                    {step.time}
                  </div>
                  <h3 className="text-sm font-bold text-[#142030] truncate">{step.title}</h3>
                  <p className="text-xs text-[#5C6672] leading-snug">{step.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    step.onClick();
                  }}
                  className="shrink-0 inline-flex items-center gap-1 min-h-[38px] px-3 rounded-lg bg-[#142030] hover:bg-[#1E3A5F] text-[11px] font-bold text-[#FDE68A] cursor-pointer whitespace-nowrap"
                >
                  {step.actionLabel}
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            );
          })}

          {(onOpenTeacherGames || onOpenBonds || onOpenMemoryAlbum) && (
            <div className="pt-2 border-t border-[#1C242B]/10 grid grid-cols-3 gap-2">
              {onOpenTeacherGames && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTeacherGames();
                  }}
                  className="flex flex-col items-center justify-center gap-1 min-h-[54px] rounded-xl bg-white hover:bg-[#EFE9DC] border border-[#C5902E]/45 px-2 py-2 text-[11px] font-bold text-[#142030] cursor-pointer"
                >
                  <ClipboardCheck className="h-4 w-4 text-[#0F766E]" />
                  <span className="truncate max-w-full">{bn ? 'মিনি-গেম' : 'Mini-Games'}</span>
                </button>
              )}
              {onOpenBonds && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBonds();
                  }}
                  className="flex flex-col items-center justify-center gap-1 min-h-[54px] rounded-xl bg-white hover:bg-[#EFE9DC] border border-[#C5902E]/45 px-2 py-2 text-[11px] font-bold text-[#142030] cursor-pointer"
                >
                  <Heart className="h-4 w-4 text-[#E11D48]" />
                  <span className="truncate max-w-full">{bn ? 'সম্পর্ক' : 'Bonds'}</span>
                </button>
              )}
              {onOpenMemoryAlbum && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenMemoryAlbum();
                  }}
                  className="flex flex-col items-center justify-center gap-1 min-h-[54px] rounded-xl bg-white hover:bg-[#EFE9DC] border border-[#C5902E]/45 px-2 py-2 text-[11px] font-bold text-[#142030] cursor-pointer"
                >
                  <BookHeart className="h-4 w-4 text-[#B45309]" />
                  <span className="truncate max-w-full">{bn ? 'স্মৃতির অ্যালবাম' : 'Memories'}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
