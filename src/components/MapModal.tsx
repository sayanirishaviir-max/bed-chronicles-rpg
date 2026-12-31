import { useState } from 'react';
import { X, Navigation, CheckCircle2, Radio, CloudRain, Sparkles } from 'lucide-react';
import { ROOMS, WORLD_HEIGHT, WORLD_WIDTH } from '../game/campusData';
import { Language, QuestDef, RoomDef } from '../game/types';

interface MapModalProps {
  language: Language;
  currentRoomId: string;
  playerX: number;
  playerY: number;
  activeQuest: QuestDef | null;
  completedRooms: Set<string>;
  bellPhase?: string;
  isMonsoon?: boolean;
  onJumpToRoom: (room: RoomDef) => void;
  onClose: () => void;
}

type NcteZone = 'ALL' | 'ADMIN' | 'ACADEMIC' | 'LABS' | 'OUTDOOR';

const ROOM_NCTE_INFO: Record<string, { zone: Exclude<NcteZone, 'ALL'>; bn: string; en: string }> = {
  principal: {
    zone: 'ADMIN',
    bn: 'NCTE প্রশাসনিক: অধ্যক্ষের স্বতন্ত্র কক্ষ, স্টাফ ও পরিচালনা',
    en: 'NCTE Admin: Exclusive Principal Office & Staff Hub',
  },
  room101: {
    zone: 'ACADEMIC',
    bn: 'NCTE ক্লাসরুম ১: প্রতি ৫০ জন শিক্ষার্থীর জন্য প্রশস্ত ক্লাসরুম',
    en: 'NCTE Classroom 1: Spacious room for 50-student unit',
  },
  room102: {
    zone: 'ACADEMIC',
    bn: 'NCTE ক্লাসরুম ২: মেথড, পেডাগজি ও পাঠ পরিকল্পনা কক্ষ',
    en: 'NCTE Classroom 2: Pedagogy & Learning Design Hall',
  },
  library: {
    zone: 'ACADEMIC',
    bn: 'NCTE লাইব্রেরি-কাম-রিসোর্স সেন্টার: বই, জার্নাল ও রিডিং রুম',
    en: 'NCTE Library-cum-Resource Centre: Books & Journals',
  },
  ict_lab: {
    zone: 'ACADEMIC',
    bn: 'NCTE ICT রিসোর্স সেন্টার: কম্পিউটার, স্মার্টবোর্ড ও ইন্টারনেট (EPC 3)',
    en: 'NCTE ICT Resource Centre: Digital Teaching & EPC 3',
  },
  exam_hall: {
    zone: 'ACADEMIC',
    bn: 'NCTE পরীক্ষা ও সেমিনার হল: পরীক্ষা ও এক্সটার্নাল ভাইভা',
    en: 'NCTE Exam & Seminar Hall: Assessments & Viva',
  },
  psych_lab: {
    zone: 'LABS',
    bn: 'NCTE মনোবিজ্ঞান ল্যাব: বুদ্ধি, ব্যক্তিত্ব পরীক্ষা ও কাউন্সেলিং',
    en: 'NCTE Psychology Lab: Testing, Guidance & Counseling',
  },
  micro_studio: {
    zone: 'LABS',
    bn: 'NCTE মাইক্রো-টিচিং ওয়ার্কশপ: ৫–৭ মিনিটের পাঠদান অনুশীলন',
    en: 'NCTE Micro-Teaching Workshop: Core Teaching Skills',
  },
  science_lab: {
    zone: 'LABS',
    bn: 'NCTE কারিকুলাম ও বিজ্ঞান ল্যাব: পরীক্ষা-নিরীক্ষা ও TLM তৈরি',
    en: 'NCTE Science & TLM Lab: Experiments & Teaching Aids',
  },
  inclusive_room: {
    zone: 'LABS',
    bn: 'NCTE অন্তর্ভুক্তিমূলক ও PWD-বান্ধব কক্ষ: UDL শিক্ষা উপকরণ',
    en: 'NCTE Inclusive & PWD-Friendly Room: UDL Support',
  },
  music_studio: {
    zone: 'LABS',
    bn: 'NCTE আর্ট, ক্রাফট ও মিউজিক ওয়ার্কশপ: নাটক ও সংগীত (EPC 2)',
    en: 'NCTE Art, Music & Drama Workshop (EPC 2)',
  },
  auditorium: {
    zone: 'LABS',
    bn: 'NCTE মাল্টিপারপাস হল: ২০০ জনের আসন ও মঞ্চ (২,০০০ বর্গফুট)',
    en: 'NCTE Multipurpose Hall: 200-seat auditorium with stage',
  },
  canteen: {
    zone: 'ADMIN',
    bn: 'NCTE কমন রুম ও ক্যান্টিন: শিক্ষার্থী বিশ্রাম, পানীয় জল ও চা',
    en: 'NCTE Amenities: Canteen, Safe Water & Rest Area',
  },
  courtyard: {
    zone: 'OUTDOOR',
    bn: 'মূল প্রাঙ্গণ: প্রার্থনা, সরস্বতী মূর্তি, জাতীয় পতাকা ও ইভেন্ট',
    en: 'Main Courtyard: Assembly, Statue & National Flag',
  },
  sports_ground: {
    zone: 'OUTDOOR',
    bn: 'NCTE খেলার মাঠ ও যোগা প্রাঙ্গণ: স্বাস্থ্য ও শারীরিক শিক্ষা (EPC 4)',
    en: 'NCTE Sports & Yoga Ground: Health & PE (EPC 4)',
  },
  hostel_room: {
    zone: 'OUTDOOR',
    bn: 'শিক্ষার্থী আবাস (হস্টেল): বিশ্রাম, পড়াশোনা ও ডায়েরি',
    en: 'Student Hostel Wing: Rest, Study & Diary',
  },
  balughata_road: {
    zone: 'OUTDOOR',
    bn: 'বালুঘাটা পাকা রাস্তা: চৈতন্যপুর যাতায়াত ও পার্কিং সংযোগ',
    en: 'Balughata Road: Chaitanyapur Approach & Access',
  },
  village: {
    zone: 'OUTDOOR',
    bn: 'কমিউনিটি আউটরিচ: আশপাশের ৫টি গ্রামে স্বাস্থ্য ও শিক্ষা সেবা',
    en: 'Community Outreach: 5 Nearby Villages',
  },
};

