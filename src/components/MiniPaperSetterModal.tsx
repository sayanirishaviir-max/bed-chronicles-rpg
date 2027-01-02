import { useState } from 'react';
import { CheckCircle2, FileText, Heart, Sparkles, X } from 'lucide-react';
import { sfx } from '../game/audio';
import { Language } from '../game/types';

interface MiniPaperSetterModalProps {
  language: Language;
  onReward: (xp: number, labelBn: string) => void;
  onClose: () => void;
}

const QUESTION_BANK = [
  { id: 'q1', level: 'জ্ঞান (Recall)', textBn: 'বৃদ্ধি ও বিকাশের মধ্যে একটি মূল পার্থক্য লেখো।', textEn: 'State one key difference between growth and development.', good: true },
  { id: 'q2', level: 'বোধগম্যতা (Understand)', textBn: 'পিয়াজেঁর ‘স্কিমা’ ধারণাটি সহজ উদাহরণ দিয়ে বোঝাও।', textEn: 'Explain Piaget’s concept of Schema with an example.', good: true },
  { id: 'q3', level: 'প্রয়োগ (Apply)', textBn: 'তোমার ক্লাসে পিছিয়ে পড়া ছাত্রকে কীভাবে সাহায্য করবে?', textEn: 'How would you support a struggling learner in class?', good: true },
  { id: 'q4', level: 'সৃজনশীল (Create)', textBn: '‘জলচক্র’ পড়ানোর জন্য একটি মজার দলগত কাজ ডিজাইন করো।', textEn: 'Design a fun group activity to teach the Water Cycle.', good: true },
  { id: 'q5', level: 'মুখস্থ (Rote)', textBn: 'বইয়ের ১২ নং পাতার সংজ্ঞাটি হুবহু মুখস্থ করে লেখো।', textEn: 'Copy the exact textbook definition from page 12.', good: false },
];

export function MiniPaperSetterModal({ language, onReward, onClose }: MiniPaperSetterModalProps) {
  const bn = language === 'bn';
  const [picked, setPicked] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggle = (id: string) => {
    if (submitted) return;
    sfx.click();
    setPicked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const goodCount = picked.filter((id) => QUESTION_BANK.find((q) => q.id === id)?.good).length;

  const handleSubmit = () => {
    if (picked.length !== 3 || submitted) return;
    setSubmitted(true);
    const xp = goodCount === 3 ? 45 : goodCount === 2 ? 28 : 14;
    if (goodCount === 3) sfx.questComplete();
    else sfx.correct();
    onReward(xp, 'প্রশ্নপত্র তৈরি');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/82 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'প্রশ্নপত্র তৈরি ও ছাত্র ফিডব্যাক' : 'Mini Paper Setter'}
    >
      <div className="w-full max-w-xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#142030] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 bg-[#142030] px-5 py-4 text-white border-b border-[#D9A441]/45">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-[#FDE68A] flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {bn ? 'প্রশ্নপত্র তৈরি (Mini Paper Setter)' : 'Mini Question Paper Setter'}
            </h2>
            <p className="text-xs text-[#CBD5E1]">
              {bn
                ? 'ছাত্রদের চিন্তাশক্তি বাড়াতে সেরা ৩টি প্রশ্ন বেছে নাও'
                : 'Pick 3 thoughtful questions to design a balanced test'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bn ? 'বন্ধ করো' : 'Close'}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-[#1E3A5F]">
            <span>{bn ? `নির্বাচিত প্রশ্ন: ${picked.length}/3` : `Selected: ${picked.length}/3`}</span>
            <span className="text-[#92400E]">{bn ? 'ব্লুমস ট্যাক্সোনমি অনুযায়ী' : 'Bloom’s Taxonomy'}</span>
          </div>

          <div className="space-y-2">
            {QUESTION_BANK.map((q) => {
              const sel = picked.includes(q.id);
              return (
                <button
                  key={q.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => toggle(q.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer disabled:cursor-default ${
                    sel
                      ? submitted && !q.good
                        ? 'bg-[#FEF2F2] border-[#DC2626]'
                        : 'bg-[#ECFDF5] border-[#059669]'
                      : 'bg-white border-[#1C242B]/12 hover:border-[#C5902E]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#92400E]">{q.level}</span>
                    {sel && <CheckCircle2 className="h-4 w-4 text-[#059669]" />}
                  </div>
                  <p className="text-[13px] font-semibold text-[#142030] mt-1">
                    {bn ? q.textBn : q.textEn}
                  </p>
                </button>
              );
            })}
          </div>

          {submitted ? (
            <div className="rounded-xl bg-[#F4EFE4] border border-[#C5902E]/50 p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#065F46]">
                <Heart className="h-4 w-4 text-[#E11D48] fill-[#E11D48]" />
                {bn ? 'ছাত্রদের ফিডব্যাক কার্ড:' : 'Student Feedback Card:'}
              </div>
              <p className="text-xs leading-relaxed text-[#1E293B]">
                {goodCount === 3
                  ? bn
                    ? '“স্যার/ম্যাডাম, আপনার প্রশ্নগুলো একদম মুখস্থের বদলে ভেবে লেখার মতো! আমাদের পরীক্ষা দিতে খুব ভালো লেগেছে!” (+45 XP)'
                    : '“Your questions made us think instead of memorize! We loved the test!” (+45 XP)'
                  : bn
                    ? '“প্রশ্নপত্র ভালো হয়েছে! পরের বার মুখস্থ প্রশ্নের বদলে বাস্তব উদাহরণ ও প্রয়োগমূলক প্রশ্ন রাখলে আরও দারুণ হবে।”'
                    : '“Good test! Next time swap rote questions for real-life application.”'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-1 min-h-[42px] px-5 rounded-xl bg-[#142030] text-xs font-bold text-[#FDE68A] cursor-pointer"
              >
                {bn ? 'ক্যাম্পাসে ফিরে যাও' : 'Done'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={picked.length !== 3}
              onClick={handleSubmit}
              className="w-full min-h-[48px] rounded-xl bg-[#0F766E] hover:bg-[#115E59] disabled:opacity-45 text-sm font-bold text-white inline-flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
            >
              <Sparkles className="h-4 w-4" />
              {bn ? 'প্রশ্নপত্র চূড়ান্ত করো' : 'Publish Test Paper'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
