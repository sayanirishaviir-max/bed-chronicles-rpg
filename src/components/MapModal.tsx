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

const ROOM_HINTS: Record<string, string> = {
  canteen: 'Bandana Didi · 10 Items',
  courtyard: 'Flag Song · Events · Yoga',
  library: 'Mr. Gobinda Santra · Books',
  exam_hall: 'External Viva & Exam',
  village: 'Health Outreach',
  micro_studio: 'Micro-Teaching Skills',
  ict_lab: 'EPC 3 · Digital Lab',
  science_lab: 'NEW · Experiments & TLM',
  auditorium: 'NEW · Stage & Story Mode',
  music_studio: 'NEW · Song, Drama & EPC 2',
  sports_ground: 'NEW · Sports & Yoga',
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
  const navigableRooms = ROOMS.filter((r) => !r.id.includes('corridor') && r.id !== 'south_promenade');
  const liveClassActive = bellPhase === 'class_active';

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/72 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/60 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 bg-[#172636] text-[#FAF7F0]">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold">
              {language === 'bn' ? 'ক্যাম্পাস রুম ম্যাপ ও দ্রুত যাত্রা' : 'Campus Floorplan & Quick Travel'}
            </h3>
            <p className="text-xs text-[#CBD5E1]">
              {language === 'bn'
                ? 'যেকোনো রুমে ট্যাপ করলেই সরাসরি সেখানে পৌঁছে যাবে।'
                : 'Tap any room on the plan or list below to travel there instantly.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-5 space-y-4">
          {/* Compact Live Status Legend */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF3C7] border border-[#D97706]/60 px-2.5 py-1 text-[#92400E]">
              <Sparkles className="w-3 h-3" /> Active Quest
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#DBEAFE] border border-[#2563EB]/60 px-2.5 py-1 text-[#1E3A8A]">
              <span className="h-2 w-2 rounded-full bg-[#DC2626]" /> You Are Here
            </span>
            {liveClassActive && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#DCFCE7] border border-[#16A34A]/60 px-2.5 py-1 text-[#166534]">
                <Radio className="w-3 h-3 animate-pulse" /> Live Class · Room 101
              </span>
            )}
            {isMonsoon && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#E0F2FE] border border-[#0284C7]/60 px-2.5 py-1 text-[#075985]">
                <CloudRain className="w-3 h-3 animate-pulse" /> Monsoon Outreach · Village
              </span>
            )}
          </div>

          {/* Interactive Scaled Blueprint Floorplan */}
          <div className="relative w-full aspect-[3160/2260] rounded-xl bg-[#2F4432] border border-[#B8A88D] overflow-hidden shadow-inner">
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

              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onJumpToRoom(room)}
                  style={{ left, top, width, height }}
                  className={`absolute flex flex-col items-center justify-center p-1 text-center border transition-all cursor-pointer ${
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
                  {(isLiveClass || isMonsoonVillage) && (
                    <span
                      className={`text-[7px] sm:text-[9px] font-bold uppercase px-1 rounded mb-0.5 animate-pulse ${
                        isLiveClass
                          ? 'bg-[#15803D] text-white'
                          : 'bg-[#0369A1] text-white'
                      }`}
                    >
                      {isLiveClass ? 'LIVE' : 'RAIN'}
                    </span>
                  )}
                  <span className="text-[8px] sm:text-[10px] font-mono-num font-bold opacity-75">
                    {room.semesterTag}
                  </span>
                  <span className="text-[9px] sm:text-[11px] font-bold leading-tight line-clamp-2 px-0.5">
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

          {/* Room Quick-Travel Grid (ideal for small mobile thumbs) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {navigableRooms.map((room) => {
              const isQuest = activeQuest?.roomId === room.id;
              const isCurrent = room.id === currentRoomId;
              const done = completedRooms.has(room.id);
              const isLiveClass = liveClassActive && room.id === 'room101';
              const isMonsoonVillage = Boolean(isMonsoon) && room.id === 'village';
              const hint = ROOM_HINTS[room.id];
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onJumpToRoom(room)}
                  className={`flex items-center justify-between gap-2 min-h-[54px] px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isLiveClass
                      ? 'bg-[#F0FDF4] border-[#16A34A]'
                      : isMonsoonVillage
                        ? 'bg-[#F0F9FF] border-[#0284C7]'
                        : isQuest
                          ? 'bg-[#FEF3C7] border-[#D97706]'
                          : isCurrent
                            ? 'bg-[#EFF6FF] border-[#2563EB]'
                            : 'bg-white border-[#D6CEBC] hover:border-[#1E3A5F]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#14202E] truncate flex items-center gap-1.5">
                      {room.shortTag[language]}
                      {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />}
                    </div>
                    <div className="text-[11px] text-[#64748B] font-mono-num truncate">
                      {room.semesterTag}
                      {isLiveClass
                        ? ' · LIVE CLASS'
                        : isMonsoonVillage
                          ? ' · MONSOON'
                          : isQuest
                            ? language === 'bn'
                              ? ' · চলমান অধ্যায়'
                              : ' · Active Quest'
                            : ''}
                      {hint ? ` · ${hint}` : ''}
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