const ZONE_LABELS: Record<Exclude<NcteZone, 'ALL'>, { bn: string; en: string }> = {
  ADMIN: { bn: 'প্রশাসনিক ও সুবিধা', en: 'Admin & Amenities' },
  ACADEMIC: { bn: 'পাঠদান ও রিসোর্স', en: 'Academic & Resource' },
  LABS: { bn: 'ল্যাব ও ওয়ার্কশপ', en: 'Labs & Workshops' },
  OUTDOOR: { bn: 'মাঠ ও বাইরের এলাকা', en: 'Outdoor & Outreach' },
};

export function MapModal({
  language,
  currentRoomId,
  playerX,
  playerY,
  activeQuest,
  completedRooms,
  bellPhase,
  isMonsoon,
  onJumpToRoom,
  onClose,
}: MapModalProps) {
  const [zoneFilter, setZoneFilter] = useState<NcteZone>('ALL');
  const bn = language === 'bn';

  const navigableRooms = ROOMS.filter(
    (r) => !r.id.includes('corridor') && r.id !== 'south_promenade'
  ).filter((r) => {
    if (zoneFilter === 'ALL') return true;
    return ROOM_NCTE_INFO[r.id]?.zone === zoneFilter;
  });

  const liveClassActive = bellPhase === 'class_active';

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/72 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/60 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 bg-[#172636] text-[#FAF7F0]">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold">
              {bn
                ? 'ক্যাম্পাস ম্যাপ · NCTE নিয়ম অনুযায়ী সাজানো'
                : 'Campus Map · Organized by NCTE 2014 Norms'}
            </h3>
            <p className="text-xs text-[#CBD5E1]">
              {bn
                ? 'প্রতিটি রুম কেন জরুরি তা জেনে নাও — ট্যাপ করলেই সরাসরি পৌঁছে যাবে।'
                : 'See why every room matters under NCTE Appendix-4 — tap any room to go.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bn ? 'বন্ধ করো' : 'Close'}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-5 space-y-4">
          {/* Compact NCTE Status Legend */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#475569]">
            <span className="inline-flex items-center gap-1.5 text-[#92400E]">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              {bn ? 'চলমান মিশন' : 'Active Mission'}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1E3A8A]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
              {bn ? 'তোমার অবস্থান' : 'You Are Here'}
            </span>
            {liveClassActive && (
              <span className="inline-flex items-center gap-1.5 text-[#166534] font-semibold">
                <Radio className="w-3.5 h-3.5" />
                {bn ? 'কক্ষ ১০১-এ ক্লাস চলছে' : 'Live Class · Room 101'}
              </span>
            )}
            {isMonsoon && (
              <span className="inline-flex items-center gap-1.5 text-[#075985] font-semibold">
                <CloudRain className="w-3.5 h-3.5" />
                {bn ? 'বর্ষা আউটরিচ · গ্রাম' : 'Monsoon Outreach · Village'}
              </span>
            )}
          </div>

          {/* Authentic NCTE Zone Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'ALL', label: bn ? 'সব রুম' : 'All Rooms' },
                { id: 'ADMIN', label: ZONE_LABELS.ADMIN[language] },
                { id: 'ACADEMIC', label: ZONE_LABELS.ACADEMIC[language] },
                { id: 'LABS', label: ZONE_LABELS.LABS[language] },
                { id: 'OUTDOOR', label: ZONE_LABELS.OUTDOOR[language] },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setZoneFilter(f.id)}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  zoneFilter === f.id
                    ? 'bg-[#172636] border-[#172636] text-[#FDE68A]'
                    : 'bg-white border-[#D6CEBC] text-[#475569] hover:bg-[#EFE9DC]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Interactive Scaled Blueprint Floorplan */}
          <div className="relative w-full aspect-[4020/2260] rounded-xl bg-[#2F4432] border border-[#B8A88D] overflow-hidden shadow-inner">
            {ROOMS.map((room) => {
              const isCorridor = room.id.includes('corridor') || room.id === 'south_promenade';
              const isCurrent = room.id === currentRoomId;
              const isQuest = activeQuest?.roomId === room.id;
              const isLiveClass = liveClassActive && room.id === 'room101';
              const isMonsoonVillage = Boolean(isMonsoon) && room.id === 'village';
              const left = `${(room.x / WORLD_WIDTH) * 100}%`;
              const top = `${(room.y / WORLD_HEIGHT) * 100}%`;
              const width = `${(room.w / WORLD_WIDTH) * 100}%`;
              const height = `${(room.h / WORLD_HEIGHT) * 100}%`;

              if (isCorridor) {
                return (
                  <div
                    key={room.id}
                    style={{ left, top, width, height }}
                    className="absolute bg-[#E2D8C3]/85 border border-[#B8A88D]/60"
                  />
                );
              }

              const dimmed = zoneFilter !== 'ALL' && ROOM_NCTE_INFO[room.id]?.zone !== zoneFilter;

              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onJumpToRoom(room)}
                  style={{ left, top, width, height }}
                  className={`absolute flex flex-col items-center justify-center p-1 text-center border transition-all cursor-pointer ${
                    dimmed ? 'opacity-35' : ''
                  } ${
                    isLiveClass
                      ? 'bg-[#DCFCE7] border-2 border-[#16A34A] text-[#14532D] z-10'
                      : isMonsoonVillage
                        ? 'bg-[#E0F2FE] border-2 border-[#0284C7] text-[#0C4A6E] z-10'
                        : isQuest
                          ? 'bg-[#FEF3C7] border-2 border-[#D97706] text-[#78350F] z-10'
                          : isCurrent
                            ? 'bg-[#DBEAFE] border-2 border-[#1D4ED8] text-[#1E3A8A]'
                            : 'bg-[#FAF7F0] border-[#8C7B65] text-[#1E293B] hover:bg-[#FDE68A]/50'
                  }`}
                >
                  <span className="text-[8px] sm:text-[10px] font-bold leading-tight line-clamp-2 px-0.5">
                    {room.shortTag[language]}
                  </span>
                </button>
              );
            })}

            {/* Live Player Position Pin */}
            <div
              style={{
                left: `${(playerX / WORLD_WIDTH) * 100}%`,
                top: `${(playerY / WORLD_HEIGHT) * 100}%`,
              }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-[#DC2626] border-2 border-white shadow-md z-20"
            />
          </div>

          {/* NCTE Room Quick-Travel Directory */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {navigableRooms.map((room) => {
              const isQuest = activeQuest?.roomId === room.id;
              const isCurrent = room.id === currentRoomId;
              const done = completedRooms.has(room.id);
              const isLiveClass = liveClassActive && room.id === 'room101';
              const ncte = ROOM_NCTE_INFO[room.id];
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onJumpToRoom(room)}
                  className={`flex items-center justify-between gap-2.5 min-h-[60px] px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isLiveClass
                      ? 'bg-[#F0FDF4] border-[#16A34A]'
                      : isQuest
                        ? 'bg-[#FEF3C7] border-[#D97706]'
                        : isCurrent
                          ? 'bg-[#EFF6FF] border-[#2563EB]'
                          : 'bg-white border-[#D6CEBC] hover:border-[#1E3A5F]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-[#14202E] truncate flex items-center gap-1.5">
                      {room.shortTag[language]}
                      {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />}
                    </div>
                    <div className="text-[11px] text-[#5C6672] leading-snug line-clamp-2 mt-0.5">
                      {ncte ? ncte[language] : room.name[language]}
                    </div>
                  </div>
                  <Navigation className="w-4 h-4 text-[#1E3A5F] shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
