import { useState } from 'react';
import {
  BookHeart,
  CheckCircle2,
  Lock,
  Palette,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { FESTIVAL_DECOR_OPTIONS, MEMORY_MILESTONES } from '../game/memoryData';
import { sfx } from '../game/audio';
import { Language, PlayerSave } from '../game/types';

interface MemoryAlbumModalProps {
  save: PlayerSave;
  language: Language;
  onClaimMemory: (memoryId: string, xpReward: number, titleBn: string) => void;
  onAddNote: (text: string) => void;
  onDeleteNote: (id: string) => void;
  onSetFestivalTheme: (theme: NonNullable<PlayerSave['festivalTheme']>) => void;
  onClose: () => void;
}

export function MemoryAlbumModal({
  save,
  language,
  onClaimMemory,
  onAddNote,
  onDeleteNote,
  onSetFestivalTheme,
  onClose,
}: MemoryAlbumModalProps) {
  const bn = language === 'bn';
  const [tab, setTab] = useState<'album' | 'notes'>('album');
  const [draft, setDraft] = useState('');

  const claimed = save.claimedMemoryIds || [];
  const notes = save.scrapbookNotes || [];
  const activeFestival = save.festivalTheme || 'normal';
  const unlockedCount = MEMORY_MILESTONES.filter((m) => m.isUnlocked(save)).length;

  const handleSaveNote = () => {
    const clean = draft.trim();
    if (!clean) return;
    sfx.correct();
    onAddNote(clean);
    setDraft('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/80 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'স্মৃতির অ্যালবাম ও উৎসব' : 'Memory Album & Festivals'}
    >
      <div className="w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#18222F] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 bg-[#142030] px-5 py-4 text-white border-b border-[#D9A441]/45">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold tracking-tight text-[#FDE68A] flex items-center gap-2">
              <BookHeart className="h-5 w-5 text-[#FDE68A]" />
              {bn ? 'স্মৃতির অ্যালবাম ও ক্যাম্পাস উৎসব' : 'Memory Album & Festivals'}
            </h2>
            <p className="text-xs text-[#CBD5E1] truncate">
              {bn
                ? `খুলেছে ${unlockedCount}/${MEMORY_MILESTONES.length}টি স্মৃতি · নিজের ক্যাম্পাস গল্প লিখে রাখো`
                : `Unlocked ${unlockedCount}/${MEMORY_MILESTONES.length} memories · Save your personal reflections`}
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

        {/* Live Campus Festival Decor Switcher */}
        <div className="bg-[#F4EFE4] px-4 py-3 border-b border-[#1C242B]/10 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E3A5F]">
            <Palette className="h-3.5 w-3.5 text-[#B45309]" />
            {bn ? 'মূল প্রাঙ্গণের উৎসব সাজ (তৎক্ষণাৎ বদলাবে):' : 'Live Courtyard Festival Decor:'}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {FESTIVAL_DECOR_OPTIONS.map((f) => {
              const selected = activeFestival === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    sfx.click();
                    onSetFestivalTheme(f.id);
                  }}
                  className={`flex items-center justify-center gap-1.5 min-h-[40px] rounded-xl border px-2.5 text-xs font-bold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#142030] border-[#D9A441] text-[#FDE68A]'
                      : 'bg-white border-[#1C242B]/12 text-[#18222F] hover:border-[#C5902E]'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: f.swatch }}
                  />
                  <span className="truncate">{bn ? f.labelBn : f.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2 Tabs */}
        <div className="grid grid-cols-2 gap-1.5 bg-[#EFE9DC] p-2 border-b border-[#1C242B]/10">
          <button
            type="button"
            onClick={() => {
              sfx.click();
              setTab('album');
            }}
            className={`min-h-[42px] rounded-xl text-xs sm:text-[13px] font-bold cursor-pointer ${
              tab === 'album'
                ? 'bg-[#142030] text-[#FDE68A]'
                : 'bg-white/80 text-[#1E3A5F] border border-[#1C242B]/8 hover:bg-white'
            }`}
          >
            {bn ? `স্মৃতির ছবি (${unlockedCount}/${MEMORY_MILESTONES.length})` : `Postcards (${unlockedCount}/${MEMORY_MILESTONES.length})`}
          </button>
          <button
            type="button"
            onClick={() => {
              sfx.click();
              setTab('notes');
            }}
            className={`min-h-[42px] rounded-xl text-xs sm:text-[13px] font-bold cursor-pointer ${
              tab === 'notes'
                ? 'bg-[#142030] text-[#FDE68A]'
                : 'bg-white/80 text-[#1E3A5F] border border-[#1C242B]/8 hover:bg-white'
            }`}
          >
            {bn ? `আমার স্মৃতিকথা (${notes.length})` : `My Notes (${notes.length})`}
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {tab === 'album' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {MEMORY_MILESTONES.map((m) => {
                const unlocked = m.isUnlocked(save);
                const isClaimed = claimed.includes(m.id);
                return (
                  <div
                    key={m.id}
                    className={`rounded-xl border overflow-hidden flex flex-col bg-white shadow-sm ${
                      unlocked ? 'border-[#C5902E]/55' : 'border-[#1C242B]/10 opacity-85'
                    }`}
                  >
                    <div className="relative h-28 w-full overflow-hidden bg-[#18222F]">
                      <img
                        src={m.image}
                        alt={bn ? m.titleBn : m.titleEn}
                        className={`h-full w-full object-cover transition-all ${
                          unlocked ? '' : 'grayscale brightness-50 blur-[1px]'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute bottom-2 inset-x-3 flex items-center justify-between text-white">
                        <span className="text-[11px] font-bold truncate">
                          {m.progressLabel(save, bn)}
                        </span>
                        {!unlocked ? (
                          <Lock className="h-3.5 w-3.5 text-white/85 shrink-0" />
                        ) : isClaimed ? (
                          <CheckCircle2 className="h-4 w-4 text-[#86EFAC] shrink-0" />
                        ) : (
                          <Sparkles className="h-4 w-4 text-[#FDE68A] shrink-0" />
                        )}
                      </div>
                    </div>

                    <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                      <div>
                        <h3 className="text-[13px] font-bold text-[#142030]">
                          {bn ? m.titleBn : m.titleEn}
                        </h3>
                        <p className="text-[11.5px] leading-relaxed text-[#475569] mt-0.5">
                          {bn ? m.captionBn : m.captionEn}
                        </p>
                      </div>

                      {unlocked && !isClaimed ? (
                        <button
                          type="button"
                          onClick={() => {
                            sfx.questComplete();
                            onClaimMemory(m.id, m.xpReward, m.titleBn);
                          }}
                          className="w-full min-h-[40px] rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-xs font-bold text-white cursor-pointer"
                        >
                          {bn ? `স্মৃতি পুরস্কার নাও (+${m.xpReward} XP)` : `Claim Memory (+${m.xpReward} XP)`}
                        </button>
                      ) : isClaimed ? (
                        <div className="text-[11px] font-bold text-[#059669] text-center py-1">
                          {bn ? 'অ্যালবামে সংরক্ষিত ✓' : 'Saved in Album ✓'}
                        </div>
                      ) : (
                        <div className="text-[11px] font-medium text-[#64748B] text-center py-1">
                          {bn ? 'খুলতে আরও খেলো' : 'Keep playing to unlock'}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3.5">
              <div className="rounded-xl bg-white border border-[#C5902E]/45 p-3.5 space-y-2.5">
                <label className="block text-xs font-bold text-[#1E3A5F]">
                  {bn ? 'আজকের একটি প্রিয় ক্যাম্পাস স্মৃতি লিখে রাখো:' : 'Write a favorite campus memory:'}
                </label>
                <textarea
                  rows={3}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={280}
                  placeholder={
                    bn
                      ? 'যেমন: আজ প্রথমবার ক্লাসে ব্ল্যাকবোর্ডে ৪৫° কোণে লিখে সবার প্রশংসা পেলাম...'
                      : 'e.g. Today I wrote at a 45° angle on the board and earned praise!'
                  }
                  className="w-full rounded-lg border border-[#1C242B]/18 bg-[#FAF7F0] px-3 py-2 text-sm text-[#18222F] focus:outline-none focus:border-[#C5902E]"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#64748B] tabular-nums">{draft.length}/280</span>
                  <button
                    type="button"
                    disabled={!draft.trim()}
                    onClick={handleSaveNote}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#142030] hover:bg-[#1E3A5F] disabled:opacity-45 text-xs font-bold text-[#FDE68A] cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Plus className="h-4 w-4" />
                    {bn ? 'স্মৃতি সংরক্ষণ করো' : 'Save Memory'}
                  </button>
                </div>
              </div>

              {notes.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#64748B]">
                  {bn
                    ? 'এখনও কোনো স্মৃতিকথা লেখা হয়নি। প্রথম স্মৃতিটি উপরে লিখে সংরক্ষণ করো!'
                    : 'No reflections yet. Write your first memory above!'}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {notes.map((n) => (
                    <div
                      key={n.id}
                      className="rounded-xl bg-[#FFFDF7] border border-[#C5902E]/35 px-4 py-3 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="text-[11px] font-bold text-[#92400E]">{n.date}</div>
                        <p className="text-sm leading-relaxed text-[#1E293B] break-words">
                          {n.text}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={bn ? 'মুছে ফেলো' : 'Delete'}
                        onClick={() => {
                          sfx.click();
                          onDeleteNote(n.id);
                        }}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#94A3B8] hover:text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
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
