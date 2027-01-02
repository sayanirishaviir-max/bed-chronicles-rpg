import {
  Award,
  BedDouble,
  BookHeart,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  ClipboardList,
  CloudRain,
  Compass,
  FileSpreadsheet,
  FileText,
  Flower2,
  Gift,
  GraduationCap,
  Heart,
  HeartHandshake,
  IdCard,
  Lamp,
  Layers,
  Map as MapIcon,
  Megaphone,
  Mic,
  Music,
  PenTool,
  Printer,
  School,
  ScrollText,
  Settings,
  Sparkles,
  Sun,
  Trophy,
  Users,
  Wind,
  X,
} from 'lucide-react';
import { Language, PlayerSave } from '../game/types';
import { PWAInstallButton } from './PWAInstallBanner';

interface CampusMenuDrawerProps {
  open: boolean;
  onClose: () => void;
  save: PlayerSave;
  language: Language;
  onlineCount: number;
  hasActiveCrisis: boolean;
  classesPerSem: number;
  onOpenMap: () => void;
  onOpenNotebook: () => void;
  onOpenSyllabus: () => void;
  onOpenStudyLab: () => void;
  onOpenGovtSchool: () => void;
  onOpenViva: () => void;
  onOpenStoryHub: (tab: 'story' | 'events' | 'lucky') => void;
  onOpenCulturalFest: () => void;
  onOpenPTM: () => void;
  onOpenPracticum: () => void;
  onOpenYoga: () => void;
  onOpenHostel: () => void;
  onOpenVillage: () => void;
  onOpenOutreach: () => void;
  onOpenOnlineHub: (tab: 'chat' | 'crisis') => void;
  onOpenLeaderboard: () => void;
  onToggleWeather: () => void;
  onOpenSheets: () => void;
  onOpenSettings: () => void;
  onOpenProfile: () => void;
  onStartClassNow: () => void;
  onToggleLanguage: () => void;
  onOpenDayJourney: () => void;
  onOpenScenario: () => void;
  onOpenTeacherGames: () => void;
  onOpenBonds: () => void;
  onOpenMemoryAlbum: () => void;
  onOpenIdCard: () => void;
  onOpenBlackboard: () => void;
  onOpenNoticeBoard: () => void;
  onOpenConvocation: () => void;
  onOpenSports: () => void;
  onOpenAlpana: () => void;
  onOpenPaperSetter: () => void;
  onOpenReportCard: () => void;
  onOpenHostelDecor: () => void;
  onToggleAmbientMusic: () => void;
  onOpenQuickGuide: () => void;
}

interface MenuItemProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  onClick: () => void;
  badge?: string;
  highlight?: boolean;
}

function MenuItem({ icon: Icon, title, subtitle, onClick, badge, highlight }: MenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex w-full items-center gap-3.5 rounded-xl px-3.5 py-3 text-left transition-colors cursor-pointer min-h-[52px] border ${
        highlight
          ? 'bg-[#FFFBEB] border-[#D9A441]/55 hover:bg-[#FEF3C7]'
          : 'bg-white border-[#1C242B]/8 hover:bg-[#F3EFE6] hover:border-[#C5902E]/45'
      }`}
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
          highlight
            ? 'bg-[#D9A441]/20 border-[#D9A441]/45 text-[#92400E]'
            : 'bg-[#F5F1E8] border-[#1C242B]/8 text-[#1E3A5F]'
        }`}
      >
        <Icon className="h-[18px] w-[18px]" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-semibold text-[#18222F] truncate">{title}</span>
          {badge && (
            <span className="text-[11px] font-semibold text-[#92400E] tabular-nums shrink-0">
              {badge}
            </span>
          )}
        </div>
        <p className="text-[11px] text-[#5C6672] truncate">{subtitle}</p>
      </div>
    </button>
  );
}

