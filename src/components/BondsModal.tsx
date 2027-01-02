import { useState } from 'react';
import { ArrowRight, Heart, MapPin, Sparkles, X } from 'lucide-react';
import {
  getBondScore,
  getBondTier,
  getNpcBondTip,
  getNpcCategory,
} from '../game/bondsData';
import { getRoomById, NPCS } from '../game/campusData';
import { sfx } from '../game/audio';
import { Language, RoomDef } from '../game/types';

interface BondsModalProps {
  language: Language;
  npcBonds?: Record<string, number>;
  onJumpToRoom: (room: RoomDef) => void;
  onClose: () => void;
}

export function BondsModal({
  language,
  npcBonds,
  onJumpToRoom,
  onClose,
}: BondsModalProps) {
  const bn = language === 'bn';
  const [filter, setFilter] = useState<'all' | 'faculty' | 'campus'>('all');

  const items = NPCS.filter((npc) =>
    filter === 'all' ? true : getNpcCategory(npc) === filter
  ).sort((a, b) => getBondScore(npcBonds, b.id) - getBondScore(npcBonds, a.id));

  const totalScore = NPCS.reduce((sum, n) => sum + getBondScore(npcBonds, n.id), 0);
  const avgScore = NPCS.length > 0 ? Math.round(totalScore / NPCS.length) : 0;
  const trustedCount = NPCS.filter((n) => getBondScore(npcBonds, n.id) >= 45).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/80 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'শিক্ষক ও বন্ধুদের সাথে সম্পর্ক' : 'Campus Bonds'}
    >
      <div className="w-full max-w-2xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#18222F] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 bg-[#142030] px-5 py-4 text-white border-b border-[#D9A441]/45">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold tracking-tight text-[#FDE68A] flex items-center gap-2">
              <Heart className="h-5 w-5 text-[#FB7185] fill-[#FB7185]" />
              {bn ? 'ক্যাম্পাস সম্পর্ক ও বন্ধুত্ব' : 'Campus Bonds & Mentorship'}
            </h2>
            <p className="text-xs text-[#CBD5E1] truncate">
              {bn
                ? 'কথা বলে, চা খেয়ে, আইডি দেখিয়ে ও সাহায্য করে সবার সাথে সম্পর্ক বাড়াও'
                : 'Talk, share chai, check ID & help others to deepen your bond'}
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

        {/* Summary Strip */}
        <div className="grid grid-cols-2 gap-3 bg-[#F4EFE4] px-5 py-3 border-b border-[#1C242B]/10">
          <div className="rounded-xl bg-white border border-[#1C242B]/10 px-3.5 py-2.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5C6672]">
              {bn ? 'গড় সম্পর্ক' : 'Avg. Bond'}
            </span>
            <span className="text-sm font-bold text-[#142030] tabular-nums">{avgScore}%</span>
          </div>
          <div className="rounded-xl bg-white border border-[#1C242B]/10 px-3.5 py-2.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5C6672] flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              {bn ? 'আস্থাভাজন বন্ধু' : 'Trusted Bonds'}
            </span>
            <span className="text-sm font-bold text-[#065F46] tabular-nums">
              {trustedCount}/{NPCS.length}
            </span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="grid grid-cols-3 gap-1.5 bg-[#EFE9DC] px-4 py-2 border-b border-[#1C242B]/10">
          {(
            [
              { id: 'all', label: bn ? `সবাই (${NPCS.length})` : `All (${NPCS.length})` },
              { id: 'faculty', label: bn ? 'শিক্ষকমণ্ডলী' : 'Faculty' },
              { id: 'campus', label: bn ? 'ক্যাম্পাস ও গ্রাম' : 'Campus & Village' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                sfx.click();
                setFilter(t.id);
              }}
              className={`min-h-[40px] rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                filter === t.id
                  ? 'bg-[#142030] text-[#FDE68A]'
                  : 'bg-white/80 text-[#1E3A5F] border border-[#1C242B]/8 hover:bg-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Bond Cards List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {items.map((npc) => {
            const score = getBondScore(npcBonds, npc.id);
            const tier = getBondTier(score, bn);
            const room = getRoomById(npc.roomId);
            return (
              <div
                key={npc.id}
                className="rounded-xl bg-white border border-[#1C242B]/10 p-3.5 flex items-center gap-3.5 shadow-sm"
              >
                {/* Avatar Monogram / Heart Badge */}
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 font-bold text-sm"
                  style={{
                    backgroundColor: npc.appearance.top,
                    borderColor: '#D9A441',
                    color: '#1E293B',
                  }}
                >
                  <Heart
                    className={`h-5 w-5 ${
                      score >= 45
                        ? 'text-[#E11D48] fill-[#E11D48]'
                        : 'text-[#1E293B] fill-white/60'
                    }`}
                  />
                </div>

                {/* Details & Progress */}
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-bold text-[#142030] truncate">
                      {npc.name[language]}
                    </span>
                    <span
                      className="text-[11px] font-bold px-2 py-0.5 rounded-md shrink-0 tabular-nums"
                      style={{ backgroundColor: tier.bg, color: tier.color }}
                    >
                      {tier.label} · {score}%
                    </span>
                  </div>

                  {/* Heart Bar */}
                  <div className="h-2 w-full rounded-full bg-[#EFE9DC] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(4, score)}%`,
                        background:
                          score >= 75
                            ? 'linear-gradient(90deg, #059669, #10B981)'
                            : score >= 45
                              ? 'linear-gradient(90deg, #D97706, #F59E0B)'
                              : 'linear-gradient(90deg, #1E3A5F, #3B82F6)',
                      }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#5C6672]">
                    <span className="truncate flex items-center gap-1">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {room ? room.shortTag[language] : npc.roomId} · {getNpcBondTip(npc, bn)}
                    </span>
                  </div>
                </div>

                {/* 1-tap Visit Button */}
                {room && (
                  <button
                    type="button"
                    onClick={() => {
                      sfx.click();
                      onClose();
                      onJumpToRoom(room);
                    }}
                    className="inline-flex items-center gap-1 min-h-[42px] px-3 rounded-xl bg-[#FAF7F0] hover:bg-[#EFE9DC] border border-[#C5902E]/45 text-xs font-bold text-[#1E3A5F] shrink-0 cursor-pointer"
                  >
                    {bn ? 'যাও' : 'Go'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
