import { CheckCircle2, Lamp, Shirt, Sparkles, X } from 'lucide-react';
import { sfx } from '../game/audio';
import { Language, PlayerSave } from '../game/types';

interface HostelDecorModalProps {
  save: PlayerSave;
  language: Language;
  onBuyDecor: (id: string, cost: number, labelBn: string) => void;
  onSelectOutfit: (outfitId: NonNullable<PlayerSave['casualOutfitId']>, labelBn: string) => void;
  onClose: () => void;
}

const DECOR_ITEMS = [
  { id: 'lamp', icon: '🪔', cost: 20, titleBn: 'পড়ার টেবিল ল্যাম্প', descBn: 'রাতে পড়ার টেবিলে উষ্ণ আলো' },
  { id: 'bonsai', icon: '🪴', cost: 25, titleBn: 'ছোট ইনডোর গাছ', descBn: 'ঘরে সতেজ ও শান্ত ভাব' },
  { id: 'poster', icon: '🖼️', cost: 30, titleBn: 'বিবেকানন্দ পোস্টার', descBn: 'দেয়ালে অনুপ্রেরণামূলক বাণী' },
  { id: 'books', icon: '📚', cost: 40, titleBn: 'B.Ed. বইয়ের তাক', descBn: 'নোটস ও রেফারেন্স বই সাজিয়ে রাখো' },
];

const OUTFIT_ITEMS: Array<{
  id: NonNullable<PlayerSave['casualOutfitId']>;
  labelBn: string;
  swatch: string;
}> = [
  { id: 'default', labelBn: 'স্বাভাবিক', swatch: '#475569' },
  { id: 'teal_kurta', labelBn: 'ময়ূরকণ্ঠী', swatch: '#0F766E' },
  { id: 'crimson_fest', labelBn: 'উৎসব লাল', swatch: '#991B1B' },
  { id: 'sage_cotton', labelBn: 'সবুজ সুতি', swatch: '#3F6212' },
  { id: 'royal_indigo', labelBn: 'রয়্যাল নীল', swatch: '#1E3A8A' },
];

export function HostelDecorModal({
  save,
  language,
  onBuyDecor,
  onSelectOutfit,
  onClose,
}: HostelDecorModalProps) {
  const bn = language === 'bn';
  const owned = save.hostelDecorIds || [];
  const activeOutfit = save.casualOutfitId || 'default';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/82 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'হস্টেল সাজানো ও পোশাক' : 'Hostel Decor & Outfits'}
    >
      <div className="w-full max-w-lg max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#142030] border-2 border-[#C5902E] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 bg-[#7C2D12] px-5 py-4 text-white border-b-2 border-[#D9A441]">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-[#FEF08A] flex items-center gap-2">
              <Lamp className="h-5 w-5" />
              {bn ? 'হস্টেল রুম সাজানো ও পোশাক' : 'Hostel Decor & Outfits'}
            </h2>
            <p className="text-xs text-[#FED7AA] tabular-nums">
              {bn ? `তোমার ক্রেডিট: ${save.credits} Cr` : `Your Credits: ${save.credits} Cr`}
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

        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {/* Casual Outfit Picker */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-[#1E3A5F] flex items-center gap-1.5">
              <Shirt className="h-4 w-4 text-[#B45309]" />
              {bn ? 'ক্যাজুয়াল ও উৎসবের পোশাকের রঙ:' : 'Casual / Festival Outfit Color:'}
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {OUTFIT_ITEMS.map((o) => {
                const selected = activeOutfit === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => {
                      sfx.click();
                      onSelectOutfit(o.id, o.labelBn);
                    }}
                    className={`rounded-xl border p-2 text-center text-[11px] font-bold cursor-pointer ${
                      selected
                        ? 'bg-[#142030] border-[#D9A441] text-[#FDE68A]'
                        : 'bg-white border-[#1C242B]/12 text-[#142030] hover:border-[#C5902E]'
                    }`}
                  >
                    <div
                      className="mx-auto mb-1 h-5 w-5 rounded-full border border-white shadow"
                      style={{ backgroundColor: o.swatch }}
                    />
                    <span className="block truncate">{o.labelBn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hostel Room Decor Shop */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-[#1E3A5F] flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#B45309]" />
              {bn ? 'আমার হস্টেল রুম সাজাও:' : 'Decorate Your Hostel Room:'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DECOR_ITEMS.map((item) => {
                const isOwned = owned.includes(item.id);
                const canAfford = save.credits >= item.cost;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl bg-white border border-[#1C242B]/12 p-3.5 flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{item.icon}</span>
                      <div className="min-w-0">
                        <h4 className="text-[13px] font-bold text-[#142030] truncate">
                          {item.titleBn}
                        </h4>
                        <p className="text-[11px] text-[#5C6672]">{item.descBn}</p>
                      </div>
                    </div>
                    {isOwned ? (
                      <div className="inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-[#ECFDF5] text-xs font-bold text-[#065F46]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {bn ? 'সাজানো হয়েছে ✓' : 'Placed ✓'}
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => {
                          sfx.correct();
                          onBuyDecor(item.id, item.cost, item.titleBn);
                        }}
                        className="w-full min-h-[38px] rounded-lg bg-[#7C2D12] hover:bg-[#9A3412] disabled:opacity-45 text-xs font-bold text-[#FEF08A] cursor-pointer disabled:cursor-not-allowed"
                      >
                        {bn ? `বসাও (${item.cost} Cr)` : `Place (${item.cost} Cr)`}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
