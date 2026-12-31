import { useEffect, useState } from 'react';
import {
  X,
  BookOpen,
  Sparkles,
  Gift,
  CheckCircle2,
  Volume2,
  Square,
  ChevronRight,
  Zap,
  Compass,
} from 'lucide-react';
import { sfx, speakLecture, stopLectureSpeech, subscribeSpeechState } from '../game/audio';
import { PlayerSave } from '../game/types';

// ---------------- 4 NEW INTERACTIVE STORY CHAPTERS (Bengali Voiced) ----------------
export interface StoryChapterDef {
  id: string;
  chapterNo: number;
  roomLabel: string;
  title: string;
  speakerName: string;
  speakerGender: 'male' | 'female';
  introBn: string;
  promptBn: string;
  options: Array<{
    textBn: string;
    isBest: boolean;
    outcomeBn: string;
  }>;
  xpReward: number;
  creditReward: number;
}

export const STORY_CHAPTERS: StoryChapterDef[] = [
  {
    id: 'st_stage_fright',
    chapterNo: 1,
    roomLabel: 'Seminar Auditorium',
    title: 'First-Day Stage Fright',
    speakerName: 'Dr. Moumita Mitra',
    speakerGender: 'female',
    introBn:
      'অডিটোরিয়ামে আজ তোমার প্রথম সেমিনার প্রেজেন্টেশন! মাইকের সামনে দাঁড়াতেই বুক ধড়ফড় করছে এবং প্রথম লাইনটা মনে পড়ছে না।',
    promptBn: 'এই মুহূর্তে তুমি কী করবে?',
    options: [
      {
        textBn: 'গভীর শ্বাস নিয়ে দর্শকদের দিকে হেসে গল্পের মতো সহজভাবে শুরু করব।',
        isBest: true,
        outcomeBn: 'বাহ! সবাই মুগ্ধ হয়ে হাততালি দিল। আত্মবিশ্বাসই একজন শিক্ষকের সবচেয়ে বড় শক্তি।',
      },
      {
        textBn: 'ভয়ে মাথা নিচু করে তাড়াহুড়ো করে পুরো কাগজ পড়ে নেমে যাব।',
        isBest: false,
        outcomeBn: 'মাথা নিচু করে পড়লে দর্শকদের সাথে সংযোগ তৈরি হয় না। শান্ত হয়ে চোখে চোখ রেখে বলাই সেরা।',
      },
    ],
    xpReward: 90,
    creditReward: 40,
  },
  {
    id: 'st_backbencher',
    chapterNo: 2,
    roomLabel: 'Science & TLM Lab',
    title: 'The Quiet Backbencher',
    speakerName: 'Mr. Dipak Kumar Manna',
    speakerGender: 'male',
    introBn:
      'সায়েন্স ল্যাবে পেছনের বেঞ্চে বসে থাকা অর্ক কখনো কথা বলে না, কিন্তু তুমি লক্ষ্য করলে সে কাগজ দিয়ে চমৎকার সৌরজগতের মডেল বানাচ্ছে।',
    promptBn: 'একজন শিক্ষক হিসেবে তুমি অর্ককে কীভাবে উৎসাহ দেবে?',
    options: [
      {
        textBn: 'তাকে সবার সামনে তার মডেলটি দেখিয়ে ব্যাখ্যা করার সুযোগ দেব ও প্রশংসা করব।',
        isBest: true,
        outcomeBn: 'অসাধারণ! অর্কের চোখে আনন্দের ঝিলিক ফুটল—তার ভেতরের প্রতিভা আজ সবার সামনে এল।',
      },
      {
        textBn: 'ক্লাসে কাগজ কাটার জন্য তার মডেলটি নিয়ে নেব ও বকা দেব।',
        isBest: false,
        outcomeBn: 'এতে শিশুর সৃজনশীলতা নষ্ট হবে এবং সে আরও গুটিয়ে যাবে।',
      },
    ],
    xpReward: 95,
    creditReward: 45,
  },
  {
    id: 'st_rainy_blackout',
    chapterNo: 3,
    roomLabel: 'Music & Art Studio',
    title: 'Power-Cut Storytelling Class',
    speakerName: 'Mrs. Sonali Paul',
    speakerGender: 'female',
    introBn:
      'বর্ষার বিকেলে হঠাৎ বিদ্যুৎ চলে গেল! স্মার্টবোর্ড বন্ধ, কিন্তু শিক্ষার্থীরা ক্লাসরুমে বসে আছে—বাইরে ঝমঝম বৃষ্টি।',
    promptBn: 'স্মার্টবোর্ড ছাড়াই ক্লাসটি কীভাবে স্মরণীয় করবে?',
    options: [
      {
        textBn: 'রবীন্দ্রসংগীতের ছন্দ ও ছোট নাটকের মাধ্যমে আজকের অধ্যায়টি সবার সাথে মিলে ফুটিয়ে তুলব।',
        isBest: true,
        outcomeBn: 'দারুণ! বিদ্যুৎ না থাকলেও আজকের ক্লাসটি সবার জীবনের সেরা স্মৃতি হয়ে থাকল।',
      },
      {
        textBn: 'বোর্ড বন্ধ বলে সবাইকে চুপচাপ বসে থাকতে বলব।',
        isBest: false,
        outcomeBn: 'সৃজনশীল শিক্ষক পরিস্থিতির ওপর নির্ভর করেন না—উপকরণ ছাড়াই গল্প ও গানে পড়ানো যায়।',
      },
    ],
    xpReward: 85,
    creditReward: 40,
  },
  {
    id: 'st_inclusive_sports',
    chapterNo: 4,
    roomLabel: 'Sports & Yoga Ground',
    title: 'Everyone Plays Together',
    speakerName: 'Mr. Malay Kanti Acharya',
    speakerGender: 'male',
    introBn:
      'বার্ষিক ক্রীড়া প্রতিযোগিতার দিন। হাঁটায় সামান্য অসুবিধা থাকা ছাত্রী রুমা মন খারাপ করে মাঠের পাশে বসে আছে।',
    promptBn: 'রুমাকে খেলার আনন্দে কীভাবে যুক্ত করবে?',
    options: [
      {
        textBn: 'টিম কুইজ, বল-থ্রো বা ধারাভাষ্যের মতো সমান অংশগ্রহণমূলক ইভেন্টে তাকে দলনেতা বানাব।',
        isBest: true,
        outcomeBn: 'চমৎকার অন্তর্ভুক্তিমূলক শিক্ষা! রুমার হাসি ও পুরো দলের করতালিতে মাঠ ভরে গেল।',
      },
      {
        textBn: 'তাকে শুধু দূর থেকে খেলা দেখার পরামর্শ দেব।',
        isBest: false,
        outcomeBn: 'অন্তর্ভুক্তিমূলক শিক্ষার মূল কথাই হলো কেউ যেন নিজেকে বাদ পড়া মনে না করে।',
      },
    ],
    xpReward: 100,
    creditReward: 50,
  },
];

