import { useState } from 'react';
import {
  BedDouble,
  BookOpen,
  Coffee,
  Sparkles,
  HeartPulse,
  Moon,
  Sun,
  X,
  Users,
  NotebookPen,
  CheckCircle2,
  MapPin,
  Shirt,
  Utensils,
} from 'lucide-react';
import { sfx } from '../game/audio';
import { getStudentHostelRoom, HOSTEL_ACTIVITIES, HostelActivityDef } from '../game/hostelData';
import { formatGameClock, getDayPhaseLabel, isCollegeOpen } from '../game/dayCycle';
import { PlayerSave, Semester } from '../game/types';

export function HostelModal({
  save,
  gameMinutes,
  uniformOn,
  onDoActivity,
  onSaveDiary,
  onGoToCollegeGate,
  onClose,
}: {
  save: PlayerSave;
  gameMinutes: number;
  uniformOn?: boolean;
  onDoActivity: (activity: HostelActivityDef) => void;
  onSaveDiary: (text: string) => void;
  onGoToCollegeGate?: () => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'room' | 'diary'>('room');
  const [diaryInput, setDiaryInput] = useState('');
  const room = getStudentHostelRoom(
    save.rollNumber,
    save.session,
    (save.currentSemester || 1) as Semester
  );
  const doneIds = save.hostelDoneIds || [];
  const diary = save.hostelDiary || [];
  const phase = getDayPhaseLabel(gameMinutes);
  const open = isCollegeOpen(gameMinutes);

  const iconFor = (id: HostelActivityDef['id']) => {
    switch (id) {
      case 'sleep':
        return BedDouble;
      case 'breakfast':
        return Utensils;
      case 'uniform':
        return Shirt;
      case 'study':
        return BookOpen;
      case 'adda':
        return Coffee;
      case 'tidy':
        return Sparkles;
      case 'yoga':
        return HeartPulse;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/80 p-3 sm:p-5 backdrop-blur-sm">
      <div className="w-full max-w-2xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/70 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 bg-gradient-to-r from-[#3B1F0F] to-[#1E293B] text-[#FAF7F0] shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <BedDouble className="w-5 h-5 text-[#FDE047] shrink-0" />
              <h3 className="font-display text-base sm:text-lg font-bold truncate">
                Hostel Room {room.roomNumber} · {save.playerName}
              </h3>
            </div>
            <p className="text-[11px] sm:text-xs text-[#FDE68A]/90 font-mono-num truncate mt-0.5">
              {room.floorLabel} · {room.wingLabel} · {room.bedLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="h-9 w-9 rounded-lg flex items-center justify-center text-slate-300 hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Bar */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#EFE9DC] border-b border-[#DFD6C2] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-mono-num font-bold text-[#1E3A5F]">
            {open ? (
              <Sun className="w-4 h-4 text-amber-600" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-700" />
            )}
            <span>{formatGameClock(gameMinutes)}</span>
            <span className="text-[11px] font-normal text-[#475569]">· {phase.bn}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#7C2D12]">
            <MapPin className="w-3.5 h-3.5" />
            <span>Balughata Rd, Chaitanyapur</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 px-4 sm:px-6 py-2 bg-[#F5EFE6] border-b border-[#DFD6C2] shrink-0">
          <button
            type="button"
            onClick={() => {
              sfx.click();
              setTab('room');
            }}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-lg text-xs font-bold cursor-pointer ${
              tab === 'room'
                ? 'bg-[#7C2D12] text-white'
                : 'text-[#475569] hover:bg-[#E7DEC8]'
            }`}
          >
            <BedDouble className="w-3.5 h-3.5" />
            Activities
          </button>
          <button
            type="button"
            onClick={() => {
              sfx.click();
              setTab('diary');
            }}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-lg text-xs font-bold cursor-pointer ${
              tab === 'diary'
                ? 'bg-[#7C2D12] text-white'
                : 'text-[#475569] hover:bg-[#E7DEC8]'
            }`}
          >
            <NotebookPen className="w-3.5 h-3.5" />
            Hostel Diary ({diary.length})
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-6 space-y-4">
          {tab === 'room' && (
            <>
              {/* Assigned Roommate Card */}
              <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#FEF3C7] border border-[#D9A441] flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-[#92400E]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#92400E]">Assigned Roommate</p>
                    <p className="text-sm font-bold text-[#14202E] truncate">{room.roommate.name}</p>
                    <p className="text-[11px] text-[#64748B] font-mono-num truncate">
                      ID: {room.roommate.id} · Sem {room.roommate.semester} · Sec {room.roommate.section}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[11px] font-bold text-[#0F766E]">Energy</div>
                  <div className="font-mono-num text-base font-bold text-[#1E3A5F]">
                    {save.stamina}/{save.maxStamina}
                  </div>
                </div>
              </div>

              {/* Activity Cards */}
              <div className="space-y-2.5">
                {HOSTEL_ACTIVITIES.map((act) => {
                  const Icon = iconFor(act.id);
                  const claimed = doneIds.includes(act.id);
                  return (
                    <div
                      key={act.id}
                      className={`rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        act.advancesToMorning
                          ? 'bg-[#EEF2FF] border-[#818CF8]'
                          : 'bg-white border-[#D6CEBC]'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                            act.advancesToMorning
                              ? 'bg-[#312E81] text-[#FDE047]'
                              : 'bg-[#FEF3C7] text-[#92400E]'
                          }`}
                        >
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h4 className="text-sm font-bold text-[#14202E]">{act.title}</h4>
                            {claimed && !act.advancesToMorning && (
                              <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                            )}
                          </div>
                          <p className="text-xs font-semibold text-[#334155] mt-0.5">{act.titleBn}</p>
                          <p className="text-[11px] text-[#64748B] leading-relaxed mt-0.5">{act.descBn}</p>
                          <div className="flex flex-wrap gap-2 mt-1.5 text-[10px] font-mono-num font-bold">
                            <span className="text-[#1E40AF]">+{act.xp} XP</span>
                            {act.credits > 0 && <span className="text-[#92400E]">+{act.credits} Cr</span>}
                            <span className={act.stamina >= 0 ? 'text-[#059669]' : 'text-[#DC2626]'}>
                              {act.stamina >= 0 ? `+${act.stamina}` : act.stamina} Energy
                            </span>
                            {act.hints && <span className="text-[#7E22CE]">+{act.hints} Hint</span>}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          sfx.click();
                          onDoActivity(act);
                        }}
                        className={`min-h-[40px] px-4 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer shrink-0 transition-colors ${
                          act.advancesToMorning
                            ? 'bg-[#312E81] text-[#FDE047] hover:bg-[#3730A3]'
                            : 'bg-[#7C2D12] text-white hover:bg-[#9A3412]'
                        }`}
                      >
                        {act.advancesToMorning
                          ? 'ঘুমাও → ৬:৩০ AM'
                          : act.putsOnUniform && uniformOn
                            ? 'পরা হয়েছে ✓'
                            : claimed
                              ? 'আবার করো'
                              : 'শুরু করো'}
                      </button>
                    </div>
                  );
                })}
                {onGoToCollegeGate && (
                  <div className="rounded-xl bg-[#ECFDF5] border border-[#10B981]/50 p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-[#064E3B]">কলেজে রওনা দাও (সকাল ১০:০০)</h4>
                      <p className="text-[11px] text-[#065F46]">
                        খাবার ও কলেজ ড্রেস হয়ে গেলে গেটে গিয়ে Security Kaku-র কাছে আইডি চেক করাও।
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        sfx.click();
                        onClose();
                        onGoToCollegeGate();
                      }}
                      className="min-h-[40px] px-4 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-xs font-bold text-white whitespace-nowrap cursor-pointer shrink-0"
                    >
                      কলেজ গেটে যাও →
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {tab === 'diary' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 space-y-2.5">
                <label className="block text-xs font-bold text-[#1E3A5F]">
                  আজকের হস্টেল ডায়েরি লেখো (প্রতি এন্ট্রিতে +১৫ XP)
                </label>
                <textarea
                  value={diaryInput}
                  onChange={(e) => setDiaryInput(e.target.value)}
                  rows={3}
                  placeholder="আজকের ক্লাস, বন্ধুবান্ধব বা B.Ed. সম্পর্কে কী শিখলে?"
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAF7F0] px-3 py-2 text-xs sm:text-sm text-[#14202E] focus:outline-none focus:ring-2 focus:ring-[#C5902E]"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={!diaryInput.trim()}
                    onClick={() => {
                      const clean = diaryInput.trim();
                      if (!clean) return;
                      sfx.correct();
                      onSaveDiary(clean);
                      setDiaryInput('');
                    }}
                    className="min-h-[38px] px-4 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold hover:bg-[#274B7A] disabled:opacity-45 cursor-pointer"
                  >
                    Save Entry
                  </button>
                </div>
              </div>

              {diary.length === 0 ? (
                <p className="text-center text-xs text-[#64748B] py-6">
                  এখনো কোনো ডায়েরি লেখা হয়নি। উপরের বক্সে আজকের অভিজ্ঞতা লিখে সেভ করো!
                </p>
              ) : (
                <div className="space-y-2.5">
                  {diary
                    .slice()
                    .reverse()
                    .map((entry, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white border border-[#E5DEC9] p-3.5 space-y-1"
                      >
                        <div className="text-[10px] font-mono-num font-bold text-[#92400E]">
                          {entry.date}
                        </div>
                        <p className="text-xs sm:text-sm text-[#1C242B] leading-relaxed whitespace-pre-wrap">
                          {entry.text}
                        </p>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
