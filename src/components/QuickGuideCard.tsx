import React from 'react';
import { Compass, X, Sparkles } from 'lucide-react';

interface QuickGuideCardProps {
  onDismiss: () => void;
}

export const QuickGuideCard: React.FC<QuickGuideCardProps> = ({ onDismiss }) => {
  return (
    <div
      className="fixed left-3 bottom-24 sm:left-4 sm:bottom-28 z-30 w-[264px] max-w-[calc(100vw-24px)] rounded-2xl border border-amber-300/60 bg-gradient-to-br from-[#0f291e]/95 via-[#133526]/95 to-[#0b1f16]/95 p-3.5 text-amber-50 shadow-2xl backdrop-blur-md"
      role="region"
      aria-label="প্রথমবারের দ্রুত নির্দেশিকা"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-amber-400/20 text-amber-300">
            <Compass className="h-3.5 w-3.5" />
          </span>
          <div>
            <h3 className="text-xs font-bold tracking-wide text-amber-200 leading-tight">
              দ্রুত পথনির্দেশিকা
            </h3>
            <p className="text-[10px] text-emerald-200/80">নতুন ছাত্রছাত্রীদের জন্য ৩ ধাপ</p>
          </div>
        </div>
        <button
          onClick={onDismiss}
          className="rounded-lg p-1 text-emerald-200/70 hover:bg-white/10 hover:text-white transition-colors"
          aria-label="বন্ধ করো"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <ol className="space-y-1.5 text-[11px] leading-snug text-emerald-50/95">
        <li className="flex items-start gap-2 rounded-lg bg-white/5 px-2 py-1.5">
          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold text-[#0f291e]">
            ১
          </span>
          <span>
            সকাল ১০টার আগে <strong className="text-amber-200">ইউনিফর্ম ও আইডি কার্ড</strong> পরে কলেজ গেট পেরোও।
          </span>
        </li>
        <li className="flex items-start gap-2 rounded-lg bg-white/5 px-2 py-1.5">
          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold text-[#0f291e]">
            ২
          </span>
          <span>
            মেনু থেকে <strong className="text-amber-200">ক্লাস, খেলাধুলা, আলপনা</strong> ও <strong className="text-amber-200">প্রশ্নপত্র</strong> মিনি-গেম খেলো।
          </span>
        </li>
        <li className="flex items-start gap-2 rounded-lg bg-white/5 px-2 py-1.5">
          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold text-[#0f291e]">
            ৩
          </span>
          <span>
            বাইরে <strong className="text-amber-200">সাইকেল বা টোটো</strong> চালাও; ৪:৩০টার পর হস্টেলে ফিরে বিশ্রাম নাও।
          </span>
        </li>
      </ol>

      <button
        onClick={onDismiss}
        className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-bold text-[#0f291e] shadow hover:bg-amber-300 active:scale-[0.99] transition-all"
      >
        <Sparkles className="h-3.5 w-3.5" />
        <span>বুঝেছি ✓</span>
      </button>
    </div>
  );
};