// ---------------- 6 SURPRISE CAMPUS EVENTS (Natun Ghatona!) ----------------
export interface SurpriseEventDef {
  id: string;
  tag: string;
  title: string;
  speaker: string;
  gender: 'male' | 'female';
  storyBn: string;
  actionLabel: string;
  xpReward: number;
  creditReward: number;
  staminaBoost: number;
}

export const SURPRISE_EVENTS: SurpriseEventDef[] = [
  {
    id: 'ev_inspector',
    tag: 'SURPRISE VISIT',
    title: 'District Education Inspector Arrives!',
    speaker: 'Principal Dr. Goutam Das',
    gender: 'male',
    storyBn: 'হঠাৎ জেলা শিক্ষা আধিকারিক ক্যাম্পাসে এসেছেন! তুমি তোমার গোছানো লার্নিং ডিজাইন খাতা ও ক্লাসরুম শৃঙ্খলা দেখিয়ে সবাইকে গর্বিত করলে।',
    actionLabel: 'Greet & Present Portfolio',
    xpReward: 65,
    creditReward: 30,
    staminaBoost: 10,
  },
  {
    id: 'ev_register',
    tag: 'KINDNESS',
    title: 'Lost Attendance Register Found',
    speaker: 'Mr. Gobinda Santra',
    gender: 'male',
    storyBn: 'বারান্দায় পড়ে থাকা পরীক্ষার হাজিরা খাতাটি তুমি যত্ন করে গ্রন্থাগারিকের হাতে তুলে দিলে। সততার জন্য দারুণ প্রশংসা পেলে!',
    actionLabel: 'Return Safely',
    xpReward: 55,
    creditReward: 25,
    staminaBoost: 15,
  },
  {
    id: 'ev_rabindra',
    tag: 'CULTURAL',
    title: 'Emergency Anchor for Rabindra Jayanti',
    speaker: 'Dr. Moumita Mitra',
    gender: 'female',
    storyBn: 'মূল সঞ্চালকের গলা ভেঙে যাওয়ায় হঠাৎ তোমাকেই মঞ্চে ডাকা হলো! তুমি দারুণ সাবলীলভাবে অনুষ্ঠানটি পরিচালনা করলে।',
    actionLabel: 'Host the Stage',
    xpReward: 70,
    creditReward: 35,
    staminaBoost: 5,
  },
  {
    id: 'ev_projector',
    tag: 'QUICK THINK',
    title: 'Projector Breakdown Rescue',
    speaker: 'Mr. Dipak Kumar Manna',
    gender: 'male',
    storyBn: 'ক্লাসের ঠিক আগে প্রজেক্টর নষ্ট হয়ে গেল। তুমি সাথে সাথে রঙিন চক আর হাতের আঁকা ছবি দিয়ে দারুণভাবে পাঠ বোঝালে।',
    actionLabel: 'Teach with Plan B',
    xpReward: 60,
    creditReward: 30,
    staminaBoost: 10,
  },
  {
    id: 'ev_chai_gift',
    tag: 'GIFT',
    title: 'Bandana Didi’s Golden Chai Treat!',
    speaker: 'Bandana Didi',
    gender: 'female',
    storyBn: 'তোমার নিয়মিত উপস্থিতি ও ভালো ব্যবহারে খুশি হয়ে বন্দনা দিদি আজ তোমাকে বিনামূল্যে গরম চা আর সিঙাড়া খাওয়ালেন!',
    actionLabel: 'Enjoy Warm Treat',
    xpReward: 40,
    creditReward: 20,
    staminaBoost: 50,
  },
  {
    id: 'ev_rally',
    tag: 'SOCIAL WORK',
    title: 'Campus Green & Blood Donation Rally',
    speaker: 'Mr. Malay Kanti Acharya',
    gender: 'male',
    storyBn: 'কলেজের পক্ষ থেকে বৃক্ষরোপণ ও রক্তদান সচেতনতা র‍্যালিতে নেতৃত্ব দিয়ে তুমি সমাজসেবায় অসাধারণ অবদান রাখলে।',
    actionLabel: 'Lead the Rally',
    xpReward: 75,
    creditReward: 35,
    staminaBoost: 20,
  },
];

