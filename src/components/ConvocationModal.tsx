import { useEffect } from 'react';
import { Award, GraduationCap, Sparkles, X } from 'lucide-react';
import { sfx } from '../game/audio';
import { Language, PlayerSave } from '../game/types';

interface ConvocationModalProps {
  save: PlayerSave;
  language: Language;
  onClose: () => void;
}

export function ConvocationModal({ save, language, onClose }: ConvocationModalProps) {
  const bn = language === 'bn';
  const passed = save.semExamsPassed?.length || 0;
  const graduated = passed >= 4;
  const trustedBonds = Object.values(save.npcBonds || {}).filter((v) => v >= 45).length;

  useEffect(() => {
    sfx.questComplete();
  }, []);

  const gradeLabel =
    save.xp >= 600
      ? bn
        ? 'প্রথম শ্রেণি (স্বর্ণপদক)'
        : 'First Class with Distinction'
      : save.xp >= 250
        ? bn
          ? 'প্রথম শ্রেণি'
          : 'First Class'
        : bn
          ? 'উদীয়মান ভাবী শিক্ষক'
          : 'Promising Trainee Educator';

  const confetti = [
    { left: '8%', top: '12%', bg: '#FDE047' },
    { left: '19%', top: '28%', bg: '#FB7185' },
    { left: '34%', top: '10%', bg: '#38BDF8' },
    { left: '52%', top: '18%', bg: '#4ADE80' },
    { left: '68%', top: '9%', bg: '#FBBF24' },
    { left: '82%', top: '24%', bg: '#C084FC' },
    { left: '91%', top: '14%', bg: '#FDE047' },
    { left: '14%', top: '65%', bg: '#4ADE80' },
    { left: '86%', top: '68%', bg: '#FB7185' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B12]/88 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'সমাবর্তন ও বি.এড. সনদ' : 'Convocation Ceremony'}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#142030] border-2 border-[#D9A441] shadow-2xl overflow-hidden text-white">
        {/* Decorative Festive Confetti Dots */}
        {confetti.map((c, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute h-2.5 w-2.5 rounded-sm opacity-75 animate-pulse"
            style={{ left: c.left, top: c.top, backgroundColor: c.bg, rotate: `${i * 25}deg` }}
          />
        ))}

        <button
          type="button"
          onClick={onClose}
          aria-label={bn ? 'বন্ধ করো' : 'Close'}
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Stage Header */}
        <div className="relative z-10 px-6 pt-7 pb-5 text-center space-y-2">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#FDE68A] to-[#B45309] text-[#142030] shadow-lg ring-4 ring-[#D9A441]/35">
            <GraduationCap className="h-9 w-9" />
          </div>
          <p className="text-[11px] font-bold tracking-widest uppercase text-[#FDE68A]">
            {graduated
              ? bn
                ? 'অফিশিয়াল সমাবর্তন উৎসব'
                : 'Official Convocation'
              : bn
                ? 'প্রাক-সমাবর্তন মঞ্চ (মহড়া)'
                : 'Convocation Preview Stage'}
          </p>
          <h2 className="font-display text-2xl font-bold text-white leading-tight">
            {bn ? 'পূর্ব মেদিনীপুর বি.এড. কলেজ' : 'Purba Medinipur B.Ed. College'}
          </h2>
        </div>

        {/* Golden Parchment Degree Certificate */}
        <div className="relative z-10 mx-4 mb-5 rounded-xl bg-[#FAF7F0] text-[#142030] border-2 border-[#C5902E] p-5 text-center space-y-3 shadow-inner">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#92400E]">
            <Award className="h-4 w-4 text-[#B45309]" />
            {graduated
              ? bn
                ? 'ব্যাচেলর অফ এডুকেশন (B.Ed.) সম্মাননা সনদ'
                : 'Bachelor of Education (B.Ed.) Honors'
              : bn
                ? 'অগ্রগতির সম্মাননা পত্র'
                : 'Progress Honor Citation'}
          </div>

          <p className="text-xs text-[#475569]">
            {bn ? 'এই সনদ আনন্দের সাথে প্রদান করা হচ্ছে' : 'Proudly presented to'}
          </p>
          <h3 className="font-display text-xl font-bold text-[#142030] border-b-2 border-[#D9A441]/50 pb-2 inline-block px-4">
            {save.playerName}
          </h3>

          <p className="text-xs leading-relaxed text-[#334155]">
            {graduated
              ? bn
                ? 'Principal Dr. Goutam Das-এর হাত থেকে তুমি সফলভাবে ৪টি সেমিস্টার শেষ করে আদর্শ শিক্ষক হিসেবে নতুন যাত্রা শুরু করেছ!'
                : 'Presented by Principal Dr. Goutam Das on completing all 4 semesters with dedication and empathy!'
              : bn
                ? `তুমি এখন পর্যন্ত ${passed}/4টি সেমিস্টার শেষ করেছ। ৪টি সেমিস্টার উত্তীর্ণ হলেই আনুষ্ঠানিক স্বর্ণপদক সনদ খুলে যাবে!`
                : `You have cleared ${passed}/4 semesters so far. Pass all 4 semesters to unlock your official degree seal!`}
          </p>

          <div className="grid grid-cols-3 gap-2 pt-1 text-[11px]">
            <div className="rounded-lg bg-white border border-[#1C242B]/10 p-2">
              <div className="text-[#5C6672]">{bn ? 'মোট XP' : 'Total XP'}</div>
              <div className="font-bold text-[#0F766E] tabular-nums">{save.xp}</div>
            </div>
            <div className="rounded-lg bg-white border border-[#1C242B]/10 p-2">
              <div className="text-[#5C6672]">{bn ? 'আস্থাভাজন' : 'Trusted'}</div>
              <div className="font-bold text-[#92400E] tabular-nums">{trustedBonds} ★</div>
            </div>
            <div className="rounded-lg bg-white border border-[#1C242B]/10 p-2">
              <div className="text-[#5C6672]">{bn ? 'রোল' : 'Roll'}</div>
              <div className="font-bold text-[#142030] truncate">{save.rollNumber || 'PMBED'}</div>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF3C7] border border-[#D9A441]/55 px-3 py-1 text-[11px] font-bold text-[#78350F]">
            <Sparkles className="h-3.5 w-3.5" />
            {gradeLabel}
          </div>

          <div className="pt-2 flex items-center justify-between text-[10px] font-semibold text-[#5C6672] border-t border-[#1C242B]/10">
            <span>Principal · Dr. Goutam Das</span>
            <span>Chaitanyapur, Purba Medinipur</span>
          </div>
        </div>

        <div className="relative z-10 px-5 pb-5 text-center">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-7 rounded-xl bg-gradient-to-r from-[#D9A441] to-[#F59E0B] hover:brightness-105 text-xs font-bold text-[#142030] shadow cursor-pointer"
          >
            {bn ? 'ক্যাম্পাসে ফিরে যাও' : 'Return to Campus'}
          </button>
        </div>
      </div>
    </div>
  );
}