export function CampusMenuDrawer({
  open,
  onClose,
  save,
  language,
  onlineCount,
  hasActiveCrisis,
  classesPerSem,
  onOpenMap,
  onOpenNotebook,
  onOpenSyllabus,
  onOpenStudyLab,
  onOpenGovtSchool,
  onOpenViva,
  onOpenStoryHub,
  onOpenCulturalFest,
  onOpenPTM,
  onOpenPracticum,
  onOpenYoga,
  onOpenHostel,
  onOpenVillage,
  onOpenOutreach,
  onOpenOnlineHub,
  onOpenLeaderboard,
  onToggleWeather,
  onOpenSheets,
  onOpenSettings,
  onOpenProfile,
  onStartClassNow,
  onToggleLanguage,
  onOpenDayJourney,
  onOpenScenario,
  onOpenTeacherGames,
  onOpenBonds,
  onOpenMemoryAlbum,
  onOpenIdCard,
  onOpenBlackboard,
  onOpenNoticeBoard,
  onOpenConvocation,
  onOpenSports,
  onOpenAlpana,
  onOpenPaperSetter,
  onOpenReportCard,
  onOpenHostelDecor,
  onToggleAmbientMusic,
  onOpenQuickGuide,
}: CampusMenuDrawerProps) {
  if (!open) return null;

  const bn = language === 'bn';
  const curSem = save.currentSemester || 1;
  const classesDone = save.classesDoneInSem || 0;
  const roomsVisited = save.dailyGoals?.roomsVisited?.length || 1;
  const questionsRight = save.dailyGoals?.questionsRight || 0;
  const isMonsoon = (save.weatherSeason || 'sunny') === 'monsoon';

  const run = (fn: () => void) => {
    onClose();
    fn();
  };

  const goals = [
    {
      done: classesDone > 0,
      label: bn ? `১টা ক্লাস করো (${classesDone}/${classesPerSem})` : `Attend 1 class (${classesDone}/${classesPerSem})`,
      action: onStartClassNow,
    },
    {
      done: roomsVisited >= 3,
      label: bn ? `৩টি রুম ঘুরে দেখো (${Math.min(roomsVisited, 3)}/3)` : `Visit 3 rooms (${Math.min(roomsVisited, 3)}/3)`,
      action: onOpenMap,
    },
    {
      done: questionsRight >= 1,
      label: bn ? '১টি সঠিক উত্তর দাও' : 'Answer 1 question right',
      action: onOpenStudyLab,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-[#0B121C]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'ক্যাম্পাস মেনু' : 'Campus Menu'}
    >
      {/* Click outside to close */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="flex-1 cursor-default"
      />

      {/* Slide-over Heritage Handbook Drawer */}
      <aside className="relative flex h-full w-full max-w-[380px] flex-col bg-[#FAF7F0] text-[#18222F] shadow-2xl border-l border-[#C5902E]/40">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#1C242B]/10 px-5 py-4 bg-[#F4EFE4]">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold tracking-tight text-[#142030]">
              {bn ? 'ক্যাম্পাস মেনু' : 'Campus Menu'}
            </h2>
            <p className="text-xs text-[#5C6672] tabular-nums truncate">
              {save.playerName} · {bn ? `সেম ${curSem}` : `Sem ${curSem}`} · {save.xp} XP
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="min-h-[38px] rounded-lg border border-[#1C242B]/15 bg-white px-2.5 text-xs font-semibold text-[#1E3A5F] hover:bg-[#EFE9DC] cursor-pointer"
            >
              {bn ? 'EN' : 'বাংলা'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={bn ? 'বন্ধ করো' : 'Close'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1C242B]/15 bg-white text-[#18222F] hover:bg-[#EFE9DC] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Today's 3 Simple Goals */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold tracking-wide text-[#5C6672]">
                {bn ? 'আজকের ৩টি সহজ কাজ' : '3 Simple Goals Today'}
              </h3>
              <button
                type="button"
                onClick={() => run(onOpenIdCard)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A5F] hover:underline cursor-pointer"
              >
                <IdCard className="h-3.5 w-3.5 text-[#B45309]" />
                {bn ? 'আইডি কার্ড' : 'ID Card'}
              </button>
              <button
                type="button"
                onClick={() => run(onOpenProfile)}
                className="text-xs font-semibold text-[#1E3A5F] hover:underline cursor-pointer"
              >
                {bn ? 'প্রোফাইল' : 'Profile'}
              </button>
            </div>
            <div className="divide-y divide-[#1C242B]/8 rounded-xl border border-[#1C242B]/10 bg-white overflow-hidden">
              {goals.map((g, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => run(g.action)}
                  className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left text-[13px] hover:bg-[#FAF7F0] transition-colors cursor-pointer min-h-[44px]"
                >
                  {g.done ? (
                    <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-[#059669]" />
                  ) : (
                    <Circle className="h-[18px] w-[18px] shrink-0 text-[#94A3B8]" />
                  )}
                  <span className={g.done ? 'text-[#5C6672] line-through' : 'font-medium text-[#18222F]'}>
                    {g.label}
                  </span>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => run(onOpenDayJourney)}
                className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-[#142030] hover:bg-[#1E3A5F] px-3 text-xs font-bold text-[#FDE68A] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                {bn ? 'আজকের দিন' : 'Today’s Day'}
              </button>
              <button
                type="button"
                onClick={() => run(onOpenScenario)}
                className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-[#0F766E] hover:bg-[#115E59] px-3 text-xs font-bold text-white cursor-pointer"
              >
                <HeartHandshake className="h-3.5 w-3.5 shrink-0" />
                {bn ? 'ক্লাসরুম খেলা' : 'Class Game'}
              </button>
              <button
                type="button"
                onClick={() => run(() => onOpenStoryHub('story'))}
                className="flex items-center justify-center gap-1.5 min-h-[40px] rounded-xl bg-white hover:bg-[#EFE9DC] border border-[#1C242B]/14 px-3 text-xs font-semibold text-[#18222F] cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#1E3A5F] shrink-0" />
                {bn ? 'গল্পের অধ্যায়' : 'Story Mode'}
              </button>
              <button
                type="button"
                onClick={() => run(onOpenMap)}
                className="flex items-center justify-center gap-1.5 min-h-[40px] rounded-xl bg-white hover:bg-[#EFE9DC] border border-[#C5902E]/60 px-3 text-xs font-semibold text-[#18222F] cursor-pointer"
              >
                <MapIcon className="h-3.5 w-3.5 text-[#92400E] shrink-0" />
                {bn ? 'NCTE ম্যাপ' : 'NCTE Map'}
              </button>
            </div>
          </section>

          {/* Section 1: Study & B.Ed. */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-bold tracking-wide text-[#5C6672]">
              {bn ? 'পড়াশোনা ও B.Ed.' : 'Study & B.Ed.'}
            </h3>
            <div className="space-y-2">
              <MenuItem
                icon={BookOpen}
                title={bn ? 'নোটবুক ও সহজ নোটস' : 'Study Notebook'}
                subtitle={bn ? 'অধ্যায়ভিত্তিক B.Ed. নোট ও সারাংশ' : 'Unit-wise B.Ed. notes & summaries'}
                onClick={() => run(onOpenNotebook)}
              />
              <MenuItem
                icon={ScrollText}
                title={bn ? 'সিলেবাস, শিক্ষক ও মার্কশিট' : 'Syllabus & Marksheet'}
                subtitle={bn ? `সেম ${curSem}-এর সব বিষয় ও ফলাফল` : `Sem ${curSem} papers, faculty & grades`}
                onClick={() => run(onOpenSyllabus)}
              />
              <MenuItem
                icon={ClipboardCheck}
                title={bn ? 'শিক্ষক মিনি-গেম (খাতা দেখা ও 5E)' : 'Teacher Mini-Games'}
                subtitle={bn ? 'খাতা দেখা, 5E পাঠ পরিকল্পনা ও মাইক্রো-টিচিং' : 'Copy check, 5E ordering & micro-teaching'}
                onClick={() => run(onOpenTeacherGames)}
                highlight
              />
              <MenuItem
                icon={PenTool}
                title={bn ? 'ব্ল্যাকবোর্ড চক ও ড্রয়িং গেম' : 'Chalkboard Studio'}
                subtitle={bn ? 'চক ও ডাস্টার দিয়ে পাঠ এঁকে শেখাও' : 'Sketch & teach with chalk & eraser'}
                onClick={() => run(onOpenBlackboard)}
                highlight
              />
              <MenuItem
                icon={Megaphone}
                title={bn ? 'কলেজ নোটিশ বোর্ড' : 'Notice Board'}
                subtitle={bn ? 'দৈনিক রুটিন, ঘোষণা ও বোনাস' : 'Daily timetable & bonus XP'}
                onClick={() => run(onOpenNoticeBoard)}
              />
              <MenuItem
                icon={GraduationCap}
                title={bn ? 'সমাবর্তন মঞ্চ (Convocation)' : 'Convocation Stage'}
                subtitle={bn ? 'ডিগ্রি সনদ ও প্রিন্সিপালের আশীর্বাদ' : 'Degree honors & stage ceremony'}
                onClick={() => run(onOpenConvocation)}
              />
              <MenuItem
                icon={FileText}
                title={bn ? 'প্রশ্নপত্র তৈরি (Paper Setter)' : 'Mini Paper Setter'}
                subtitle={bn ? 'ব্লুমস ট্যাক্সোনমিতে প্রশ্ন সাজাও ও ফিডব্যাক পাও' : 'Design Bloom’s quiz & get feedback'}
                onClick={() => run(onOpenPaperSetter)}
                highlight
              />
              <MenuItem
                icon={Printer}
                title={bn ? 'রিপোর্ট কার্ড ও মার্কশিট' : 'Report Card & Marksheet'}
                subtitle={bn ? '৪ সেমিস্টারের প্রিন্টযোগ্য ফলাফল ও PDF' : 'Printable 4-semester marksheet'}
                onClick={() => run(onOpenReportCard)}
              />
              <MenuItem
                icon={Layers}
                title={bn ? 'স্টাডি ল্যাব ও ফ্ল্যাশকার্ড' : 'Study Lab & Flashcards'}
                subtitle={bn ? 'মজার কুইজ ও কার্ড উল্টে শিখো' : 'Quick quizzes & flip flashcards'}
                onClick={() => run(onOpenStudyLab)}
              />
              <MenuItem
                icon={School}
                title={bn ? 'সরকারি স্কুল ইন্টার্নশিপ' : 'Govt. School Internship'}
                subtitle={bn ? 'পাঠদান অনুশীলন ও বাস্তব অভিজ্ঞতা' : 'Teaching practice in real schools'}
                onClick={() => run(onOpenGovtSchool)}
                highlight={curSem === 3}
              />
              <MenuItem
                icon={Mic}
                title={bn ? 'এক্সটার্নাল ভাইভা ও ডায়েরি' : 'External Viva & Diary'}
                subtitle={bn ? 'পরীক্ষার হলে ভাইভা প্র্যাকটিস' : 'Practice Viva questions & diary'}
                onClick={() => run(onOpenViva)}
              />
              <MenuItem
                icon={MapIcon}
                title={bn ? 'ক্যাম্পাস ম্যাপ ও রুম জাম্প' : 'Campus Map & Rooms'}
                subtitle={bn ? 'এক ট্যাপে যেকোনো রুমে যাও' : 'Jump to any floor or room'}
                onClick={() => run(onOpenMap)}
              />
            </div>
          </section>

          {/* Section 2: Campus Life */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-bold tracking-wide text-[#5C6672]">
              {bn ? 'ক্যাম্পাস জীবন' : 'Campus Life'}
            </h3>
            <div className="space-y-2">
              <MenuItem
                icon={BookHeart}
                title={bn ? 'স্মৃতির অ্যালবাম ও উৎসব' : 'Memory Album & Decor'}
                subtitle={bn ? 'রঙিন পোস্টকার্ড, স্মৃতিকথা ও প্রাঙ্গণ সাজ' : 'Postcards, notes & courtyard festival decor'}
                badge={
                  save.claimedMemoryIds?.length
                    ? `${save.claimedMemoryIds.length}/6`
                    : undefined
                }
                onClick={() => run(onOpenMemoryAlbum)}
                highlight
              />
              <MenuItem
                icon={Sparkles}
                title={bn ? 'স্টোরি মোড (গল্পের অধ্যায়)' : 'Story Mode Chapters'}
                subtitle={bn ? 'খেলে খেলে B.Ed. জীবনের গল্প' : 'Interactive B.Ed. story episodes'}
                onClick={() => run(() => onOpenStoryHub('story'))}
              />
              <MenuItem
                icon={Gift}
                title={bn ? 'লাকি বক্স ও ইভেন্ট' : 'Lucky Box & Events'}
                subtitle={bn ? 'প্রতিদিনের পুরস্কার ও ক্যাম্পাস উৎসব' : 'Daily rewards & college events'}
                onClick={() => run(() => onOpenStoryHub('lucky'))}
              />
              <MenuItem
                icon={Flower2}
                title={bn ? 'পুজো ও সাংস্কৃতিক উৎসব' : 'Puja & Cultural Fest'}
                subtitle={bn ? 'সরস্বতী পুজো ও নবীনবরণ' : 'College festivals & celebrations'}
                onClick={() => run(onOpenCulturalFest)}
              />
              <MenuItem
                icon={Users}
                title={bn ? 'অভিভাবক সভা (PTM)' : 'PTM Roleplay'}
                subtitle={bn ? 'শিক্ষক হিসেবে অভিভাবকদের সাথে কথা' : 'Practice parent-teacher talks'}
                onClick={() => run(onOpenPTM)}
              />
              <MenuItem
                icon={ClipboardList}
                title={bn ? 'EPC ও প্র্যাকটিকাম' : 'EPC & Practicum'}
                subtitle={bn ? 'রিসার্চ, রিপোর্ট ও অ্যাসাইনমেন্ট' : 'Research, reports & lab tasks'}
                onClick={() => run(onOpenPracticum)}
              />
              <MenuItem
                icon={Wind}
                title={bn ? 'যোগা ও বিশ্রাম বিরতি' : 'Yoga & Wellness'}
                subtitle={bn ? 'মন শান্ত করো ও শক্তি বাড়াও' : 'Relax and restore energy'}
                onClick={() => run(onOpenYoga)}
              />
              <MenuItem
                icon={BedDouble}
                title={bn ? 'হোস্টেল রুম ও ডায়েরি' : 'My Hostel Room'}
                subtitle={bn ? 'ঘুমিয়ে শক্তি বাড়াও ও নোট লেখো' : 'Sleep, rest & personal diary'}
                onClick={() => run(onOpenHostel)}
              />
              <MenuItem
                icon={Lamp}
                title={bn ? 'হস্টেল সাজানো ও পোশাক' : 'Hostel Decor & Outfits'}
                subtitle={bn ? 'ল্যাম্প, গাছ, পোস্টার ও উৎসবের পোশাক বদলাও' : 'Decorate room & change casual outfit'}
                onClick={() => run(onOpenHostelDecor)}
                highlight
              />
              <MenuItem
                icon={Trophy}
                title={bn ? 'খেলার মাঠ: ক্রিকেট ও পেনাল্টি' : 'Sports Mini-Games'}
                subtitle={bn ? 'ছক্কা ক্রিকেট ও ফুটবল পেনাল্টি শ্যুটআউট' : 'Cricket timing & penalty shootouts'}
                onClick={() => run(onOpenSports)}
                highlight
              />
              <MenuItem
                icon={Flower2}
                title={bn ? 'আলপনা আঁকা ও পুষ্পাঞ্জলি' : 'Alpana & Saraswati Puja'}
                subtitle={bn ? '৮-ভাঁজের সুন্দর আলপনা এঁকে অঞ্জলি দাও' : '8-fold symmetrical mandala & offering'}
                onClick={() => run(onOpenAlpana)}
                highlight
              />
              <MenuItem
                icon={HeartHandshake}
                title={bn ? 'গ্রাম সচেতনতা (আউটরিচ)' : 'Village Outreach'}
                subtitle={bn ? 'মণিরামপুর ও আশপাশের ৫টি গ্রামে সেবা' : 'Community service in nearby villages'}
                onClick={() => run(onOpenVillage)}
              />
            </div>
          </section>

          {/* Section 3: Friends & Online */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-bold tracking-wide text-[#5C6672]">
              {bn ? 'বন্ধু ও অনলাইন' : 'Friends & Online'}
            </h3>
            <div className="space-y-2">
              <MenuItem
                icon={Heart}
                title={bn ? 'ক্যাম্পাস সম্পর্ক ও বন্ধুত্ব' : 'Campus Bonds'}
                subtitle={bn ? 'শিক্ষক ও বন্ধুদের সাথে আস্থার মিটার' : 'Track bonds with faculty & peers'}
                badge={
                  Object.values(save.npcBonds || {}).filter((v) => v >= 45).length > 0
                    ? `${Object.values(save.npcBonds || {}).filter((v) => v >= 45).length} ★`
                    : undefined
                }
                onClick={() => run(onOpenBonds)}
              />
              <MenuItem
                icon={Users}
                title={bn ? 'অনলাইন চ্যাট ও ভয়েস' : 'Online Campus Hub'}
                subtitle={bn ? 'সহপাঠীদের সাথে কথা ও দলগত কাজ' : 'Live chat, co-create & voice mic'}
                badge={onlineCount > 0 ? `${onlineCount} online` : undefined}
                onClick={() => run(() => onOpenOnlineHub(hasActiveCrisis ? 'crisis' : 'chat'))}
                highlight={hasActiveCrisis}
              />
              <MenuItem
                icon={Trophy}
                title={bn ? 'লিডারবোর্ড ও র‍্যাঙ্ক' : 'Leaderboard & Rank'}
                subtitle={bn ? 'সেরা শিক্ষার্থীদের তালিকা' : 'See top classmates & scores'}
                onClick={() => run(onOpenLeaderboard)}
              />
              <MenuItem
                icon={Award}
                title={bn ? 'আউটরিচ ও অর্জন' : 'Outreach & Badges'}
                subtitle={bn ? 'সমাজসেবা ও বিশেষ পুরস্কার' : 'Service milestones & honors'}
                onClick={() => run(onOpenOutreach)}
              />
            </div>
          </section>

          {/* Section 4: Tools & Settings */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-bold tracking-wide text-[#5C6672]">
              {bn ? 'টুলস ও সেটিংস' : 'Tools & Settings'}
            </h3>
            <div className="space-y-2">
              <MenuItem
                icon={isMonsoon ? CloudRain : Sun}
                title={bn ? `আবহাওয়া: ${isMonsoon ? 'বর্ষাকাল' : 'রোদেলা'}` : `Weather: ${isMonsoon ? 'Monsoon' : 'Sunny'}`}
                subtitle={bn ? 'ট্যাপ করে ঋতু বদলাও' : 'Tap to switch season'}
                onClick={() => run(onToggleWeather)}
              />
              <MenuItem
                icon={Music}
                title={
                  bn
                    ? `শান্ত বাঁশির সুর: ${save.ambientMusicOn ? 'চালু' : 'বন্ধ'}`
                    : `Calm Flute Music: ${save.ambientMusicOn ? 'ON' : 'OFF'}`
                }
                subtitle={bn ? 'ঐচ্ছিক মৃদু রাগ দেশ আবহসঙ্গীত' : 'Optional soft Raag Desh flute'}
                onClick={() => run(onToggleAmbientMusic)}
              />
              <MenuItem
                icon={Compass}
                title={bn ? 'দ্রুত নির্দেশিকা (৩ ধাপ)' : 'Quick Start Guide'}
                subtitle={bn ? 'নতুনদের জন্য খেলার সহজ ৩টি নিয়ম' : '3 easy tips to explore campus'}
                onClick={() => run(onOpenQuickGuide)}
              />
              <MenuItem
                icon={FileSpreadsheet}
                title={bn ? 'গুগল শিটস এক্সপোর্ট' : 'Export to Google Sheets'}
                subtitle={bn ? 'নিজের অগ্রগতি সংরক্ষণ করো' : 'Save your progress sheet'}
                onClick={() => run(onOpenSheets)}
              />
              <MenuItem
                icon={Settings}
                title={bn ? 'সেটিংস, কন্ট্রোল ও লগআউট' : 'Settings & Controls'}
                subtitle={bn ? 'জয়স্টিক, ছবি, সাউন্ড ও অ্যাকাউন্ট' : 'Controls, photo, sound & logout'}
                onClick={() => run(onOpenSettings)}
              />
              <div className="pt-1">
                <PWAInstallButton />
              </div>
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