// ---------------- LUCKY SURPRISE BOX REWARDS ----------------
const LUCKY_REWARDS = [
  { labelBn: 'সোনালি পুরস্কার! +১২০ XP ও +৫০ ক্রেডিট!', xp: 120, credits: 50, hints: 2, stamina: 35 },
  { labelBn: 'দারুণ চমক! +৮০ XP, +৩টি 50/50 হিন্ট!', xp: 80, credits: 25, hints: 3, stamina: 25 },
  { labelBn: 'জাদুর টিফিন প্যাক! +১০০% স্ট্যামিনা ও +৬০ XP!', xp: 60, credits: 40, hints: 1, stamina: 100 },
  { labelBn: 'বৃত্তির বোনাস! +১৫০ XP ও +৬০ ক্রেডিট!', xp: 150, credits: 60, hints: 1, stamina: 40 },
];

export function StoryAndEventsModal({
  save,
  initialTab = 'story',
  onCompleteStory,
  onCompleteEvent,
  onOpenLuckyBox,
  onClose,
}: {
  save: PlayerSave;
  initialTab?: 'story' | 'events' | 'lucky';
  onCompleteStory: (ch: StoryChapterDef) => void;
  onCompleteEvent: (ev: SurpriseEventDef) => void;
  onOpenLuckyBox: (reward: { xp: number; credits: number; hints: number; stamina: number; labelBn: string }) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'story' | 'events' | 'lucky'>(initialTab);
  const [activeStory, setActiveStory] = useState<StoryChapterDef | null>(null);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [speakingTag, setSpeakingTag] = useState('');
  const [spinning, setSpinning] = useState(false);
  const [luckyResult, setLuckyResult] = useState<typeof LUCKY_REWARDS[number] | null>(null);

  const storiesDone = save.storyChaptersDone || [];
  const eventsDone = save.randomEventsDone || [];
  const todayKey = new Date().toISOString().slice(0, 10);
  const luckyClaimed = save.luckyBoxOpenedKey === todayKey;

  useEffect(() => {
    const unsub = subscribeSpeechState(setSpeakingTag);
    return () => {
      unsub();
      stopLectureSpeech();
    };
  }, []);

  useEffect(() => {
    if (!activeStory || save.muted) return;
    speakLecture(
      `${activeStory.speakerName} বলছেন। ${activeStory.introBn} ${activeStory.promptBn}`,
      `st_${activeStory.id}`,
      'bn',
      activeStory.speakerGender
    );
  }, [activeStory, save.muted]);

  const handleOpenLucky = () => {
    if (luckyClaimed || spinning) return;
    setSpinning(true);
    sfx.flip();
    window.setTimeout(() => {
      const reward = LUCKY_REWARDS[Math.floor(Math.random() * LUCKY_REWARDS.length)];
      setSpinning(false);
      setLuckyResult(reward);
      sfx.questComplete();
      if (!save.muted) {
        speakLecture(`অভিনন্দন! ${reward.labelBn}`, 'lucky_box', 'bn', 'female');
      }
      onOpenLuckyBox(reward);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/78 p-3 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-3xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border-2 border-[#C5902E]/75 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 bg-gradient-to-r from-[#1E3A5F] via-[#4C1D95] to-[#7C2D12] text-[#FAF7F0]">
          <div className="flex items-center gap-2.5 min-w-0">
            <Sparkles className="w-5 h-5 text-[#FDE047] shrink-0" />
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-lg font-bold truncate">
                Story Mode · Events & Lucky Box
              </h3>
              <p className="text-[11px] sm:text-xs text-[#FDE68A]/90 truncate">
                নতুন গল্পের অধ্যায়, ক্যাম্পাসের চমক ঘটনা ও দৈনিক লাকি বক্স!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              stopLectureSpeech();
              onClose();
            }}
            className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2 px-4 pt-3 pb-2 bg-[#F0ECE1] border-b border-[#D6CEBC]">
          <button
            type="button"
            onClick={() => {
              stopLectureSpeech();
              setActiveStory(null);
              setTab('story');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              tab === 'story' ? 'bg-[#4C1D95] text-white' : 'bg-white text-[#1E3A5F] border border-[#D6CEBC]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Story Chapters ({storiesDone.length}/{STORY_CHAPTERS.length})
          </button>
          <button
            type="button"
            onClick={() => {
              stopLectureSpeech();
              setActiveStory(null);
              setTab('events');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              tab === 'events' ? 'bg-[#9A3412] text-white' : 'bg-white text-[#1E3A5F] border border-[#D6CEBC]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Campus Events ({eventsDone.length}/{SURPRISE_EVENTS.length})
          </button>
          <button
            type="button"
            onClick={() => {
              stopLectureSpeech();
              setActiveStory(null);
              setTab('lucky');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              tab === 'lucky' ? 'bg-[#B45309] text-white' : 'bg-white text-[#92400E] border border-[#F59E0B]/60'
            }`}
          >
            <Gift className="w-3.5 h-3.5" />
            Lucky Box {!luckyClaimed && '•'}
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto scroll-parchment p-4 sm:p-5 space-y-4">
          {/* TAB 1: STORY CHAPTERS */}
          {tab === 'story' && !activeStory && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STORY_CHAPTERS.map((ch) => {
                const done = storiesDone.includes(ch.id);
                return (
                  <div
                    key={ch.id}
                    className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                      done ? 'bg-[#F0FDF4] border-[#86EFAC]' : 'bg-white border-[#D6CEBC] hover:border-[#4C1D95]'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-[#4C1D95] font-mono-num">
                          CH {ch.chapterNo} · {ch.roomLabel}
                        </span>
                        {done && (
                          <span className="inline-flex items-center gap-1 text-[#059669]">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Done
                          </span>
                        )}
                      </div>
                      <h4 className="font-display text-sm sm:text-base font-bold text-[#14202E]">
                        {ch.title}
                      </h4>
                      <p className="text-xs text-[#475569] leading-relaxed">{ch.introBn}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#E2D8C3]/70">
                      <span className="text-[11px] font-mono-num font-bold text-[#9A3412]">
                        +{ch.xpReward} XP · +{ch.creditReward} Cr
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          sfx.click();
                          setActiveStory(ch);
                          setPickedOpt(null);
                        }}
                        className="h-8 px-3 rounded-lg bg-[#4C1D95] hover:bg-[#5B21B6] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        {done ? 'Replay' : 'Play'} <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'story' && activeStory && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    stopLectureSpeech();
                    setActiveStory(null);
                  }}
                  className="text-xs font-bold text-[#4C1D95] hover:underline cursor-pointer"
                >
                  ← All Chapters
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const tag = `st_${activeStory.id}`;
                    if (speakingTag === tag) stopLectureSpeech();
                    else {
                      speakLecture(
                        `${activeStory.speakerName} বলছেন। ${activeStory.introBn} ${activeStory.promptBn}`,
                        tag,
                        'bn',
                        activeStory.speakerGender
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#4C1D95] text-white text-[11px] font-bold cursor-pointer"
                >
                  {speakingTag === `st_${activeStory.id}` ? <Square className="w-3 h-3" /> : <Volume2 className="w-3.5 h-3.5" />}
                  {speakingTag === `st_${activeStory.id}` ? 'Stop' : 'Listen'}
                </button>
              </div>

              <div className="rounded-xl bg-[#F5F3FF] border border-[#C4B5FD] p-4 space-y-2">
                <div className="text-[11px] font-bold text-[#5B21B6]">
                  Chapter {activeStory.chapterNo} · {activeStory.speakerName} · {activeStory.roomLabel}
                </div>
                <p className="text-sm text-[#1E293B] leading-relaxed">{activeStory.introBn}</p>
                <p className="text-sm font-bold text-[#4C1D95]">{activeStory.promptBn}</p>
              </div>

              <div className="space-y-2.5">
                {activeStory.options.map((opt, idx) => {
                  const chosen = pickedOpt === idx;
                  const showBest = pickedOpt !== null && opt.isBest;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={pickedOpt !== null}
                      onClick={() => {
                        setPickedOpt(idx);
                        if (opt.isBest) sfx.correct();
                        else sfx.wrong();
                        if (!save.muted) {
                          speakLecture(opt.outcomeBn, `st_out_${activeStory.id}`, 'bn', activeStory.speakerGender);
                        }
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-semibold leading-relaxed cursor-pointer ${
                        pickedOpt === null
                          ? 'bg-white border-[#D6CEBC] hover:border-[#4C1D95]'
                          : showBest
                            ? 'bg-[#ECFDF5] border-[#059669] text-[#065F46]'
                            : chosen
                              ? 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
                              : 'bg-white border-[#E2E8F0] opacity-60'
                      }`}
                    >
                      {opt.textBn}
                    </button>
                  );
                })}
              </div>

              {pickedOpt !== null && (
                <div className="rounded-xl bg-[#FEF3C7]/80 border border-[#D97706] p-4 space-y-3">
                  <p className="text-sm text-[#78350F] leading-relaxed">
                    {activeStory.options[pickedOpt].outcomeBn}
                  </p>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        stopLectureSpeech();
                        sfx.questComplete();
                        onCompleteStory(activeStory);
                        setActiveStory(null);
                        setPickedOpt(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#059669] text-white text-xs font-bold cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" /> Claim +{activeStory.xpReward} XP
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SURPRISE CAMPUS EVENTS */}
          {tab === 'events' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SURPRISE_EVENTS.map((ev) => {
                const done = eventsDone.includes(ev.id);
                return (
                  <div
                    key={ev.id}
                    className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                      done ? 'bg-[#F0FDF4] border-[#86EFAC]' : 'bg-white border-[#D6CEBC]'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono-num font-bold">
                        <span className="px-1.5 py-0.5 rounded bg-[#FEF3C7] text-[#9A3412]">{ev.tag}</span>
                        {done && <span className="text-[#059669]">Done ✓</span>}
                      </div>
                      <h4 className="font-display text-sm font-bold text-[#14202E]">{ev.title}</h4>
                      <p className="text-[11px] font-semibold text-[#64748B]">{ev.speaker}</p>
                      <p className="text-xs text-[#334155] leading-relaxed">{ev.storyBn}</p>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2D8C3]/60">
                      <span className="text-[11px] font-mono-num font-bold text-[#0F766E]">
                        +{ev.xpReward} XP · +{ev.staminaBoost}⚡
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (!save.muted) {
                              speakLecture(`${ev.speaker} বলছেন। ${ev.storyBn}`, `ev_${ev.id}`, 'bn', ev.gender);
                            }
                          }}
                          className="h-8 w-8 rounded-lg border border-[#D6CEBC] flex items-center justify-center text-[#1E3A5F] hover:bg-[#F3EFE4] cursor-pointer"
                          title="Listen in Bengali"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={done}
                          onClick={() => {
                            sfx.goalComplete();
                            if (!save.muted) {
                              speakLecture(`${ev.speaker} বলছেন। ${ev.storyBn}`, `ev_${ev.id}`, 'bn', ev.gender);
                            }
                            onCompleteEvent(ev);
                          }}
                          className={`h-8 px-3 rounded-lg text-[11px] font-bold cursor-pointer ${
                            done ? 'bg-[#DCFCE7] text-[#166534] cursor-default' : 'bg-[#9A3412] text-white hover:bg-[#7C2D12]'
                          }`}
                        >
                          {done ? 'Completed' : ev.actionLabel}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: DAILY LUCKY SURPRISE BOX ("CHAMOK!") */}
          {tab === 'lucky' && (
            <div className="rounded-2xl bg-gradient-to-br from-[#FEF3C7] via-[#FDE68A] to-[#FCD34D] border-2 border-[#D97706] p-6 text-center space-y-4">
              <div
                className={`mx-auto h-24 w-24 rounded-2xl bg-[#7C2D12] border-4 border-[#FEF9C3] shadow-xl flex items-center justify-center transition-transform duration-500 ${
                  spinning ? 'animate-bounce scale-110 rotate-6' : ''
                }`}
              >
                <Gift className="w-12 h-12 text-[#FDE047]" />
              </div>
              <h4 className="font-display text-xl font-bold text-[#78350F]">
                Daily Mystery Gift Box
              </h4>
              <p className="text-sm text-[#92400E] max-w-md mx-auto leading-relaxed">
                {luckyResult
                  ? luckyResult.labelBn
                  : luckyClaimed
                    ? 'আজকের লাকি বক্স তুমি ইতিমধ্যেই খুলে ফেলেছ! আগামীকাল আবার নতুন চমক পাবে।'
                    : 'প্রতিদিন একবার খুলে জিতে নাও সারপ্রাইজ XP, ক্রেডিট, 50/50 হিন্ট ও স্ট্যামিনা বোনাস!'}
              </p>
              {luckyResult && (
                <div className="inline-flex flex-wrap justify-center gap-2 text-xs font-mono-num font-bold text-[#065F46]">
                  <span className="px-3 py-1 rounded-lg bg-white/90 border border-[#86EFAC]">+{luckyResult.xp} XP</span>
                  <span className="px-3 py-1 rounded-lg bg-white/90 border border-[#86EFAC]">+{luckyResult.credits} Credits</span>
                  <span className="px-3 py-1 rounded-lg bg-white/90 border border-[#86EFAC]">+{luckyResult.hints} Hints</span>
                  <span className="px-3 py-1 rounded-lg bg-white/90 border border-[#86EFAC] inline-flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-[#D97706]" /> +{luckyResult.stamina} Stamina
                  </span>
                </div>
              )}
              <div>
                <button
                  type="button"
                  disabled={luckyClaimed || spinning}
                  onClick={handleOpenLucky}
                  className={`min-h-[48px] px-8 rounded-xl font-bold text-sm shadow-md cursor-pointer ${
                    luckyClaimed
                      ? 'bg-[#A16207]/40 text-[#78350F] cursor-default'
                      : 'bg-[#7C2D12] hover:bg-[#9A3412] text-[#FEF3C7]'
                  }`}
                >
                  {spinning ? 'Opening Magic Box...' : luckyClaimed ? 'Opened Today ✓' : 'Open Lucky Box!'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
